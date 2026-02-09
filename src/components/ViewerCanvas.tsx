import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import type { Vec3 } from "@/utils/geom4d";
import type { Edge } from "@/utils/samples4d";

export type ViewerCanvasHandle = {
  resetCamera: () => void;
};

type Props = {
  points: Vec3[];
  edges: Edge[];
  className?: string;
};

function buildLinePositions(points: Vec3[], edges: Edge[]) {
  const out = new Float32Array(edges.length * 2 * 3);
  let o = 0;
  for (const [ai, bi] of edges) {
    const a = points[ai];
    const b = points[bi];
    out[o++] = a[0];
    out[o++] = a[1];
    out[o++] = a[2];
    out[o++] = b[0];
    out[o++] = b[1];
    out[o++] = b[2];
  }
  return out;
}

function buildPointPositions(points: Vec3[]) {
  const out = new Float32Array(points.length * 3);
  let o = 0;
  for (const p of points) {
    out[o++] = p[0];
    out[o++] = p[1];
    out[o++] = p[2];
  }
  return out;
}

const ViewerCanvas = forwardRef<ViewerCanvasHandle, Props>(function ViewerCanvas(
  { points, edges, className },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const data = useMemo(() => {
    return {
      linePositions: buildLinePositions(points, edges),
      pointPositions: buildPointPositions(points),
    };
  }, [points, edges]);

  const runtimeRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    lineGeom: THREE.BufferGeometry;
    pointsGeom: THREE.BufferGeometry;
    ro: ResizeObserver;
    raf: number;
    dispose: () => void;
  } | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      resetCamera() {
        const rt = runtimeRef.current;
        if (!rt) return;

        rt.camera.position.set(3.2, 2.6, 4.2);
        rt.controls.target.set(0, 0, 0);
        rt.controls.update();
      },
    }),
    [],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0f14);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.01, 100);
    camera.position.set(3.2, 2.6, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(1, 1, false);
    el.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.panSpeed = 0.9;
    controls.rotateSpeed = 0.7;
    controls.zoomSpeed = 0.9;
    controls.target.set(0, 0, 0);

    const grid = new THREE.GridHelper(10, 10, 0x223044, 0x182231);
    grid.position.y = -1.4;
    scene.add(grid);

    const axes = new THREE.AxesHelper(2.2);
    axes.visible = false;
    scene.add(axes);

    const light = new THREE.DirectionalLight(0xffffff, 0.6);
    light.position.set(2, 4, 3);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(0), 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x4da3ff, transparent: true, opacity: 0.9 });
    const lines = new THREE.LineSegments(lineGeom, lineMat);
    scene.add(lines);

    const pointsGeom = new THREE.BufferGeometry();
    pointsGeom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(0), 3));
    const pointsMat = new THREE.PointsMaterial({ color: 0xe6edf3, size: 0.05, sizeAttenuation: true });
    const pts = new THREE.Points(pointsGeom, pointsMat);
    scene.add(pts);

    const resize = () => {
      const r = el.getBoundingClientRect();
      const w = Math.max(1, Math.floor(r.width));
      const h = Math.max(1, Math.floor(r.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(el);
    resize();

    let raf = 0;
    const loop = () => {
      controls.update();
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    const dispose = () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      lineGeom.dispose();
      lineMat.dispose();
      pointsGeom.dispose();
      pointsMat.dispose();
      renderer.dispose();
      const canvas = renderer.domElement;
      if (canvas.parentElement) canvas.parentElement.removeChild(canvas);
    };

    runtimeRef.current = { renderer, scene, camera, controls, lineGeom, pointsGeom, ro, raf, dispose };

    return () => {
      runtimeRef.current?.dispose();
      runtimeRef.current = null;
    };
  }, []);

  useEffect(() => {
    const rt = runtimeRef.current;
    if (!rt) return;

    const lineAttr = rt.lineGeom.getAttribute("position") as THREE.BufferAttribute;
    if (lineAttr.array.length !== data.linePositions.length) {
      rt.lineGeom.setAttribute("position", new THREE.BufferAttribute(data.linePositions, 3));
    } else {
      (lineAttr.array as Float32Array).set(data.linePositions);
      lineAttr.needsUpdate = true;
    }
    rt.lineGeom.computeBoundingSphere();

    const pointAttr = rt.pointsGeom.getAttribute("position") as THREE.BufferAttribute;
    if (pointAttr.array.length !== data.pointPositions.length) {
      rt.pointsGeom.setAttribute("position", new THREE.BufferAttribute(data.pointPositions, 3));
    } else {
      (pointAttr.array as Float32Array).set(data.pointPositions);
      pointAttr.needsUpdate = true;
    }
    rt.pointsGeom.computeBoundingSphere();
  }, [data]);

  return <div ref={containerRef} className={className} />;
});

export default ViewerCanvas;

