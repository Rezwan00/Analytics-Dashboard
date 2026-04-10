import { create } from "zustand";
import type { SkillCategory } from "../types/dashboard";

export type DashboardTab =
  | "Overview"
  | "Skills"
  | "Projects"
  | "Activity"
  | "Settings";

type DashboardStore = {
  selectedCategory: SkillCategory;
  selectedProject: string | null;
  activeTab: DashboardTab;
  setSelectedCategory: (category: SkillCategory) => void;
  setSelectedProject: (projectName: string) => void;
  clearSelectedProject: () => void;
  setActiveTab: (tab: DashboardTab) => void;
};

export const useDashboardStore = create<DashboardStore>((set) => ({
  selectedCategory: "All",
  selectedProject: null,
  activeTab: "Overview",

  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSelectedProject: (projectName) => set({ selectedProject: projectName }),
  clearSelectedProject: () => set({ selectedProject: null }),
  setActiveTab: (tab) => set({ activeTab: tab }),
}));