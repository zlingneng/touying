export type Vec3 = [number, number, number];
export type Vec4 = [number, number, number, number];

export type RotationPlane = "xy" | "xz" | "xw" | "yz" | "yw" | "zw";
export type RotationAngles = Record<RotationPlane, number>;

export function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function radToDeg(rad: number) {
  return (rad * 180) / Math.PI;
}

type Mat4 = [
  [number, number, number, number],
  [number, number, number, number],
  [number, number, number, number],
  [number, number, number, number],
];

function matMul(a: Mat4, b: Mat4): Mat4 {
  const out: Mat4 = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      out[r][c] =
        a[r][0] * b[0][c] +
        a[r][1] * b[1][c] +
        a[r][2] * b[2][c] +
        a[r][3] * b[3][c];
    }
  }

  return out;
}

function matVecMul(m: Mat4, v: Vec4): Vec4 {
  return [
    m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2] + m[0][3] * v[3],
    m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2] + m[1][3] * v[3],
    m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2] + m[2][3] * v[3],
    m[3][0] * v[0] + m[3][1] * v[1] + m[3][2] * v[2] + m[3][3] * v[3],
  ];
}

function identity(): Mat4 {
  return [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1],
  ];
}

function planeRotation(plane: RotationPlane, angle: number): Mat4 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);

  const m = identity();

  const set = (i: number, j: number) => {
    m[i][i] = c;
    m[j][j] = c;
    m[i][j] = -s;
    m[j][i] = s;
  };

  if (plane === "xy") set(0, 1);
  if (plane === "xz") set(0, 2);
  if (plane === "xw") set(0, 3);
  if (plane === "yz") set(1, 2);
  if (plane === "yw") set(1, 3);
  if (plane === "zw") set(2, 3);

  return m;
}

export function buildRotationMatrix(angles: RotationAngles): Mat4 {
  const order: RotationPlane[] = ["xy", "xz", "xw", "yz", "yw", "zw"];
  let m = identity();
  for (const p of order) {
    const a = angles[p] ?? 0;
    if (a !== 0) m = matMul(planeRotation(p, a), m);
  }
  return m;
}

export function rotateVec4(v: Vec4, angles: RotationAngles): Vec4 {
  return matVecMul(buildRotationMatrix(angles), v);
}

export function rotateVertices(vertices: Vec4[], angles: RotationAngles): Vec4[] {
  const m = buildRotationMatrix(angles);
  return vertices.map((v) => matVecMul(m, v));
}

export function project4Dto3D(
  v: Vec4,
  opts: { wPerspectiveDistance: number },
): Vec3 {
  const d = opts.wPerspectiveDistance;
  const denom = d - v[3];
  const k = denom === 0 ? 1e6 : d / denom;
  return [v[0] * k, v[1] * k, v[2] * k];
}

export function projectVertices4Dto3D(
  vertices: Vec4[],
  opts: { wPerspectiveDistance: number },
): Vec3[] {
  return vertices.map((v) => project4Dto3D(v, opts));
}

