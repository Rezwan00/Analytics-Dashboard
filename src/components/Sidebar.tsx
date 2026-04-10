import { useDashboardStore, type DashboardTab } from "../store/dashboardStore";

const navItems: DashboardTab[] = [
  "Overview",
  "Skills",
  "Projects",
  "Activity",
  "Settings",
];

export default function Sidebar() {
  const activeTab = useDashboardStore((state) => state.activeTab);
  const setActiveTab = useDashboardStore((state) => state.setActiveTab);

  return (
    <aside className="hidden w-64 shrink-0 rounded-3xl border border-slate-800 bg-slate-900 p-5 lg:block">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
          Dashboard
        </p>
        <h2 className="mt-3 text-xl font-bold text-white">Dev Analytics</h2>
      </div>

      <nav className="mt-8 space-y-2">
        {navItems.map((item) => {
          const isActive = activeTab === item;

          return (
            <button
              type="button"
              key={item}
              onClick={() => setActiveTab(item)}
              className={`flex w-full items-center rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? "bg-cyan-500 text-slate-950"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 rounded-2xl bg-slate-950/70 p-4">
        <p className="text-sm font-medium text-white">Current Focus</p>
        <p className="mt-2 text-sm text-slate-400">
          Building responsive dashboards with React, TypeScript, Astro, and
          Zustand.
        </p>
      </div>
    </aside>
  );
}
