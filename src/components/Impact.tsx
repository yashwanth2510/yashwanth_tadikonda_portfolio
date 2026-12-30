import React from "react";
import Reveal from "./Reveal";

const NUMBERS = [
  { n: "12", label: "Fabric data agents", sub: "one parent orchestrating domain specialists" },
  { n: "11", label: "Dashboard handovers", sub: "documented measures, sources & refresh steps" },
  { n: "7+", label: "Reusable automations", sub: "extraction, reconciliation, reporting, alerts" },
  { n: "~350", label: "Colleagues trained", sub: "practical AI literacy, not a one-off slide" },
  { n: "24", label: "Curriculum sessions", sub: "prompting, responsible AI & Microsoft 365 Copilot" },
  { n: "15", label: "Buildings forecast", sub: "Python models with actuals kept separate" }
];

export default function Impact() {
  return (
    <section className="bg-ink text-cream py-24 sm:py-32 relative overflow-hidden" aria-label="Impact in numbers">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-cream/10 pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full border border-accent/30 pointer-events-none" aria-hidden="true" />
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 relative">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="mono-label text-accent mb-4">BY THE NUMBERS</p>
            <h2 className="display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.02] font-medium">
              Receipts, <span className="italic text-accent-soft">not adjectives.</span>
            </h2>
          </div>
          <p className="mono-label text-cream/55 text-[10px] max-w-xs leading-relaxed">
            NUMBERS FROM SHIPPED WORK, PROTOTYPES LABELLED HONESTLY.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 border-t border-cream/20 pt-12">
          {NUMBERS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.04}>
              <p className="display text-[clamp(3rem,6vw,5.2rem)] leading-none font-normal text-cream">
                {item.n}<span className="text-accent">.</span>
              </p>
              <p className="text-[14px] font-medium mt-3">{item.label}</p>
              <p className="text-[12px] text-cream/55 mt-1 font-light leading-snug">{item.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
