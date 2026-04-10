import StatCard from "./StatCard";
import Section from "./Section";
import ProgressBar from "./ProgressBar";
import SkillFilter from "./SkillFilter";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import ActivityChart from "./ActivityChart";

import { metrics } from "../data/metrics";
import { skillStats } from "../data/skills";
import { projectStats } from "../data/projects";
import { useDashboardStore } from "../store/dashboardStore";

export default function Dashboard() {
  const selectedCategory = useDashboardStore((state) => state.selectedCategory);
  const selectedProject = useDashboardStore((state) => state.selectedProject);
  const setSelectedProject = useDashboardStore(
    (state) => state.setSelectedProject,
  );
  const clearSelectedProject = useDashboardStore(
    (state) => state.clearSelectedProject,
  );
  const activeTab = useDashboardStore((state) => state.activeTab);

  const filteredSkills =
    selectedCategory === "All"
      ? skillStats
      : skillStats.filter((skill) => skill.category === selectedCategory);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-6 xl:px-8">
        <div className="flex gap-4 xl:gap-6 2xl:gap-8">
          <Sidebar />

          <div className="flex-1 space-y-6">
            <header className="rounded-[28px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                Developer Analytics Dashboard
              </p>

              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Track projects, frontend growth, and technical strengths.
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                    A dashboard-style portfolio project built to showcase
                    frontend work, project quality, and skill usage.
                  </p>
                </div>

                <button
                  type="button"
                  className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
                >
                  View GitHub
                </button>
              </div>
            </header>

            <TopBar />

            {activeTab === "Overview" && (
              <>
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {metrics.map((metric) => (
                    <StatCard key={metric.label} metric={metric} />
                  ))}
                </section>

                <ActivityChart />

                <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                  <Section title="Skill Usage">
                    <div className="mb-4">
                      <SkillFilter />
                    </div>

                    <div className="space-y-4">
                      {filteredSkills.map((skill) => (
                        <div
                          key={skill.name}
                          className="rounded-2xl bg-slate-950/70 p-4"
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <div>
                              <p className="font-medium text-white">
                                {skill.name}
                              </p>
                              <p className="text-sm text-slate-400">
                                {skill.category} • Used in {skill.projects}{" "}
                                projects
                              </p>
                            </div>
                            <span className="text-sm font-semibold text-slate-300">
                              {skill.usage}%
                            </span>
                          </div>
                          <ProgressBar value={skill.usage} />
                        </div>
                      ))}
                    </div>
                  </Section>

                  <Section title="Project Health">
                    <div className="space-y-4">
                      {projectStats.map((project) => {
                        const isSelected = selectedProject === project.name;

                        return (
                          <article
                            key={project.name}
                            onClick={() =>
                              isSelected
                                ? clearSelectedProject()
                                : setSelectedProject(project.name)
                            }
                            className={`cursor-pointer rounded-2xl border p-4 transition ${
                              isSelected
                                ? "border-cyan-400 bg-slate-900"
                                : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="font-semibold text-white">
                                {project.name}
                              </h3>
                              <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-300">
                                {project.status}
                              </span>
                            </div>

                            <p className="mt-3 text-sm text-slate-400">
                              Portfolio score: {project.score}/100
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                              {project.stack.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>

                            {isSelected && (
                              <p className="mt-4 text-sm text-cyan-300">
                                Selected project for deeper analysis.
                              </p>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </Section>
                </section>
              </>
            )}

            {activeTab === "Skills" && (
              <Section title="All Skills">
                <div className="mb-4">
                  <SkillFilter />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-white">
                          {skill.name}
                        </h3>
                        <span className="text-sm text-cyan-300">
                          {skill.usage}%
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400">
                        {skill.category} • Used in {skill.projects} projects
                      </p>
                      <div className="mt-4">
                        <ProgressBar value={skill.usage} />
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {activeTab === "Projects" && (
              <Section title="Projects">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {projectStats.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-white">
                          {project.name}
                        </h3>
                        <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-300">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-slate-400">
                        Portfolio score: {project.score}/100
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {activeTab === "Activity" && <ActivityChart />}

            {activeTab === "Settings" && (
              <Section title="Settings">
                <div className="space-y-4 text-sm text-slate-300">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    Theme toggle coming next
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    Layout preferences coming next
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    Saved filters coming next
                  </div>
                </div>
              </Section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
