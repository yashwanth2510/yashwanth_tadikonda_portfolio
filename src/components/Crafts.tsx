import React from "react";
import { CRAFTS } from "../content";
import Reveal from "./Reveal";

export default function Crafts() {
  return (
    <section id="crafts" className="py-24 sm:py-32 lg:py-40 bg-tint/45 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="mono-label text-accent mb-4">02 / THE CRAFTS</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
              Three things I <span className="italic text-accent">actually</span> do.
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm leading-relaxed text-muted font-light lg:pb-2">
            Not a bucket of buzzwords. Three connected practices — each with receipts.
          </p>
        </Reveal>

        <div className="border-t border-ink/25">
          {CRAFTS.map((craft, idx) => (
            <Reveal key={craft.number} delay={idx * 0.05}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-11 sm:py-14 border-b border-rule group">
                <div className="lg:col-span-2 flex items-start gap-4">
                  <span className="display text-5xl sm:text-6xl text-rule group-hover:text-accent/45 transition-colors leading-none">
                    {craft.number}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="display text-[28px] sm:text-[36px] leading-[1.08] font-medium">
                    {craft.title}
                  </h3>
                  <p className="display italic text-xl sm:text-2xl text-accent mt-1.5">{craft.italic}</p>
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <p className="text-[15px] leading-[1.8] text-ink/80 font-light">{craft.body}</p>
                  <div className="flex flex-wrap gap-2">
                    {craft.proofs.map((proof) => (
                      <span key={proof} className="mono-label text-[9px] px-2.5 py-1.5 border border-rule bg-cream text-ink/80">
                        {proof}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
