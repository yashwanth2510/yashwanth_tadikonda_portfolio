import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { MARQUEE_WORDS } from "../content";

const STATS = [
  { n: "12", label: "Fabric data agents" },
  { n: "11", label: "Dashboard handovers" },
  { n: "7+", label: "Reusable automations" },
  { n: "~350", label: "Colleagues trained" }
];

export default function Hero() {
  const reduced = useReducedMotion();
  const entrance = reduced ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <section id="top" className="relative pt-[104px] sm:pt-[124px] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div {...entrance} transition={{ duration: 0.7 }} className="flex flex-wrap items-center gap-3 mono-label text-muted mb-8">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="w-2 h-2 rounded-full bg-accent soft-blink" />
            Portfolio · 2026
          </span>
          <span className="text-rule">/</span>
          <span>CBRE · Microsoft Account</span>
          <span className="text-rule">/</span>
          <span>Based in India</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-8">
            <motion.h1
              {...entrance}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="display font-medium text-[clamp(3.15rem,8.7vw,8.2rem)] leading-[0.94] text-ink"
            >
              Making AI <span className="italic text-accent font-normal">work</span>
              <br />
              for business<span className="text-accent">.</span>
            </motion.h1>

            <motion.p
              {...entrance}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="mt-8 max-w-[620px] text-[17px] sm:text-[19px] leading-[1.65] text-muted font-light"
            >
              I&apos;m <span className="text-ink font-medium">Yashwanth Tadikonda</span> — a DI &amp; BI Assistant Manager
              who turns messy business questions into <span className="text-ink">agents, analytics, and workflows</span> people
              actually use.
            </motion.p>

            <motion.div {...entrance} transition={{ duration: 0.8, delay: 0.26 }} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#story"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-cream text-[13px] font-semibold border border-ink hover:bg-accent hover:border-accent transition-colors"
              >
                Read the story <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-transparent text-ink text-[13px] font-semibold border border-ink/50 hover:border-ink hover:bg-cream transition-colors"
              >
                Selected work <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.p {...entrance} transition={{ duration: 0.8, delay: 0.34 }} className="mt-8 mono-label text-muted text-[10px] flex items-center gap-3">
              <span className="w-10 h-px bg-accent" />
              Microsoft Certified: Fabric Analytics Engineer (DP-600)
            </motion.p>
          </div>

          <motion.div {...entrance} transition={{ duration: 0.9, delay: 0.22 }} className="lg:col-span-4">
            <div className="paper-card p-6 sm:p-7 relative">
              <div className="flex items-start justify-between gap-3 border-b border-rule pb-4">
                <div>
                  <p className="mono-label text-accent">Field notes</p>
                  <p className="display text-xl italic mt-1">Systems, not slides.</p>
                </div>
                <span className="mono-label text-muted text-[9px] border border-rule px-2 py-1">FIG. 01</span>
              </div>

              <div className="relative h-[210px] flex items-center justify-center my-2" aria-hidden="true">
                <svg viewBox="0 0 220 210" className="w-full h-full max-w-[240px]">
                  <g className="slow-spin">
                    <circle cx="110" cy="105" r="86" fill="none" stroke="rgba(27,26,23,0.16)" strokeWidth="1" strokeDasharray="3 5" />
                    {Array.from({ length: 12 }).map((_, i) => {
                      const rad = (i * 30 * Math.PI) / 180;
                      const x = 110 + Math.cos(rad) * 86;
                      const y = 105 + Math.sin(rad) * 86;
                      return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} fill={i % 3 === 0 ? "#C84B2E" : "#1B1A17"} />;
                    })}
                  </g>
                  <g className="slow-spin-reverse">
                    <circle cx="110" cy="105" r="58" fill="none" stroke="rgba(200,75,46,0.38)" strokeWidth="1" strokeDasharray="2 4" />
                    <circle cx="110" cy="47" r="3.5" fill="#C84B2E" />
                    <circle cx="168" cy="105" r="3.5" fill="#C84B2E" />
                  </g>
                  {Array.from({ length: 12 }).map((_, i) => {
                    const rad = (i * 30 * Math.PI) / 180;
                    return (
                      <line
                        key={i}
                        x1="110"
                        y1="105"
                        x2={110 + Math.cos(rad) * 86}
                        y2={105 + Math.sin(rad) * 86}
                        stroke="rgba(27,26,23,0.1)"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <circle cx="110" cy="105" r="24" fill="#FBF8F1" stroke="#1B1A17" strokeWidth="1.6" />
                  <text x="110" y="103" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#1B1A17" fontWeight="600">BI</text>
                  <text x="110" y="113" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#C84B2E" fontWeight="600">AGENT</text>
                </svg>
              </div>

              <div className="border-t border-rule pt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <p className="display text-[26px] leading-none text-ink">{s.n}</p>
                    <p className="mono-label text-muted text-[9px] mt-1 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-16 sm:mt-20 border-y border-rule bg-tint/60 overflow-hidden py-3.5" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {MARQUEE_WORDS.map((word) => (
                <span key={`${copy}-${word}`} className="mono-label text-ink/70 text-[10px] flex items-center gap-6 pr-6">
                  {word} <span className="text-accent">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
