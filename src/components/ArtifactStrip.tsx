import React, { useRef } from "react";
import { ARTIFACTS } from "../content";
import Sketch from "./Sketch";
import Reveal from "./Reveal";

export default function ArtifactStrip() {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  const scrollBy = (amount: number) => scroller.current?.scrollBy({ left: amount, behavior: "smooth" });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scroller.current) return;
    drag.current = { active: true, startX: e.clientX, startScroll: scroller.current.scrollLeft };
    scroller.current.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || !scroller.current) return;
    scroller.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };
  const onPointerUp = () => {
    drag.current.active = false;
  };

  return (
    <section aria-label="Small things from my desk" className="py-16 sm:py-20 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p className="mono-label text-accent mb-2">On the desk</p>
            <h2 className="display text-2xl sm:text-3xl font-medium">
              Little artifacts, <span className="italic text-muted">big obsessions.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => scrollBy(-320)} aria-label="Scroll artifacts left" className="w-9 h-9 border border-rule hover:border-ink hover:bg-cream transition-colors text-sm">←</button>
            <button type="button" onClick={() => scrollBy(320)} aria-label="Scroll artifacts right" className="w-9 h-9 border border-rule hover:border-ink hover:bg-cream transition-colors text-sm">→</button>
            <span className="mono-label text-muted text-[9px] ml-2 hidden sm:inline">DRAG / EXPLORE</span>
          </div>
        </Reveal>
      </div>

      <div
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        tabIndex={0}
        role="region"
        aria-label="Illustrated desk artifacts, scroll horizontally"
        className="no-scrollbar flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-14 pb-2 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
      >
        {ARTIFACTS.map((item, i) => (
          <figure
            key={item.caption}
            className="snap-start shrink-0 w-[210px] sm:w-[232px] bg-cream border border-rule p-3.5 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="h-[150px] flex items-center justify-center p-2 select-none" style={{ backgroundColor: item.tint }}>
              <Sketch name={item.sketch} className="w-[150px] h-[122px]" />
            </div>
            <figcaption className="pt-3">
              <div className="flex items-center justify-between">
                <p className="display text-[17px] font-medium leading-tight">{item.caption}</p>
                <span className="mono-label text-muted text-[9px]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="text-[11px] text-muted mt-1 leading-snug">{item.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
