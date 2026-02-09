import { NavLink, Outlet, useLocation } from "react-router-dom";

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "rounded-md px-3 py-2 text-sm font-medium transition",
          isActive
            ? "bg-zinc-800 text-zinc-50"
            : "text-zinc-200 hover:bg-zinc-900 hover:text-zinc-50",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}

export default function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-dvh bg-[#0B0F14] text-[#E6EDF3]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0B0F14]/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-wide text-zinc-50"
            aria-label="回到查看器"
          >
            四维投影
            <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-normal text-zinc-200">
              4D→3D
            </span>
          </NavLink>

          <nav className="flex items-center gap-1">
            <NavItem to="/" label="查看器" />
            <NavItem to="/library" label="示例物体" />
            <NavItem to="/help" label="帮助" />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-screen-2xl px-4 py-4">
        <Outlet key={location.pathname} />
      </main>
    </div>
  );
}

