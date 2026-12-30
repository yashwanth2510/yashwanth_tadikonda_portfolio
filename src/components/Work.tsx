import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROJECTS } from "../data";
import { CASE_STUDY_META, LAB_SUMMARIES } from "../content";
import Reveal from "./Reveal";

export default function Work() {
  const [open, setOpen] = useState<string | null>(PROJECTS[0].title);
  const reduced = useReducedMotion();
  const selected = PROJECTS.slice(0, 7);
  const lab = PROJECTS.slice(7);

  return (
    <section id="work" className="py-24 sm:py-32 lg:py-40 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="mono-label text-accent mb-4">03 / SELECTED WORK</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
              Case studies, <span className="italic text-accent">not wallpaper.</span>
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm leading-relaxed text-muted font-light lg:pb-2">
            Enterprise work first, with the problem and the build laid out. Open a brief for the details.
          </p>
        </Reveal>

        <div className="border-t border-ink/25">
          {selected.map((project, idx) => {
            const meta = CASE_STUDY_META[project.title];
            const isOpen = open === project.title;
            return (
              <Reveal key={project.title} delay={idx * 0.03}>
                <article className={`border-b border-rule transition-colors ${isOpen ? "bg-cream/80" : "hover:bg-cream/40"}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : project.title)}
                    aria-expanded={isOpen}
                    aria-controls={`case-${idx}`}
                    className="w-full text-left py-7 sm:py-9 px-2 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-1 flex items-center gap-4">
                      <span className="mono-label text-accent">{String(idx + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="lg:col-span-5">
                      <h3 className="display text-[24px] sm:text-[31px] leading-[1.12] font-medium group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      {meta && <p className="mono-label text-muted text-[9px] mt-2.5">{meta.domain}</p>}
                    </div>
                    <div className="lg:col-span-4">
                      <p className="text-[14px] leading-relaxed text-muted font-light">{meta?.summary}</p>
                    </div>
                    <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-4">
                      {meta && (
                        <span className="mono-label text-[9px] px-2.5 py-1.5 border border-accent/40 text-accent whitespace-nowrap">
                          {meta.metric}
                        </span>
                      )}
                      <span className="text-xl text-ink/70 w-7 text-center" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`case-${idx}`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 sm:px-5 pb-9 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                          <div className="lg:col-start-2 lg:col-span-5">
                            <p className="mono-label text-muted text-[9px] mb-3">The build</p>
                            <ul className="space-y-2.5">
                              {project.highlights.map((h, i) => (
                                <li key={i} className="text-[13.5px] leading-relaxed text-ink/80 flex gap-3 font-light">
                                  <span className="text-accent mono-label text-[10px] mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="lg:col-start-8 lg:col-span-4">
                            <p className="mono-label text-muted text-[9px] mb-3">Built with</p>
                            <div className="flex flex-wrap gap-2">
                              {project.tech.map((t) => (
                                <span key={t} className="text-[11px] border border-rule bg-paper px-2.5 py-1.5 text-ink/75">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20 sm:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="mono-label text-accent mb-2">04 / THE LAB</p>
              <h3 className="display text-3xl sm:text-4xl font-medium">
                Also built, <span className="italic text-muted">for the joy of it.</span>
              </h3>
            </div>
            <span className="mono-label text-muted text-[9px]">{lab.length} PROJECTS · SOME LIVE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {lab.map((project, idx) => (
              <article
                key={project.title}
                className="bg-cream border border-rule p-5 flex flex-col justify-between hover:border-ink hover:shadow-[4px_4px_0px_#1B1A17] transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <span className="mono-label text-muted text-[9px]">LAB / {String(idx + 1).padStart(2, "0")}</span>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} in a new tab`}
                        className="text-accent text-base leading-none hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform"
                      >
                        ↗
                      </a>
                    ) : (
                      <span className="text-rule text-base" aria-hidden="true">✳</span>
                    )}
                  </div>
                  <h4 className="display text-[19px] leading-[1.2] font-medium">{project.title}</h4>
                  <p className="text-[12.5px] leading-relaxed text-muted mt-2.5 font-light">
                    {LAB_SUMMARIES[project.title] || project.highlights[0]}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-5 pt-3 border-t border-rule">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="mono-label text-[8px] text-muted">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
