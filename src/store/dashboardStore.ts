import { create } from "zustand";
import type { SkillCategory } from "../types/dashboard";

type DashboardStore = {
  selectedCategory: SkillCategory;
  selectedProject: string | null;
  setSelectedCategory: (category: SkillCategory) => void;
  setSelectedProject: (projectName: string) => void;
  clearSelectedProject: () => void;
};

export const useDashboardStore = create<DashboardStore>((set) => ({
  selectedCategory: "All",
  selectedProject: null,

  setSelectedCategory: (category) => set({ selectedCategory: category }),

  setSelectedProject: (projectName) => set({ selectedProject: projectName }),

  clearSelectedProject: () => set({ selectedProject: null }),
}));