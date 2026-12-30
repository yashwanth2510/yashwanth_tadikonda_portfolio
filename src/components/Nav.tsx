import React, { useEffect, useState } from "react";
import { NAV_LINKS } from "../content";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          }).format(new Date()) + " IST"
        );
      } catch {
        setIstTime("India");
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.3] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper/92 backdrop-blur-md border-b border-rule" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 h-[68px] flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 shrink-0 group" aria-label="Yashwanth Tadikonda, back to top">
          <span className="w-9 h-9 border border-ink bg-cream flex items-center justify-center display text-base font-semibold group-hover:bg-accent group-hover:text-cream group-hover:border-accent transition-colors">
            YT
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold tracking-tight">Yashwanth Tadikonda</span>
            <span className="block mono-label text-muted text-[9px] mt-0.5">AI &amp; Digital Transformation</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={`px-3.5 py-2 text-[12px] font-medium tracking-wide transition-colors border-b ${
                active === link.id
                  ? "text-accent border-accent"
                  : "text-ink/75 border-transparent hover:text-ink hover:border-ink/40"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden xl:block mono-label text-muted text-[10px]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-olive mr-2 soft-blink" />
            {istTime || "India"}
          </span>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[12px] font-semibold bg-ink text-cream border border-ink hover:bg-accent hover:border-accent transition-colors"
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden w-9 h-9 border border-ink/40 flex items-center justify-center text-ink hover:border-ink"
          >
            <span className="text-lg leading-none" aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="lg:hidden bg-cream border-b border-rule px-5 py-4">
          <div className="grid grid-cols-2 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 px-2 text-sm border-b border-rule/70 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex px-4 py-2 text-xs font-semibold bg-ink text-cream"
          >
            Let&apos;s talk ↗
          </a>
        </nav>
      )}
    </header>
  );
}
