import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { getBotReply, INITIAL_SUGGESTIONS, BotMessage } from "../bot";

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

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([makeMessage("bot", GREETING)]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS.slice(0, 4));
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const lastTopic = useRef<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
      inputRef.current?.focus();
    }
  }, [messages, typing, open, reduced]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const toggle = () => {
    setOpen((v) => !v);
    if (open) launcherRef.current?.focus();
  };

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
    }, reduced ? 0 : 380);
  };

  const reset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    lastTopic.current = null;
    setMessages([makeMessage("bot", GREETING)]);
    setSuggestions(INITIAL_SUGGESTIONS.slice(0, 4));
    setInput("");
    setTyping(false);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      {open && (
        <div
          id="portfolio-chat-panel"
          role="dialog"
          aria-label="Portfolio chat"
          className="ink-card flex flex-col w-[min(390px,calc(100vw-2.5rem))] h-[min(540px,calc(100vh-6.5rem))] overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-cream/15">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 border border-cream/40 flex items-center justify-center display italic text-accent text-lg">Y</span>
              <div>
                <p className="text-[13px] font-semibold leading-tight">Ask Yashwanth&apos;s bot</p>
                <p className="mono-label text-cream/55 text-[8px] mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-olive mr-1.5 soft-blink" />
                  OFFLINE · PORTFOLIO-ONLY
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={reset}
                aria-label="Reset conversation"
                className="mono-label text-[8px] text-cream/65 hover:text-accent transition-colors border border-cream/25 px-2 py-1"
              >
                RESET
              </button>
              <button
                type="button"
                onClick={toggle}
                aria-label="Close chat"
                className="w-7 h-7 border border-cream/25 text-cream/80 hover:bg-accent hover:border-accent transition-colors flex items-center justify-center text-base leading-none"
              >
                ×
              </button>
            </div>
          </div>

          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            aria-label="Chat messages"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
          >
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-[12.5px] leading-[1.65] font-light ${
                    m.sender === "user"
                      ? "bg-accent text-cream"
                      : "bg-cream text-ink border border-rule"
                  }`}
                >
                  <p className={`mono-label text-[7px] mb-1 ${m.sender === "user" ? "text-cream/70" : "text-accent"}`}>
                    {m.sender === "user" ? "YOU" : "BOT"}
                  </p>
                  {renderText(m.text)}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start" aria-label="Bot is typing">
                <div className="bg-cream text-ink border border-rule px-3.5 py-3 flex items-center gap-1.5">
                  <span className="mono-label text-[7px] text-accent mr-1.5">BOT</span>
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
            <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="text-[10.5px] border border-cream/30 text-cream/85 px-2.5 py-1.5 hover:bg-accent hover:border-accent transition-colors"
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
            className="px-4 py-3 border-t border-cream/15 flex items-center gap-2"
          >
            <label htmlFor="widget-chat-input" className="sr-only">Ask the portfolio bot a question</label>
            <input
              ref={inputRef}
              id="widget-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the work..."
              autoComplete="off"
              className="flex-1 min-w-0 bg-cream text-ink text-[12.5px] px-3 py-2.5 placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="px-3.5 py-2.5 bg-accent text-cream mono-label text-[9px] hover:bg-cream hover:text-ink transition-colors disabled:opacity-40"
            >
              SEND
            </button>
          </form>
          <p className="px-4 pb-3 mono-label text-cream/40 text-[7px]">
            GROUNDED IN THIS PORTFOLIO · NOT A LIVE CHAT
          </p>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        aria-label={open ? "Close portfolio chat" : "Open portfolio chat"}
        className="group relative flex items-center gap-2.5 bg-ink text-cream border border-ink px-4 py-3 shadow-[4px_4px_0px_#C84B2E] hover:bg-accent hover:border-accent transition-colors"
      >
        <span className="relative flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
              </>
            )}
          </svg>
          {!open && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent group-hover:bg-cream soft-blink" />}
        </span>
        <span className="mono-label text-[9px]">{open ? "CLOSE" : "ASK A QUESTION"}</span>
      </button>
    </div>
  );
}
