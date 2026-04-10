export default function TopBar() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-400">Welcome back</p>
        <h2 className="text-2xl font-bold text-white">Frontend Overview</h2>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="rounded-2xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">
          Export
        </button>
        <button className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
          New Report
        </button>
      </div>
    </div>
  );
}