import React from "react";
import { CERTIFICATES, EDUCATION_LIST, PUBLICATIONS } from "../data";
import { TIMELINE } from "../content";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="py-24 sm:py-32 lg:py-40 bg-tint/45 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="mb-14 sm:mb-20">
          <p className="mono-label text-accent mb-4">06 / THE JOURNEY</p>
          <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
            From robots to <span className="italic text-accent">reporting.</span>
          </h2>
          <p className="text-sm text-muted mt-5 max-w-xl font-light leading-relaxed">
            Same instinct throughout: understand the system, then make it useful to the people who live in it.
          </p>
        </Reveal>

        <div className="border-t border-ink/25">
          {TIMELINE.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 0.03}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-8 border-b border-rule">
                <div className="lg:col-span-3">
                  <span className="mono-label text-accent text-[10px]">{item.year}</span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="display text-[22px] sm:text-[25px] leading-[1.15] font-medium">{item.title}</h3>
                  <p className="mono-label text-muted text-[9px] mt-2">{item.org}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[14px] leading-relaxed text-ink/75 font-light">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-cream border border-rule p-6">
            <p className="mono-label text-accent">EDUCATION</p>
            <h3 className="display text-[21px] leading-snug mt-3 font-medium">{EDUCATION_LIST[0].degree}</h3>
            <p className="text-[13px] text-muted mt-2">{EDUCATION_LIST[0].school} · {EDUCATION_LIST[0].duration}</p>
            <p className="mono-label text-muted text-[9px] mt-4">{EDUCATION_LIST[0].gpa}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {EDUCATION_LIST[0].coursework.map((c) => (
                <span key={c} className="text-[10px] border border-rule px-2 py-1 text-muted">{c}</span>
              ))}
            </div>
          </div>

          <div className="bg-cream border border-rule p-6">
            <p className="mono-label text-accent">CREDENTIALS</p>
            <ul className="mt-4 space-y-4">
              {CERTIFICATES.map((cert) => (
                <li key={cert.name}>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] leading-snug font-medium hover:text-accent transition-colors inline-flex items-start gap-1.5"
                    >
                      <span>{cert.name}</span><span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="text-[14px] leading-snug">{cert.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-cream border border-rule p-6">
            <p className="mono-label text-accent">PRESENTATION</p>
            <h3 className="display text-[21px] leading-snug mt-3 font-medium">{PUBLICATIONS[0].title}</h3>
            <p className="mono-label text-muted text-[9px] mt-2">{PUBLICATIONS[0].date}</p>
            <p className="text-[13px] leading-relaxed text-muted mt-3 font-light">
              {PUBLICATIONS[0].highlights[0]} {PUBLICATIONS[0].highlights[2]}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
