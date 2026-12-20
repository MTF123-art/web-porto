"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { useLanguage } from "./LanguageContext";
import { ProjectBrowserFrame } from "./ProjectBrowserFrame";
import { Reveal } from "./Reveal";

const CATEGORIES: ProjectCategory[] = ["all", "web", "mobile", "iot", "govtech"];

export function ProjectsSection() {
  const { lang, content, showNotice } = useLanguage();
  const { projects, meta } = content;
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const filtered =
    filter === "all"
      ? projects.items
      : projects.items.filter((item) => item.categories.includes(filter));

  const getCount = (cat: ProjectCategory) =>
    cat === "all"
      ? projects.items.length
      : projects.items.filter((item) => item.categories.includes(cat)).length;

  const handleProjectClick = (project: ProjectItem) => {
    const url = project.liveUrl || project.repoUrl;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    showNotice(meta.projectPlaceholderToast);
  };

  return (
    <section
      id="projects"
      className="surface-bone w-full relative py-20 md:py-28"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Monumental index header + sharp underline filter */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b-2 border-[#0b1623]">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#0d66a8] mb-3">
                01 {"//"} {projects.eyebrow}
              </div>
              <h2
                aria-label={lang === "en" ? "PROJECT index." : "INDEKS karya."}
                className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.9] text-[#0b1623] text-[clamp(2.6rem,6vw,5rem)]"
              >
                {lang === "en" ? (
                  <>
                    PROJECT{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#1282d4]">
                      index.
                    </span>
                  </>
                ) : (
                  <>
                    INDEKS{" "}
                    <span className="font-editorial italic font-normal normal-case tracking-normal text-[#1282d4]">
                      karya.
                    </span>
                  </>
                )}
              </h2>
            </div>

            {/* Sharp mono filter buttons */}
            <div
              role="group"
              aria-label={lang === "en" ? "Filter projects by category" : "Filter proyek berdasarkan kategori"}
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(cat)}
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-2.5 sm:py-2 min-h-[38px] sm:min-h-0 border cursor-pointer transition-colors ${
                      active
                        ? "bg-[#0b1623] text-[#f2f1ed] border-[#0b1623]"
                        : "bg-transparent text-[#465463] border-[#0b1623]/25 hover:border-[#0d66a8] hover:text-[#0d66a8]"
                    }`}
                  >
                    {projects.filterLabels[cat]}{" "}
                    <span className={active ? "text-[#7cc4fa]" : "text-[#465463]"}>
                      [{String(getCount(cat)).padStart(2, "0")}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Full-width ruled Editorial Exhibit Plates */}
        <div className="divide-y divide-[#0b1623]/25 border-b border-[#0b1623]/25">
          {filtered.map((project, idx) => (
            <Reveal key={project.code} delayMs={idx * 40}>
              <article className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Col 1: Giant mono plate number + metadata */}
                <div className="lg:col-span-2 flex lg:flex-col justify-between items-baseline lg:items-start gap-2">
                  <span className="font-display text-5xl md:text-6xl font-extrabold leading-none tracking-tighter text-[#0b1623]/15 group-hover:text-[#1282d4] transition-colors">
                    {project.id}
                  </span>
                  <div className="lg:mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#465463] space-y-1 text-right lg:text-left">
                    <div className="font-bold text-[#0d66a8]">{project.code}</div>
                    <div>{project.year}</div>
                  </div>
                </div>

                {/* Col 2: Title, client, summary, spec chips, CTA */}
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0d66a8]">
                      {project.typeLabel}
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em] leading-[0.95] text-[#0b1623] mt-1.5 group-hover:text-[#1282d4] transition-colors">
                      {project.title}
                    </h3>
                    <div className="font-editorial italic text-xl text-[#465463] mt-1">
                      {project.client}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#384654] max-w-lg">
                    {project.description}
                  </p>

                  {/* Sharp bordered mono highlights */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] border border-[#0b1623]/30 bg-white/70 px-2 py-1 text-[#0b1623]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => handleProjectClick(project)}
                      className="inline-flex items-center gap-2 pb-1 border-b-2 border-[#0b1623] font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#0b1623] hover:text-[#1282d4] hover:border-[#1282d4] cursor-pointer transition-colors"
                    >
                      <span>
                        {project.liveUrl
                          ? projects.liveCta
                          : project.repoUrl
                          ? projects.repoCta
                          : projects.pendingLiveLabel}
                      </span>
                      {(project.liveUrl || project.repoUrl) && (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <span className="font-mono text-[10px] text-[#465463]">
                      {project.stack.slice(0, 3).join(" / ")}
                    </span>
                  </div>
                </div>

                {/* Col 3: Architectural Blueprint Plate Frame */}
                <div className="lg:col-span-5">
                  <ProjectBrowserFrame project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Minimal open slot strip */}
        {filter === "all" && (
          <Reveal delayMs={60}>
            <div className="py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#0b1623]">
              <div className="flex items-baseline gap-5">
                <span className="font-display text-3xl font-extrabold text-[#1282d4]">
                  07
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#0b1623]">
                    {projects.nextBuildTitle}
                  </h3>
                  <p className="text-sm text-[#465463] mt-0.5">
                    {projects.nextBuildDesc}
                  </p>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 bg-[#0b1623] hover:bg-[#1282d4] text-white font-mono text-[10px] font-bold uppercase tracking-[0.22em] px-5 py-3.5 transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>{projects.nextBuildCta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
