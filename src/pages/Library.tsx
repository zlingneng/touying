import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { useProjectionStore } from "@/store/useProjectionStore";
import { POLYTOPES_4D } from "@/utils/samples4d";

export default function Library() {
  const navigate = useNavigate();
  const currentId = useProjectionStore((s) => s.polytopeId);
  const setPolytopeId = useProjectionStore((s) => s.setPolytopeId);

  const current = useMemo(() => {
    return POLYTOPES_4D.find((p) => p.id === currentId) ?? POLYTOPES_4D[0];
  }, [currentId]);

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <section className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold text-zinc-50">示例列表</div>
        <div className="mt-3 space-y-2">
          {POLYTOPES_4D.map((p) => {
            const active = p.id === currentId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPolytopeId(p.id)}
                className={[
                  "w-full rounded-lg border px-3 py-2 text-left text-sm transition",
                  active
                    ? "border-[#4DA3FF]/60 bg-[#4DA3FF]/10 text-zinc-50"
                    : "border-white/10 bg-black/20 text-zinc-200 hover:bg-black/30",
                ].join(" ")}
              >
                <div className="font-medium">{p.name}</div>
                <div className="mt-0.5 text-xs text-[#9FB0C0]">顶点 {p.vertices.length} · 边 {p.edges.length}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold text-zinc-50">示例说明</div>
        <div className="mt-3 rounded-lg border border-white/10 bg-black/20 p-3">
          <div className="text-sm font-medium text-zinc-50">{current.name}</div>
          <div className="mt-1 text-sm text-[#9FB0C0]">{current.description}</div>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm text-zinc-50 transition hover:bg-white/15"
          >
            在查看器中打开
          </button>
        </div>
      </section>
    </div>
  );
}
