import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { getBotReply, INITIAL_SUGGESTIONS, BotMessage } from "../bot";
import Reveal from "./Reveal";

let messageId = 1;
const makeMessage = (sender: BotMessage["sender"], text: string): BotMessage => ({
  id: messageId++,
  sender,
  text
});

const GREETING = "Hi! I'm Yashwanth's portfolio bot. Ask me about his AI agents, analytics, automations, forecasting, certifications, or side projects. I answer from this portfolio only — no live connection to Yashwanth and no external AI API.";

function renderText(text: string) {
  return text.split("\n\n").map((para, i) => (
    <p key={i} className={i > 0 ? "mt-3" : ""}>{para}</p>
  ));
}

export default function PortfolioBot() {
  const [messages, setMessages] = useState<BotMessage[]>([makeMessage("bot", GREETING)]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS.slice(0, 4));
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const lastTopic = useRef<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  }, [messages, typing, reduced]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((prev) => [...prev, makeMessage("user", text)]);
    setInput("");
    setTyping(true);
    setSuggestions([]);

    const reply = getBotReply(text, lastTopic.current);
    lastTopic.current = reply.topic;

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, makeMessage("bot", reply.text)]);
      setSuggestions(reply.suggestions);
      setTyping(false);
    }, reduced ? 0 : 420);
  };

  const reset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    lastTopic.current = null;
    setMessages([makeMessage("bot", GREETING)]);
    setSuggestions(INITIAL_SUGGESTIONS.slice(0, 4));
    setInput("");
    setTyping(false);
  };

  return (
    <section id="ask" className="py-24 sm:py-32 lg:py-40 bg-tint/45 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <p className="mono-label text-accent mb-4">07 / THE BOT</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-medium">
              Ask the bot <span className="italic text-accent">anything</span><br />about the work.
            </h2>
          </div>
          <p className="lg:col-span-4 text-sm leading-relaxed text-muted font-light lg:pb-2">
            Type a question, follow up with &ldquo;tell me more&rdquo;, or tap a suggested prompt.
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-4 space-y-5">
              <div className="paper-card p-6">
                <div className="flex items-center gap-2 mono-label text-accent text-[9px]">
                  <span className="w-2 h-2 rounded-full bg-olive soft-blink" />
                  RUNS IN YOUR BROWSER
                </div>
                <h3 className="display text-2xl font-medium mt-4 leading-snug">
                  Grounded in the portfolio<span className="text-accent">.</span>
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted mt-3 font-light">
                  This is a conversational bot built on Yashwanth&apos;s own portfolio notes — not a live chat with him,
                  and not connected to an external AI service. That means instant answers, no tracking, and no made-up claims.
                </p>
                <p className="mono-label text-muted text-[9px] mt-5 pt-4 border-t border-rule">
                  TRY: &ldquo;TELL ME MORE&rdquo; AFTER AN ANSWER
                </p>
              </div>

              <div className="border border-rule p-5 bg-cream/60">
                <p className="mono-label text-muted text-[9px] mb-3">QUICK STARTERS</p>
                <div className="flex flex-wrap gap-2">
                  {INITIAL_SUGGESTIONS.slice(0, 5).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      disabled={typing}
                      className="text-left text-[12px] border border-rule bg-paper px-3 py-2 hover:border-ink hover:bg-cream transition-colors disabled:opacity-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <div className="ink-card flex flex-col h-[580px] sm:h-[620px] overflow-hidden">
                <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-cream/15 bg-ink">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 border border-cream/40 flex items-center justify-center display italic text-accent text-lg">Y</span>
                    <div>
                      <p className="text-[13px] font-semibold leading-tight">Portfolio Bot</p>
                      <p className="mono-label text-cream/55 text-[8px] mt-0.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-olive mr-1.5 soft-blink" />
                        OFFLINE · PORTFOLIO-ONLY
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="mono-label text-[9px] text-cream/65 hover:text-accent transition-colors border border-cream/25 px-2.5 py-1.5"
                  >
                    RESET
                  </button>
                </div>

                <div
                  role="log"
                  aria-live="polite"
                  aria-relevant="additions text"
                  aria-label="Conversation with the portfolio bot"
                  className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5"
                >
                  {messages.map((m) => (
                    <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[88%] sm:max-w-[78%] px-4 py-3 text-[13.5px] leading-[1.7] font-light ${
                          m.sender === "user"
                            ? "bg-accent text-cream"
                            : "bg-cream text-ink border border-rule"
                        }`}
                      >
                        <p className={`mono-label text-[8px] mb-1.5 ${m.sender === "user" ? "text-cream/70" : "text-accent"}`}>
                          {m.sender === "user" ? "YOU" : "BOT"}
                        </p>
                        {renderText(m.text)}
                      </div>
                    </div>
                  ))}

                  {typing && (
                    <div className="flex justify-start" aria-label="Bot is typing">
                      <div className="bg-cream text-ink border border-rule px-4 py-3.5 flex items-center gap-1.5">
                        <span className="mono-label text-[8px] text-accent mr-2">BOT</span>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-ink/60"
                            style={{ animation: reduced ? undefined : `soft-blink 1.1s ease-in-out ${i * 0.18}s infinite` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                {suggestions.length > 0 && !typing && (
                  <div className="px-5 sm:px-7 pb-3 flex flex-wrap gap-2">
                    {suggestions.slice(0, 3).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="text-[11px] border border-cream/30 text-cream/85 px-3 py-1.5 hover:bg-accent hover:border-accent transition-colors"
                      >
                        {s} ↗
                      </button>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="px-5 sm:px-7 py-4 border-t border-cream/15 flex items-center gap-3"
                >
                  <label htmlFor="bot-input" className="sr-only">Ask the portfolio bot a question</label>
                  <input
                    id="bot-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about agents, DP-600, automation..."
                    autoComplete="off"
                    className="flex-1 bg-cream text-ink text-[13.5px] px-4 py-3 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || typing}
                    className="px-4 sm:px-5 py-3 bg-accent text-cream mono-label text-[10px] hover:bg-cream hover:text-ink transition-colors disabled:opacity-40"
                  >
                    SEND ↗
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
