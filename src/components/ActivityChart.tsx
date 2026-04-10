const activityData = [40, 55, 48, 70, 62, 80, 76, 90, 72, 68, 84, 96];

export default function ActivityChart() {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-black/20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Weekly Activity</h2>
          <p className="mt-1 text-sm text-slate-400">
            Simulated frontend productivity and learning activity
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
          +12%
        </span>
      </div>

      <div className="mt-6 flex h-64 items-end gap-3">
        {activityData.map((value, index) => (
          <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2">
            <div
              className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-violet-500"
              style={{ height: `${value * 2}px` }}
            />
            <span className="text-center text-xs text-slate-500">W{index + 1}</span>
          </div>
        ))}
      </div>
    </section>
  );
}