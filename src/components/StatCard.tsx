import type { Metric } from "../types/dashboard";

type StatCardProps = {
  metric: Metric;
};

export default function StatCard({ metric }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/20">
      <p className="text-sm text-slate-400">{metric.label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{metric.value}</p>
      <p className="mt-2 text-sm text-emerald-400">{metric.change}</p>
    </div>
  );
}