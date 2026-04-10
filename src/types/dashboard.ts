export type Metric = {
  label: string;
  value: string;
  change: string;
};

export type SkillCategory =
  | "All"
  | "Framework"
  | "Styling"
  | "Quality"
  | "State"
  | "Tooling";

export type SkillStat = {
  name: string;
  usage: number;
  projects: number;
  category: Exclude<SkillCategory, "All">;
};

export type ProjectStatus = "Live" | "Building" | "Planned";

export type ProjectStat = {
  name: string;
  status: ProjectStatus;
  score: number;
  stack: string[];
};