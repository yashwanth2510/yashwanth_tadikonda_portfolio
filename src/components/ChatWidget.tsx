import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { getBotReply, INITIAL_SUGGESTIONS, BotMessage } from "../bot";

let messageId = 1;
const makeMessage = (sender: BotMessage["sender"], text: string): BotMessage => ({
  id: messageId++,
  sender,
  text
});

const GREETING = "Hi! I'm Yashwanth's AI portfolio assistant. Ask me about his AI agents, analytics, automations, forecasting, certifications, or side projects. I answer from this portfolio only — no live connection to Yashwanth and no external AI API.";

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
          aria-label="Portfolio AI assistant"
          className="ai-panel flex flex-col overflow-hidden rounded-2xl w-[min(390px,calc(100vw-2.5rem))] h-[min(540px,calc(100vh-6.5rem))]"
        >
          <div className="ai-panel-top" />
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-indigo-300/15">
            <div className="flex items-center gap-3">
              <span className="ai-orb w-9 h-9 rounded-full flex items-center justify-center shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="currentColor">
                  <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" />
                </svg>
              </span>
              <div>
                <p className="text-[13px] font-semibold leading-tight text-white">Yashwanth AI</p>
                <p className="mono-label text-[8px] mt-0.5 text-indigo-200/65">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-1.5 soft-blink" />
                  PORTFOLIO ASSISTANT · ONLINE
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={reset}
                aria-label="Reset conversation"
                className="mono-label text-[8px] text-indigo-200/70 hover:text-cyan-300 transition-colors border border-indigo-300/25 rounded-full px-2.5 py-1"
              >
                RESET
              </button>
              <button
                type="button"
                onClick={toggle}
                aria-label="Close chat"
                className="w-7 h-7 border border-indigo-300/25 rounded-full text-indigo-100/80 hover:bg-violet-600 hover:border-violet-400 transition-colors flex items-center justify-center text-base leading-none"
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
                  className={`max-w-[88%] px-3.5 py-2.5 text-[12.5px] leading-[1.65] font-light rounded-2xl ${
                    m.sender === "user"
                      ? "ai-user-bubble rounded-br-sm"
                      : "ai-bot-bubble rounded-bl-sm"
                  }`}
                >
                  <p className={`mono-label text-[7px] mb-1 ${m.sender === "user" ? "text-indigo-100/70" : "text-cyan-300"}`}>
                    {m.sender === "user" ? "YOU" : "✦ AI"}
                  </p>
                  {renderText(m.text)}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start" aria-label="Assistant is typing">
                <div className="ai-bot-bubble px-3.5 py-3 flex items-center gap-1.5 rounded-2xl rounded-bl-sm">
                  <span className="mono-label text-[7px] text-cyan-300 mr-1.5">✦ AI</span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="ai-dot w-1.5 h-1.5 rounded-full bg-cyan-300"
                      style={{ animationDelay: `${i * 0.16}s` }}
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
                  className="ai-chip rounded-full text-[10.5px] px-3 py-1.5 transition-colors"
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
            className="px-4 py-3 border-t border-indigo-300/15 flex items-center gap-2"
          >
            <label htmlFor="widget-chat-input" className="sr-only">Ask the portfolio AI assistant a question</label>
            <input
              ref={inputRef}
              id="widget-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the work..."
              autoComplete="off"
              className="ai-input flex-1 min-w-0 rounded-full text-[12.5px] px-4 py-2.5"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="ai-send w-9 h-9 shrink-0 flex items-center justify-center text-sm transition-opacity"
            >
              ↑
            </button>
          </form>
          <p className="px-4 pb-3 mono-label text-[7px] text-indigo-200/40">
            GROUNDED IN THIS PORTFOLIO · RUNS IN BROWSER
          </p>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="ai-launcher flex items-center gap-2.5 px-4 py-3 transition-all"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          {open ? (
            <path d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 0 0-1.4 1.4L10.6 12l-4.9 4.9a1 1 0 1 0 1.4 1.4L12 13.4l4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4Z" />
          ) : (
            <path d="M12 2l1.8 5.8L19.5 9.5l-5.7 1.8L12 17l-1.8-5.7-5.7-1.8 5.7-1.7L12 2ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
          )}
        </svg>
        <span className="mono-label text-[9px]">{open ? "CLOSE" : "ASK AI"}</span>
      </button>
    </div>
  );
}
