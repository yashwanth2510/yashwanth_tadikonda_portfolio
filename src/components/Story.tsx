import React from "react";
import Reveal from "./Reveal";

const MARGINALIA = [
  { k: "Currently", v: "DI & BI Assistant Manager\nCBRE · Microsoft Account" },
  { k: "Based in", v: "India" },
  { k: "Credential", v: "DP-600 · Fabric Analytics Engineer" },
  { k: "Roots", v: "B.Tech CS (Robotics), VIT Vellore" },
  { k: "Also", v: "Vahani Scholar · Hackathon 2nd prize" }
];

export default function Story() {
  return (
    <section id="story" className="py-24 sm:py-32 lg:py-40 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="chapter-rule mono-label text-accent mb-10 sm:mb-16">
          <span>01 / THE STORY</span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 className="display text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[1.02] font-medium">
                  Hi, I&apos;m <span className="italic text-accent">Yashwanth.</span>
                </h2>
                <p className="mono-label text-muted mt-4">Making AI work for business.</p>

                <dl className="mt-10 border-t border-rule divide-y divide-rule">
                  {MARGINALIA.map((row) => (
                    <div key={row.k} className="py-3.5 flex flex-col sm:flex-row sm:gap-6">
                      <dt className="mono-label text-muted text-[10px] sm:w-28 shrink-0 pt-0.5">{row.k}</dt>
                      <dd className="text-[13px] leading-snug whitespace-pre-line">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-9 flex items-center gap-4">
                  <span className="display italic text-3xl text-accent">Yashwanth</span>
                  <span className="mono-label text-muted text-[9px] leading-snug">
                    Usually with<br />a cup of filter coffee
                  </span>
                </div>
              </Reveal>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-7 text-[16px] sm:text-[18px] leading-[1.8] text-ink/85 font-light">
            <Reveal>
              <p className="dropcap">
                I started out building robots and deep-learning models at VIT Vellore — an MRI classifier, a
                Raspberry Pi patrolling robot, an Arduino rider-safety device. The engineering was fun, but I kept
                getting pulled toward a more stubborn question: <em className="text-ink not-italic font-medium">why do so many
                good technical solutions never make it into everyday work?</em>
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <p>
                Today I answer that question at CBRE on the Microsoft account. I lead end-to-end enterprise BI
                delivery — KPI definitions, Power Query transformations, DAX logic, reconciliation, refresh governance —
                and build the AI layer on top of it. That includes an Enterprise BI Agent orchestrating{" "}
                <strong className="font-medium text-ink">12 specialized Microsoft Fabric data agents</strong>, AskOps
                (a Copilot Studio employee assistant grounded in an approved knowledge base), and practical Power
                Platform automations that take the repetition out of extraction, reconciliation and reporting.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <blockquote className="border-l-2 border-accent pl-6 py-1 my-10 display italic text-[26px] sm:text-[34px] leading-[1.25] text-ink font-normal">
                &ldquo;A dashboard is only as good as the handover behind it. An agent is only as good as the data
                it&apos;s allowed to answer from.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={0.1}>
              <p>
                So I document. I prepared structured technical handovers for{" "}
                <strong className="font-medium text-ink">11 dashboards</strong> so new owners can trace sources and
                measures without guessing. I built a{" "}
                <strong className="font-medium text-ink">24-session AI literacy curriculum</strong> and trained
                approximately <strong className="font-medium text-ink">350 colleagues</strong> on prompting, responsible
                AI, Microsoft 365 Copilot and workflow automation. Adoption isn&apos;t a launch-day metric; it&apos;s
                the work itself.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p>
                Alongside the day job I like building small, strange, fully working things on the web — a typing
                studio with a mechanical-keyboard arcade, a constellation-shaped Responsible AI academy, and camera-driven
                browser art that runs entirely on your device. At Microsoft&apos;s Build for the Planet hackathon,
                SustainAI Copilot won <strong className="font-medium text-ink">second prize</strong> as a predictive
                demand concept. I&apos;m careful to call it a prototype: we never measured food-waste savings, so we
                don&apos;t claim them. Same with my Python energy forecasting across 15 buildings — actuals and forecasts
                stay separate so predictions can be checked honestly.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p>
                I&apos;m a Microsoft Certified Fabric Analytics Engineer (DP-600), one of 50 Vahani national merit
                scholars, and someone who believes the most useful thing you can ship is a system that keeps working
                after you leave the room.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
