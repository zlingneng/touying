export default function Help() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <section className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h1 className="text-base font-semibold text-zinc-50">帮助与说明</h1>
        <p className="mt-2 text-sm text-[#9FB0C0]">
          你可以通过调整四维旋转角度，观察四维物体在三维空间中的投影如何变化。
        </p>
      </section>

      <section className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-sm font-semibold text-zinc-50">概念说明</h2>
        <div className="mt-2 space-y-2 text-sm text-[#9FB0C0]">
          <p>
            四维旋转不是围绕某一条轴，而是发生在“平面”上。比如 XY 平面旋转会混合 X 与 Y，
            而 XW 平面旋转会把 X 与第四维 W 混合。
          </p>
          <p>
            本工具的流程是：先对 4D 顶点做若干平面旋转 → 再把 4D 点透视投影到 3D → 用线段连边渲染。
            你看到的变化来自于 W 参与旋转后对投影比例的影响。
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-sm font-semibold text-zinc-50">操作指引</h2>
        <ul className="mt-2 space-y-2 text-sm text-[#9FB0C0]">
          <li>在“示例物体”中选择一个四维示例。</li>
          <li>在“查看器”里拖动滑杆或输入角度数值，实时更新投影。</li>
          <li>使用鼠标拖拽/滚轮缩放来改变三维视角，必要时重置相机与角度。</li>
        </ul>
      </section>

      <section className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-sm font-semibold text-zinc-50">鼠标操作</h2>
        <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-xs text-zinc-200">
              <tr>
                <th className="px-3 py-2">操作</th>
                <th className="px-3 py-2">效果</th>
              </tr>
            </thead>
            <tbody className="text-sm text-[#9FB0C0]">
              <tr className="border-t border-white/10">
                <td className="px-3 py-2">左键拖拽</td>
                <td className="px-3 py-2">旋转视角</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="px-3 py-2">滚轮</td>
                <td className="px-3 py-2">缩放</td>
              </tr>
              <tr className="border-t border-white/10">
                <td className="px-3 py-2">右键拖拽</td>
                <td className="px-3 py-2">平移</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
