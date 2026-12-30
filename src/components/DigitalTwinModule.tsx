import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ThreeDCard from "./ThreeDCard";
import { Sparkles, Send, Bot, User, Trash2, HelpCircle, Activity, Shield, Cpu } from "lucide-react";

interface Message {
  sender: "user" | "twin";
  text: string;
  timestamp: Date;
}

// Custom Markdown message content renderer to prevent displaying raw text with raw markdown elements (e.g. asterisks or unrendered URLs)
function MessageContent({ text }: { text: string }) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: number) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${key}`} className="list-disc pl-5 my-2 space-y-1 text-xs">
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    
    // Check if line is a bullet point from markdown (* or -)
    const bulletMatch = trimmed.match(/^[\*\-\+]\s+(.*)$/);
    // Check if line is a numbered list item
    const numMatch = trimmed.match(/^\d+\.\s+(.*)$/);

    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else if (numMatch) {
      flushList(index);
      elements.push(
        <div key={index} className="flex gap-1.5 my-1 text-xs items-start leading-relaxed">
          <span className="font-bold font-mono shrink-0 text-blue-600 dark:text-blue-400">
            {trimmed.slice(0, trimmed.indexOf('.') + 1)}
          </span>
          <span>{renderInlineMarkdown(trimmed.slice(trimmed.indexOf('.') + 1).trim())}</span>
        </div>
      );
    } else if (trimmed === "") {
      flushList(index);
    } else {
      flushList(index);
      elements.push(
        <p key={index} className="mb-2 last:mb-0 leading-relaxed">
          {renderInlineMarkdown(line)}
        </p>
      );
    }
  });

  // Flush any remaining list items
  flushList(lines.length);

  return <div className="space-y-1 font-sans text-xs">{elements}</div>;
}

// Parse bold text **, inline code, links and emails
function renderInlineMarkdown(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const boldRegex = /\*\*(.*?)\*\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(renderLinksAndEmoji(text.substring(lastIndex, match.index), key++));
    }
    parts.push(
      <strong key={key++} className="font-black text-zinc-950 dark:text-zinc-50 border-b border-dashed border-zinc-300 dark:border-zinc-700 pb-[1px]">
        {renderLinksAndEmoji(match[1], key++)}
      </strong>
    );
    lastIndex = boldRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(renderLinksAndEmoji(text.substring(lastIndex), key++));
  }

  return parts.length > 0 ? parts : text;
}

function renderLinksAndEmoji(text: string, baseKey: number): React.ReactNode {
  const urlEmailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)|(https?:\/\/[^\s\)]+)/g;
  let match;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let keyIdx = baseKey;

  while ((match = urlEmailRegex.exec(text)) !== null) {
    const fullMatch = match[0];
    const isEmail = fullMatch.includes("@");
    
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    if (isEmail) {
      parts.push(
        <a 
          key={`mail-${keyIdx++}`} 
          href={`mailto:${fullMatch}`}
          className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-0.5 break-all"
        >
          {fullMatch}
        </a>
      );
    } else {
      parts.push(
        <a 
          key={`link-${keyIdx++}`} 
          href={fullMatch}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-0.5 break-all"
        >
          {fullMatch}
        </a>
      );
    }
    lastIndex = urlEmailRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

const PREDEFINED_QUESTIONS = [
  "What are your AI agent projects?",
  "Tell me about your Power Platform & automation work.",
  "How did you win the Microsoft hackathon?",
  "What is your Python forecasting experience?",
  "What certifications and education do you have?"
];

export default function DigitalTwinModule() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "twin",
      text: "Hi! I am Yashwanth's Digital Twin. I represent his competencies, projects, and professional background. Choose one of the predefined questions below, or ask me anything directly!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to lowest point in terminal log
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      sender: "user",
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
          message: text,
          history: messages.map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Local API offline or error returned");
      }

      const data = await response.json();
      const responseText = data.text;

      const twinMsg: Message = {
        sender: "twin",
        text: responseText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, twinMsg]);
      setIsTyping(false);
    } catch (err) {
      console.warn("Falling back to local simulation due to endpoint issue:", err);
      
      // Fallback with a short simulated typing delay
      setTimeout(() => {
        const responseText = getDigitalTwinResponse(text);
        const twinMsg: Message = {
          sender: "twin",
          text: responseText,
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, twinMsg]);
        setIsTyping(false);
      }, 950);
    }
  };

  const getDigitalTwinResponse = (query: string): string => {
    const q = query.toLowerCase().trim();
    const words = q.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, " ").split(/\s+/).filter(Boolean);
    const hasWord = (w: string) => words.includes(w);
    const hasAnyWord = (arr: string[]) => arr.some(w => words.includes(w));

    const isAffirmation = hasAnyWord(["yes", "yeah", "sure", "yep", "ok", "please", "yup", "okay", "agree", "correct", "right", "fine", "cool", "absolutely", "indeed"]) ||
      q.includes("tell me more") || q.includes("go ahead") || q.includes("go on") || q.includes("elaborate") || q.includes("explain");

    if (isAffirmation && lastTopic) {
      if (lastTopic === "ai") return "More on the AI agent work: the Enterprise BI Agent uses a parent agent with 12 specialized Fabric data agents over governed semantic models so stakeholders can ask business questions in natural language. AskOps uses Copilot Studio with an approved knowledge base and service/booking paths to handle common employee requests.";
      if (lastTopic === "power") return "On Power Platform: I build practical low-code solutions using Copilot Studio, Power Automate, Power BI, SharePoint, Forms and Teams. Examples include event-request notifications, an Outlook digest, and 7+ reusable automations for extraction, reconciliation, reporting and communication.";
      if (lastTopic === "forecast") return "On the forecasting work: I prepared historical utility and building data (15 buildings), engineered time/seasonal features, and built XGBoost and LightGBM models. Actuals and forecasts are kept separate so predictions can be compared with observed consumption — supporting planning rather than claiming savings.";
      if (lastTopic === "experience") return "More on my role at CBRE (Microsoft account): I lead end-to-end BI delivery — KPI definitions, Power Query transformations, DAX logic, reconciliation and refresh governance. I also prepared technical handovers for 11 dashboards so new owners could understand source traceability and refresh steps.";
      if (lastTopic === "education") return "Education details: B.Tech in Computer Science (Robotics specialization) from VIT Vellore (2020–2024), GPA 8.6/10. I was one of 50 Vahani national merit scholarship recipients nationwide and presented research on digital transformation for business sustainability in 2023.";
    }

    if (q.includes("contact") || q.includes("email") || q.includes("mail") || q.includes("reach") || q.includes("hire") || q.includes("linkedin") || hasWord("phone") || q.includes("resume") || q.includes("cv")) {
      setLastTopic(null);
      return "You can reach Yashwanth at **yashwanthtadikonda@gmail.com** or on LinkedIn: https://linkedin.com/in/yashwanthtadikonda. For a current résumé, ask him directly via email or the contact form on this site.";
    }

    if (q.includes("certif") || q.includes("dp-600") || q.includes("dp600") || q.includes("fabric analytics") || q.includes("credential")) {
      setLastTopic("education");
      return "Yashwanth is a **Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)** (valid Oct 2026–Oct 2027). Credential: https://learn.microsoft.com/en-gb/users/yashwanthtadikonda/credentials/89980377FAF68D21. He also completed Pandas and Salesforce training (PwC).";
    }

    if (q.includes("hackathon") || q.includes("sustainai") || q.includes("food waste") || q.includes("cafeteria") || q.includes("planet")) {
      setLastTopic("ai");
      return "**SustainAI Copilot** won **Second Prize** at Microsoft’s *Build for the Planet* hackathon.\n\n* Combined occupancy signals, historical orders and leftover measurements with contextual demand factors.\n* Designed a predictive agent to estimate demand and recommend preparation quantities.\n* Prototype concept — measured food-waste savings are not claimed.";
    }

    if (q.includes("askops") || q.includes("employee assistant") || q.includes("self-service") || q.includes("self service") || q.includes("booking")) {
      setLastTopic("ai");
      return "**AskOps** is Yashwanth’s Copilot Studio employee assistant:\n\n* Combines an approved FAQ knowledge base with conversational service and booking paths.\n* Designed to simplify common employee enquiries and access to services.\n* Built with Copilot Studio, Microsoft 365, Power Automate and curated knowledge sources.";
    }

    if (q.includes("fabric") || q.includes("bi agent") || q.includes("data agent") || q.includes("semantic model") || q.includes("natural language")) {
      setLastTopic("ai");
      return "Yashwanth built an **Enterprise BI Agent** on Microsoft Fabric:\n\n* A parent agent orchestrates **12 specialized Fabric data agents** across reporting domains.\n* Business questions are grounded in governed semantic models and consistent KPI definitions.\n* Conversational narratives make operational metrics easier to interpret than navigating dashboards alone.";
    }

    if (q.includes("forecast") || q.includes("energy") || q.includes("xgboost") || q.includes("lightgbm") || (q.includes("python") && (q.includes("building") || q.includes("demand") || q.includes("predict")))) {
      setLastTopic("forecast");
      return "Yashwanth built a **Python energy demand forecasting** workflow across **15 buildings**:\n\n* Prepared historical utility/building data with consistent monthly periods and identifiers.\n* Modeled with XGBoost and LightGBM using seasonal and building-level features.\n* Kept actuals and forecasts separate to support review and planning.";
    }

    if (q.includes("power platform") || q.includes("power automate") || q.includes("automation") || q.includes("workflow") || q.includes("forms") || q.includes("outlook") || q.includes("copilot studio") || q.includes("low-code") || q.includes("low code")) {
      setLastTopic("power");
      return "Yashwanth delivers practical low-code solutions using **Copilot Studio, Power Automate, Power BI, SharePoint, Forms, Outlook and Teams**:\n\n* Event-request notifications (Forms + Teams) with delivery checks.\n* A scheduled Outlook digest that summarizes relevant messages into structured updates.\n* **7+ reusable automations** for extraction, reconciliation, reporting and communication.";
    }

    if (q.includes("dashboard") || q.includes("power bi") || q.includes("handover") || q.includes("dax") || q.includes("report") || q.includes("governance") || q.includes("kpi")) {
      setLastTopic("experience");
      return "Enterprise BI delivery highlights:\n\n* End-to-end reporting: KPI definitions, Power Query transformations, DAX logic, reconciliation and refresh governance.\n* Centralized reporting hub spanning operational service areas with consistent source traceability.\n* **11 dashboard handovers** with documented measures, transformations and refresh steps.";
    }

    if (q.includes("train") || q.includes("enablement") || q.includes("adoption") || q.includes("curriculum") || q.includes("literacy") || q.includes("workshop")) {
      setLastTopic("experience");
      return "AI adoption & enablement:\n\n* Designed a **24-session AI literacy curriculum** covering prompting, responsible AI and Microsoft AI tools.\n* Delivered practical training on Microsoft 365 Copilot and workflow automation.\n* Trained approximately **350 colleagues** with reusable learning resources.";
    }

    if (q.includes("experience") || q.includes("career") || q.includes("cbre") || q.includes("microsoft") || q.includes("role") || q.includes("job") || q.includes("telasar") || q.includes("intern")) {
      setLastTopic("experience");
      return "Professional experience:\n\n* **DI & BI Assistant Manager, CBRE (Microsoft account)** (Nov 2024–Present): enterprise BI delivery, AI agents (Fabric/Copilot Studio), automation, governance and stakeholder enablement.\n* **Data Analyst & Visualization Specialist (Intern), Telasar Solutions** (Aug–Nov 2021): Power BI reporting, data validation, and reporting workflow redesign (20% improved approvals, 20% fewer discrepancies, 75% lower processing time reported).";
    }

    if (hasWord("vit") || q.includes("vellore") || q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree") || q.includes("btech") || q.includes("b.tech") || q.includes("gpa") || q.includes("vahani") || q.includes("scholarship")) {
      setLastTopic("education");
      return "Education & credentials:\n\n* **B.Tech, Computer Science (Robotics)** — Vellore Institute of Technology (2020–2024), GPA **8.6/10**.\n* **Vahani national merit scholarship** recipient (one of 50 nationwide).\n* **Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)** (Oct 2026–Oct 2027).\n* Presented research on digital transformation for business sustainability (2023).";
    }

    if (q.includes("project") || q.includes("portfolio") || q.includes("github") || q.includes("keymaster") || q.includes("sand") || q.includes("ludo") || q.includes("robot") || q.includes("canteen") || q.includes("rider") || q.includes("mri") || q.includes("brain")) {
      setLastTopic("ai");
      return "Featured work includes:\n\n1. **Enterprise BI Agent** — 12 Fabric data agents for natural-language access to governed reporting.\n2. **AskOps** — Copilot Studio employee assistant for FAQs and service requests.\n3. **SustainAI Copilot** — hackathon 2nd prize; predictive demand agent (prototype).\n4. **Energy Demand Forecasting** — Python/XGBoost/LightGBM across 15 buildings.\n5. **Enterprise Reporting & Handover** — 11 dashboards, KPI/governance.\n6. **AI & Workflow Automation** — 7+ reusable Power Platform automations.\n7. **AI Adoption & Enablement** — 24-session curriculum, ~350 colleagues trained.\n\nPersonal/academic projects: KeyMaster, Responsible AI Academy, Sand & Signal, Ludo, canteen automation, Smart Rider, night patrolling robot, MRI CNN classifier.";
    }

    if (hasAnyWord(["hello", "hi", "hey", "greetings"]) || q.includes("who are you") || q.includes("about") || q.includes("introduce")) {
      setLastTopic(null);
      return "Hello! I’m Yashwanth’s portfolio guide (old design, updated content). I can answer questions about his **AI agents**, **Power Platform/automation**, **Power BI/Fabric**, **Python forecasting**, **experience at CBRE (Microsoft account)**, **certifications**, and **education**. Ask me anything or pick a prompt below.";
    }

    setLastTopic(null);
    return "I’m Yashwanth’s Digital Twin focused on his professional portfolio. I can’t answer general questions outside that scope, but I can tell you about his Enterprise BI Agent, AskOps, Power Platform automations, Python forecasting, DP-600 certification, or his role at CBRE.";
  };

  const clearChat = () => {
    setLastTopic(null);
    setMessages([
      {
        sender: "twin",
        text: "Terminal log cleared. What would you like to ask Yashwanth's simulated digital twin next?",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Intro block */}
      <div 
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-none bg-brand-card transition-colors duration-300"
        style={{ border: "1px solid var(--brand-border-dark)", boxShadow: "3px 3px 0px var(--brand-border-dark)" }}
      >
        <div className="space-y-1">
          <h3 className="font-display font-black text-lg text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
            <motion.span
              className="inline-flex"
              animate={{ y: [0, -3, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </motion.span>
            Yashwanth's Digital Twin
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-300 max-w-2xl leading-relaxed font-light">
            This module represents a digital twin initialized with Yashwanth's exact vocational biography, technical skills, and research dossiers. Select a predefined query below, or write your custom prompt.
          </p>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 hover:border-red-500 hover:text-red-500 transition-all font-bold shadow-[2px_2px_0px_var(--brand-border-dark)] cursor-pointer focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Log
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Logs Window Panel - Full Width */}
        <div className="lg:col-span-12 flex flex-col h-[520px]">
          <ThreeDCard
            glowColor="rgba(37, 99, 235, 0.08)"
            className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 h-full flex flex-col justify-between"
            disable3D={true}
          >
            <div className="flex flex-col h-full justify-between gap-3">
              {/* Messages viewport */}
              <div className="flex-grow overflow-y-auto pr-2 space-y-4 max-h-[330px] scrollbar-thin scrollbar-thumb-zinc-300">
                <AnimatePresence initial={false}>
                  {messages.map((msg, index) => {
                    const isTwin = msg.sender === "twin";
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex gap-3 max-w-[88%] ${isTwin ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                      >
                        {/* Profile Avatar */}
                        <div className={`w-8 h-8 rounded-none border border-zinc-900 flex items-center justify-center shrink-0 font-bold text-xs shadow-[2px_2px_0px_var(--brand-border-dark)] ${isTwin ? "bg-blue-600 text-white" : "bg-zinc-900 text-white"}`}>
                          {isTwin ? (
                            <motion.span
                              className="inline-flex"
                              animate={{ scale: [1, 1.15, 1] }}
                              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                            >
                              <Bot className="w-4 h-4" />
                            </motion.span>
                          ) : (
                            <User className="w-4 h-4" />
                          )}
                        </div>

                        {/* Content text block */}
                        <div className="space-y-1">
                          <div 
                            className={`p-3 border text-xs font-sans leading-relaxed ${
                              isTwin 
                                ? "bg-zinc-50 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200" 
                                : "bg-blue-50 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500 text-zinc-900 dark:text-zinc-100"
                            }`}
                            style={{ boxShadow: isTwin ? "2px 2px 0px var(--brand-border-dark)" : "2px 2px 0px var(--brand-primary)" }}
                          >
                            <MessageContent text={msg.text} />
                          </div>
                          <span className="text-[9px] font-mono text-zinc-400 font-bold block">
                            {isTwin ? "YASHWANTH_AI" : "GUEST_USER"} // {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {isTyping && (
                  <div className="flex gap-3 mr-auto items-center">
                    <div className="w-8 h-8 rounded-none border border-zinc-900 flex items-center justify-center shrink-0 font-bold bg-blue-600 text-white shadow-[2px_2px_0px_var(--brand-border-dark)]">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs font-mono text-zinc-500 font-bold shadow-[2px_2px_0px_var(--brand-border-dark)] animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                      <span>Synthesizing...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat-Integrated Predefined Suggestions (Compact Chips) */}
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/60 shrink-0">
                <span className="text-[9px] font-mono text-zinc-400 dark:text-zinc-500 block mb-1.5 font-bold flex items-center gap-1 leading-none uppercase tracking-wider">
                  <HelpCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  Suggested Questions:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto pr-1">
                  {PREDEFINED_QUESTIONS.map((q, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="px-2.5 py-1.5 text-[10px] font-sans font-bold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all cursor-pointer rounded-none hover:shadow-[1px_1px_0px_#2563EB] focus-visible:outline-none focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-zinc-900"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input field block */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputValue);
                }}
                className="flex gap-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800 shrink-0"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a custom question..."
                  className="flex-grow h-11 px-4 text-xs md:text-sm font-mono bg-white dark:bg-zinc-800 border-2 border-zinc-900 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 transition-all rounded-none"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="h-11 px-5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-xs font-mono border-2 border-zinc-900 dark:border-zinc-700 hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all shadow-[2px_2px_0px_var(--brand-border-dark)] active:translate-y-0 active:shadow-[1px_1px_0px_var(--brand-border-dark)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer rounded-none focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </ThreeDCard>
        </div>
      </div>
    </div>
  );
}
