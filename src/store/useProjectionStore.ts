import { create } from "zustand";

import type { RotationAngles, RotationPlane } from "@/utils/geom4d";
import type { Polytope4DId } from "@/utils/samples4d";

export type RotationAnglesDeg = RotationAngles;

const defaultAnglesDeg: RotationAnglesDeg = {
  xy: 0,
  xz: 0,
  xw: 0,
  yz: 0,
  yw: 0,
  zw: 0,
};

type State = {
  polytopeId: Polytope4DId;
  anglesDeg: RotationAnglesDeg;
  wPerspectiveDistance: number;

  setPolytopeId: (id: Polytope4DId) => void;
  setAngleDeg: (plane: RotationPlane, valueDeg: number) => void;
  resetAngles: () => void;
  setWPerspectiveDistance: (v: number) => void;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export const useProjectionStore = create<State>((set) => ({
  polytopeId: "tesseract",
  anglesDeg: defaultAnglesDeg,
  wPerspectiveDistance: 4,

  setPolytopeId: (id) => set({ polytopeId: id }),
  setAngleDeg: (plane, valueDeg) =>
    set((s) => ({
      anglesDeg: {
        ...s.anglesDeg,
        [plane]: clamp(valueDeg, -180, 180),
      },
    })),
  resetAngles: () => set({ anglesDeg: defaultAnglesDeg }),
  setWPerspectiveDistance: (v) => set({ wPerspectiveDistance: clamp(v, 1.5, 10) }),
}));

