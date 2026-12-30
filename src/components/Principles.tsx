import React, { useState } from "react";
import { PRINCIPLES } from "../content";
import Reveal from "./Reveal";

export default function Principles() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="principles" className="py-24 sm:py-32 lg:py-40 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="mono-label text-accent mb-4">05 / HOW I WORK</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
              A few rules I try <span className="italic text-accent">not to break.</span>
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm leading-relaxed text-muted font-light lg:pb-2">
            Pick a line to read the thinking behind it.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-8 border-t border-ink/25">
            {PRINCIPLES.map((p, idx) => {
              const isActive = active === idx;
              return (
                <div key={p.no} className="border-b border-rule">
                  <button
                    type="button"
                    onClick={() => setActive(isActive ? null : idx)}
                    aria-expanded={isActive}
                    aria-controls={`principle-${idx}`}
                    className="w-full text-left py-7 flex items-baseline gap-5 sm:gap-8 group"
                  >
                    <span className="display italic text-lg text-accent w-8 shrink-0">{p.no}</span>
                    <span className={`display text-[24px] sm:text-[34px] leading-[1.15] font-medium transition-colors ${isActive ? "text-accent" : "group-hover:text-accent"}`}>
                      {p.statement}
                    </span>
                    <span className="ml-auto text-lg text-muted shrink-0" aria-hidden="true">{isActive ? "−" : "+"}</span>
                  </button>
                  {isActive && (
                    <p id={`principle-${idx}`} className="pl-12 sm:pl-16 pb-7 max-w-2xl text-[14.5px] leading-relaxed text-muted font-light">
                      {p.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="paper-card p-6 lg:sticky lg:top-28">
              <p className="mono-label text-accent">A note on honesty</p>
              <p className="display italic text-2xl mt-3 leading-snug">
                &ldquo;I would rather under-claim a prototype than over-claim a feature.&rdquo;
              </p>
              <p className="text-[13px] leading-relaxed text-muted mt-4 font-light">
                SustainAI was a hackathon concept — second prize, no measured waste savings. Energy forecasts are
                evaluated against actual consumption across 15 buildings. Both are described as what they are.
              </p>
              <p className="mono-label text-muted text-[9px] mt-5 border-t border-rule pt-4">— Y.T.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
