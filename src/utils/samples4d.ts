import type { Vec4 } from "@/utils/geom4d";

export type Edge = [number, number];

export type Polytope4DId = "tesseract" | "cross_polytope";

export type Polytope4D = {
  id: Polytope4DId;
  name: string;
  description: string;
  vertices: Vec4[];
  edges: Edge[];
};

function uniqueEdges(edges: Edge[]): Edge[] {
  const seen = new Set<string>();
  const out: Edge[] = [];
  for (const [a0, b0] of edges) {
    const a = Math.min(a0, b0);
    const b = Math.max(a0, b0);
    const k = `${a}-${b}`;
    if (a === b) continue;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push([a, b]);
  }
  return out;
}

function buildTesseract(): Polytope4D {
  const vertices: Vec4[] = [];
  const values = [-1, 1];
  for (const x of values) {
    for (const y of values) {
      for (const z of values) {
        for (const w of values) {
          vertices.push([x, y, z, w]);
        }
      }
    }
  }

  const edges: Edge[] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const a = vertices[i];
      const b = vertices[j];
      let diff = 0;
      for (let k = 0; k < 4; k++) if (a[k] !== b[k]) diff++;
      if (diff === 1) edges.push([i, j]);
    }
  }

  return {
    id: "tesseract",
    name: "超立方体（Tesseract）",
    description: "4D 超立方体：16 个顶点，边连接仅差一个坐标的点。",
    vertices,
    edges: uniqueEdges(edges),
  };
}

function buildCrossPolytope(): Polytope4D {
  const vertices: Vec4[] = [
    [1, 0, 0, 0],
    [-1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, -1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, -1, 0],
    [0, 0, 0, 1],
    [0, 0, 0, -1],
  ];

  const edges: Edge[] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const a = vertices[i];
      const b = vertices[j];
      const isOpposite = a[0] === -b[0] && a[1] === -b[1] && a[2] === -b[2] && a[3] === -b[3];
      if (!isOpposite) edges.push([i, j]);
    }
  }

  return {
    id: "cross_polytope",
    name: "16胞体（Cross Polytope）",
    description: "4D 正交多胞体：8 个顶点（±坐标轴），每个顶点连向除对顶点外的所有点。",
    vertices,
    edges: uniqueEdges(edges),
  };
}

export const POLYTOPES_4D: Polytope4D[] = [buildTesseract(), buildCrossPolytope()];

export function getPolytopeById(id: Polytope4DId): Polytope4D {
  const found = POLYTOPES_4D.find((p) => p.id === id);
  return found ?? POLYTOPES_4D[0];
}

