import React, { useMemo, useState } from "react";
import { QUESTIONS } from "../content";
import Reveal from "./Reveal";

export default function PortfolioNotes() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(0);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return QUESTIONS.map((_, i) => i);
    return QUESTIONS.map((item, i) => ({ item, i }))
      .filter(({ item }) =>
        `${item.q} ${item.a} ${item.tags.join(" ")}`.toLowerCase().includes(q)
      )
      .map(({ i }) => i);
  }, [query]);

  const activeIndex = selected !== null && results.includes(selected) ? selected : results[0] ?? null;

  return (
    <section id="notes" className="py-24 sm:py-32 lg:py-40 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <p className="mono-label text-accent mb-4">07 / PORTFOLIO INDEX</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
              Ask me <span className="italic text-accent">anything</span><br />about the work.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-sm leading-relaxed text-muted font-light">
              Not a chatbot. A small, handwritten index of answers — search or pick a card.
            </p>
            <span className="mono-label text-[9px] text-accent inline-block mt-3">NO AI, JUST ANSWERS I WROTE</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="paper-card p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-5">
              <label htmlFor="notes-search" className="mono-label text-muted text-[9px] block mb-2">
                SEARCH THE INDEX
              </label>
              <input
                id="notes-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="agents, DP-600, hackathon, automation..."
                className="w-full bg-paper border border-rule px-3.5 py-3 text-[13px] placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />

              <div className="mt-5 flex flex-col gap-1 max-h-[420px] overflow-y-auto pr-1">
                {results.length === 0 ? (
                  <p className="text-sm text-muted py-4 font-light">No matching note. Try &ldquo;agents&rdquo; or &ldquo;contact&rdquo;.</p>
                ) : (
                  results.map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelected(i)}
                      aria-pressed={activeIndex === i}
                      className={`text-left px-3.5 py-3 text-[13.5px] border-l-2 transition-colors ${
                        activeIndex === i
                          ? "border-accent bg-accent-soft/60 text-ink font-medium"
                          : "border-transparent hover:bg-tint/60 text-ink/80"
                      }`}
                    >
                      {QUESTIONS[i].q}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-rule pt-6 lg:pt-0 lg:pl-8">
              {activeIndex !== null ? (
                <div>
                  <p className="mono-label text-accent text-[9px]">INDEX CARD / {String(activeIndex + 1).padStart(2, "0")}</p>
                  <h3 className="display text-[26px] sm:text-[34px] leading-[1.15] font-medium mt-3">
                    {QUESTIONS[activeIndex].q}
                  </h3>
                  <p className="text-[15.5px] leading-[1.8] text-ink/80 font-light mt-6">
                    {QUESTIONS[activeIndex].a}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-8 pt-5 border-t border-rule">
                    {QUESTIONS[activeIndex].tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="mono-label text-[9px] text-muted">#{tag}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="display italic text-2xl text-muted">Nothing filed under that yet.</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
