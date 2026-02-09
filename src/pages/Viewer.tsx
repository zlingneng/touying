import { useMemo, useRef } from "react";

import AngleControl from "@/components/AngleControl";
import ViewerCanvas, { type ViewerCanvasHandle } from "@/components/ViewerCanvas";
import { degToRad, projectVertices4Dto3D, rotateVertices } from "@/utils/geom4d";
import { useProjectionStore } from "@/store/useProjectionStore";
import { getPolytopeById } from "@/utils/samples4d";

export default function Viewer() {
  const canvasRef = useRef<ViewerCanvasHandle | null>(null);

  const polytopeId = useProjectionStore((s) => s.polytopeId);
  const anglesDeg = useProjectionStore((s) => s.anglesDeg);
  const wPerspectiveDistance = useProjectionStore((s) => s.wPerspectiveDistance);
  const setAngleDeg = useProjectionStore((s) => s.setAngleDeg);
  const resetAngles = useProjectionStore((s) => s.resetAngles);
  const setWPerspectiveDistance = useProjectionStore((s) => s.setWPerspectiveDistance);

  const polytope = useMemo(() => getPolytopeById(polytopeId), [polytopeId]);
  const angles = useMemo(() => {
    return {
      xy: degToRad(anglesDeg.xy),
      xz: degToRad(anglesDeg.xz),
      xw: degToRad(anglesDeg.xw),
      yz: degToRad(anglesDeg.yz),
      yw: degToRad(anglesDeg.yw),
      zw: degToRad(anglesDeg.zw),
    };
  }, [anglesDeg]);

  const points3 = useMemo(() => {
    const rotated = rotateVertices(polytope.vertices, angles);
    return projectVertices4Dto3D(rotated, { wPerspectiveDistance });
  }, [polytope.vertices, angles, wPerspectiveDistance]);

  return (
    <div className="grid gap-4 lg:grid-cols-[400px_1fr]">
      <section className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="space-y-3">
          <div>
            <div className="text-sm font-semibold text-zinc-50">控制面板</div>
            <div className="mt-1 text-sm text-[#9FB0C0]">当前对象：{polytope.name}</div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/20 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-zinc-200">四维旋转角度</div>
              <button
                type="button"
                className="rounded-md border border-white/10 bg-white/10 px-2 py-1 text-xs text-zinc-50 transition hover:bg-white/15"
                onClick={resetAngles}
              >
                重置角度
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <AngleControl label="XY 平面" valueDeg={anglesDeg.xy} onChange={(v) => setAngleDeg("xy", v)} />
              <AngleControl label="XZ 平面" valueDeg={anglesDeg.xz} onChange={(v) => setAngleDeg("xz", v)} />
              <AngleControl label="XW 平面" valueDeg={anglesDeg.xw} onChange={(v) => setAngleDeg("xw", v)} />
              <AngleControl label="YZ 平面" valueDeg={anglesDeg.yz} onChange={(v) => setAngleDeg("yz", v)} />
              <AngleControl label="YW 平面" valueDeg={anglesDeg.yw} onChange={(v) => setAngleDeg("yw", v)} />
              <AngleControl label="ZW 平面" valueDeg={anglesDeg.zw} onChange={(v) => setAngleDeg("zw", v)} />
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/20 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-zinc-200">投影参数</div>
              <div className="font-mono text-xs text-[#9FB0C0]">d={wPerspectiveDistance.toFixed(2)}</div>
            </div>
            <div className="mt-2">
              <input
                type="range"
                min={1.5}
                max={10}
                step={0.05}
                value={wPerspectiveDistance}
                onChange={(e) => setWPerspectiveDistance(Number(e.target.value))}
                className="w-full accent-[#4DA3FF]"
                aria-label="W 透视距离"
              />
              <div className="mt-2 text-xs text-[#9FB0C0]">d 越小，W 方向透视效果越强。</div>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/20 p-3">
            <div className="text-xs font-medium text-zinc-200">视角控制</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm text-zinc-50 transition hover:bg-white/15"
                onClick={() => canvasRef.current?.resetCamera()}
              >
                重置相机视角
              </button>
            </div>
            <div className="mt-2 text-xs text-[#9FB0C0]">拖拽旋转，滚轮缩放，右键平移。</div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[520px] overflow-hidden rounded-xl border border-white/10 bg-black/20">
        <div className="absolute left-3 top-3 z-10 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-xs text-zinc-200">
          渲染视窗（{polytope.name}）
        </div>
        <ViewerCanvas ref={canvasRef} points={points3} edges={polytope.edges} className="absolute inset-0" />
      </section>
    </div>
  );
}
