import { useDashboardStore } from "../store/dashboardStore";
import type { SkillCategory } from "../types/dashboard";

const categories: SkillCategory[] = [
  "All",
  "Framework",
  "Styling",
  "Quality",
  "State",
  "Tooling",
];

export default function SkillFilter() {
  const selectedCategory = useDashboardStore(
    (state) => state.selectedCategory
  );
  const setSelectedCategory = useDashboardStore(
    (state) => state.setSelectedCategory
  );

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = selectedCategory === category;

        return (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-cyan-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}