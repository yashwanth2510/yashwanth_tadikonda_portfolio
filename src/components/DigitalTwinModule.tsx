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
  "What is your core expertise in Business Intelligence?",
  "Tell me about your IEEE featured research paper.",
  "What technical projects have you built?",
  "What is your key Vahani Scholarship achievement?",
  "How did you improve dashboard adoption at Microsoft/CBRE?"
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

    // Clean query of punctuation to check for discrete words safely
    const words = q.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, " ").split(/\s+/).filter(Boolean);
    const hasWord = (w: string) => words.includes(w);
    const hasAnyWord = (arr: string[]) => arr.some(w => words.includes(w));

    // CHECK FOR NATURAL CONVERSATIONAL CONTINUATIONS & AFFIRMATIONS FIRST
    const isAffirmation = hasAnyWord(["yes", "yeah", "sure", "yep", "ok", "please", "yup", "okey", "okay", "agree", "correct", "right", "fine", "cool", "absolutely", "indeed"]) || 
                           q === "yes" || q === "yeah" || q === "sure" || q === "yep" || q === "ok" || 
                           q.includes("tell me more") || q.includes("go ahead") || q.includes("go on") || 
                           q.includes("elaborate") || q.includes("explain");

    if (isAffirmation && lastTopic) {
      if (lastTopic === "bi" || lastTopic === "experience") {
        return "To share more details about my BI role at CBRE: I specialize in designing Star Schema database models, optimizing complex DAX formulas, and configuring scheduled automated gateway refreshes to maintain real-time finance and operational pipeline health. I have standardized reporting logic across the account. What other topic can I detail next?";
      }
      if (lastTopic === "robot" || lastTopic === "projects") {
        return "To elaborate on my robotics work at VIT: The night patrolling vehicle runs on Raspberry Pi 3B+ using OpenCV for edge camera threat recognition and ultrasonic sensors for obstacle avoidance. The Smart Rider device integrates GPS SIM808 and an ADXL345 accelerometer for collision detection. The cafeteria checkout system optimizes storage using SQLite and custom Tkinter/Python forms. Would you like to know about my IEEE paper?";
      }
      if (lastTopic === "ieee") {
        return "On my IEEE research paper regarding Business Sustainability: I researched how IoT sensors and integrated Power BI dashboards track utility usage to shrink overheads. I also highlighted change management strategies, like user-centered tutorials, to beat user resistance and fast-track adoption. Let's discuss my meritorious Vahani Scholarship next!";
      }
      if (lastTopic === "scholarship") {
        return "More on my Vahani Scholarship: I was selected as one of only 50 scholars nationwide across India from a massive pool of applicants. It recognized my academic tenacity, leadership potential, and desire to drive social change. It has provided me with invaluable mentorship throughout my journey. Would you like to hear about my BI career?";
      }
      if (lastTopic === "mri") {
        return "Detailing the MRI CNN Neurological Project: I engineered the network with custom Conv2D, MaxPool, BatchNormalization, and Dropout layers in TensorFlow. It classifies multiple neurological pathologies and approximates biological age directly from MRI scan slices with over 90% accuracy. Let me know if you would like to know about my other engineering projects!";
      }
      if (lastTopic === "skills") {
        return "Elaborating on my technical skill matrix: I am highly proficient in Python (for data manipulation and scripting), advanced SQL dialects (for relational architecture, optimization, and querying), and industry-standard BI stacks (Power BI and Tableau). I also have certified experience in integrating physical microprocessor units. Which project of mine should we explore?";
      }
    }

    // 1. Contact mapping priority check
    if (q.includes("contact") || q.includes("touch") || q.includes("email") || q.includes("mail") || q.includes("reach") || q.includes("hire") || q.includes("linkedin") || q.includes("phone") || q.includes("social") || q.includes("resume") || q.includes("cv") || q.includes("address") || q.includes("location") || q.includes("locate") || q.includes("where")) {
      setLastTopic(null);
      return "You can reach out to me directly! ✉️ Email me at **yashwanthtadikonda@gmail.com**, or connect with me on LinkedIn at https://linkedin.com/in/yashwanthtadikonda.\n\nIf you would like a copy of my physical resume, feel free to drop me an email or a message directly via the secure floating contact form on the bottom right! I am always responsive and enthusiastic to discuss Business Intelligence, data warehousing integrations, and automated digital solutions.";
    }

    // 2. BI, CBRE, Microsoft Account check / Experience & Careers / Internships
    if (q.includes("bi") || q.includes("business intelligence") || q.includes("dashboard") || q.includes("analytics") || q.includes("adoption") || q.includes("cbre") || q.includes("microsoft") || q.includes("manager") || q.includes("reporting") || q.includes("hub") || q.includes("ifm") || q.includes("experience") || q.includes("work") || q.includes("job") || q.includes("career") || q.includes("history") || q.includes("employment") || q.includes("role") || q.includes("position") || q.includes("telasar") || q.includes("intern") || q.includes("solutions") || q.includes("real estate") || q.includes("realestate")) {
      setLastTopic("experience");
      return "My professional experience details standard-setting corporate BI delivery and data optimization:\n\n" +
             "• **Assistant Manager (Digital Technology & Business Intelligence) at CBRE [Microsoft Account]**:\n" +
             "  - I own end-to-end reporting and analytics delivery across key Integrated Facilities Management (IFM) domains including finance, operations, capital projects, facilities management, and leadership reviews.\n" +
             "  - To resolve the challenges of fragmented reporting layers and low data maturity, I engineered a consolidated **Dashboard Hub**, streamlining business insights and standardizing visualization logic across the account.\n\n" +
             "• **Data Analyst & Visualization Intern at Telasar Solutions**:\n" +
             "  - Managed real-estate pipeline optimization dashboards.\n" +
             "  - Slashed query response times and dashboard rendering speeds by **75%** through SQL optimizations, indexing, and partitioning schema updates.";
    }

    // 2.5 Hackathon & SustainAI Copilot check
    if (q.includes("hackathon") || q.includes("copilot") || q.includes("sustain") || q.includes("planet")) {
      setLastTopic("projects");
      return "I am proud to share that I won **Second Prize** in the **Build for the Planet Hackathon** (conducted by Microsoft):\n\n" +
             "• **SustainAI Copilot (Microsoft Hackathon Winner)**:\n" +
             "  - I designed a predictive demand agent combining campus occupancy analytics and cafeteria telemetry to reduce food waste.\n" +
             "  - It blends real-time headcount with historical order patterns (time, day, weather) to forecast cafeteria demand.\n" +
             "  - It provides live preparation recommendations, optimizing inventory management and reducing overproduction in real time.";
    }

    // 2.75 Conversational dashboard chatbots & AI-driven narratives
    if (q.includes("chatbot") || q.includes("conversational") || q.includes("ai chat") || q.includes("ask the data") || q.includes("narrative") || q.includes("natural language") || q.includes("chat with dashboard") || q.includes("ask the dashboard")) {
      setLastTopic("projects");
      return "At **CBRE (Microsoft Account)** I implemented **AI-driven narrative summaries and conversational chatbot insights** right inside BI dashboards:\n\n" +
             "• **Conversational Dashboard Chatbots**: users can type natural-language questions about the data and get contextual answers and generated insights — no need to read raw charts.\n" +
             "• **AI-Driven Narrative Summaries**: complex operational KPIs are translated into plain, easy-to-read text to speed up business interpretation and decision-making.\n\n" +
             "This complements the predictive-demand AI agent I designed behind **SustainAI Copilot** (Microsoft Build-for-the-Planet Hackathon).";
    }

    // 3. Robotics projects / General Projects & Completed Hardware
    if (q.includes("project") || q.includes("projects") || q.includes("robot") || q.includes("arduino") || q.includes("raspb") || q.includes("patrol") || q.includes("safety") || q.includes("canteen") || q.includes("checkout") || q.includes("rider") || q.includes("gps") || q.includes("sensor") || q.includes("iot") || q.includes("hardware") || q.includes("device") || q.includes("completed") || q.includes("build") || q.includes("made") || q.includes("github") || q.includes("web") || q.includes("react") || q.includes("app")) {
      setLastTopic("projects");
      return "I have engineered several advanced hardware, software, and web projects:\n\n" +
             "1. **SustainAI Copilot (Microsoft Hackathon Winner)**: Designed and pitched an intelligent predictive agent integrating active campus check-in occupancy analytics with historical cafeteria dining and overproduction telemetry to optimize cafeteria volume in real time and combat food waste.\n" +
             "2. **AI-Driven Narratives & Conversational Dashboard Chatbots (CBRE)**: Implemented AI-driven narrative summaries and conversational chatbot insights embedded within BI dashboards, letting users ask natural-language questions about the data and get contextual answers.\n" +
             "3. **Raspberry Pi Night Patrolling Surveillance Vehicle**: An autonomous patrolling unit using OpenCV edge cameras for real-time video streaming and **90%+ diagnostic threat detection**, which successfully lowered onsite manual security requirements by **80%**.\n" +
             "4. **Smart Rider Safety Device**: An IoT helmet/vehicle device leveraging high-sensitivity accelerometers (ADXL345) and GPS tracking (SIM808) to detect collisions and instantly transmit coordinates via emergency SMS alerts with **90%+ diagnostic safety accuracy**.\n" +
             "5. **Smart Canteen Checkout System**: Designed a fully automated checkout and receipt generator in Python using SQLite relational schemas that optimized ordering workflows and cafeteria inventory speed by **40%**.\n" +
             "6. **MRI Brain Pathology Classifier**: A capsule project utilizing deep learning layers (TensorFlow custom CNN) to classify brain anomalies and biology age with **90%+ diagnostic accuracy**.\n\n" +
             "I have also shipped several open-source projects you can browse on my GitHub:\n" +
             "7. **KeyMaster Typing Studio**: An AI-powered typing speed test with practice passages, weak-key drills, a typing coach, and a 4-game arcade (React + TypeScript + OpenRouter/Gemini).\n" +
             "8. **Python Learning Platform**: A gamified platform with 8 themed modules, lessons, quizzes, flashcards, exams and XP/badges (FastAPI + React).\n" +
             "9. **Responsible AI Academy**: A constellation-style gamified journey through 8 Responsible AI modules (React + Web Audio).\n" +
             "10. **Sand & Signal**: Interactive webcam art installations using TensorFlow.js BlazePose body tracking.\n" +
             "11. **Microsoft Kids Academy**: Fun learning modules introducing Word, Excel, PowerPoint and more to young explorers.\n" +
             "You can view all of them at https://github.com/yashwanth2510.";
    }

    // 4. University, college, degree, B.Tech, scholastic check
    if (q.includes("vit") || q.includes("vellore") || q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree") || q.includes("btech") || q.includes("b.tech") || q.includes("gpa") || q.includes("study") || q.includes("studies") || q.includes("school") || q.includes("student") || q.includes("academics") || q.includes("major")) {
      setLastTopic("skills");
      return "I completed my **B.Tech in Computer Science Engineering (with a Specialization in Robotics)** from **Vellore Institute of Technology (VIT)**, Vellore, India, achieving a meritorious GPA of **8.6 / 10.0**.\n\nMy curriculum heavily emphasized Robotic Automation, Relational Database Management Systems (RDBMS), SQL engineering, Python analytics, Deep Learning, and the Internet of Things (IoT).";
    }

    // 5. MRI CNN project details specifically
    if (q.includes("mri") || q.includes("brain") || q.includes("medical") || q.includes("disease") || q.includes("cnn") || q.includes("deep learning") || q.includes("pathology") || q.includes("tensorflow") || q.includes("neural") || q.includes("scan")) {
      setLastTopic("mri");
      return "For my capsule project, I engineered a high-resolution **MRI Brain Pathology Classifier & Biological Age Estimator** using custom Convolutional Neural Networks (CNN) in **TensorFlow**:\n* Architected custom deep learning layers (Conv2D, MaxPool, BatchNormalization, and Dropout).\n* Automatically classifies major neurological pathologies and approximates the patient's biological age directly from MRI scan slices.\n* Reached over **90% diagnostic accuracy** to support precision radiologist workflows.";
    }

    // 6. Research, publications, IEEE, sustainability check
    if (q.includes("ieee") || q.includes("publication") || q.includes("paper") || q.includes("research") || q.includes("sustainability") || q.includes("sustain") || q.includes("conference") || q.includes("present") || q.includes("published") || q.includes("journal")) {
      setLastTopic("ieee");
      return "I researched and published a peer-reviewed research paper titled **'The role of digital transformation for business sustainability'** which I proudly presented at the **International Conference on Digital Transformation**.\n\nThe research outlines how IoT sensor grids and integrated BI dashboards drive resource optimization (e.g., utility tracking), and discusses user-centric onboarding tutorials to bypass structural friction and accelerate organizational workflow transition productivity.";
    }

    // 7. Specialized Scholarship achievements check
    if (q.includes("scholarship") || q.includes("vahani") || q.includes("award") || q.includes("scholar") || q.includes("proudest") || q.includes("achievement") || q.includes("merit") || q.includes("accomplishment") || q.includes("honors") || q.includes("prize")) {
      setLastTopic("scholarship");
      return "My most distinguished academic accomplishment is being selected as a **Vahani Scholarship Recipient**:\n* **Extremely Meritorious**: I was selected as one of only **50 scholars nationwide** across India from thousands of high-potential candidates.\n* **Core Merits**: Recognized for extreme academic consistency, high leadership potential, resilience, and commitment toward building positive social community enhancements.";
    }

    // 8. Core Tech Skills and tools
    if (q.includes("skills") || q.includes("tech") || q.includes("python") || q.includes("power") || q.includes("sql") || q.includes("tableau") || q.includes("databases") || q.includes("programming") || q.includes("languages") || q.includes("tools") || q.includes("competency") || q.includes("expert")) {
      setLastTopic("skills");
      return "My professional skills are at the crossroads of data analytics, corporate BI, and automation:\n* **Data Engineering & BI**: Power BI (advanced DAX, Star schemas, gateway management), Tableau, Data Warehousing\n* **Engineering Languages**: Python (pandas, numpy, TensorFlow), SQL (complex joins, indexing, query optimization)\n* **Hardware & IoT**: Raspberry Pi, Arduino microcontrollers, hardware interfacing, OpenCV edge vision\n* **Database Stacks**: PostgreSQL, SQLite, general relational systems";
    }

    // 9. Conversational identity check or Greeting / General Introduce
    const isGreeting = hasAnyWord(["hello", "hi", "hey", "greetings", "good morning", "good afternoon", "good evening"]) || 
                       q.includes("who are you") || 
                       q.includes("about you") || 
                       hasWord("yourself") || 
                       q.includes("who is yashwanth") ||
                       q.includes("your name") ||
                       q.includes("what are you") ||
                       q.includes("profile") ||
                       q.includes("summary") ||
                       q.includes("introduce") ||
                       q.includes("introduction") ||
                       q.includes("background");

    if (isGreeting) {
      setLastTopic(null);
      return "Hello! I am Yashwanth's interactive **AI Digital Twin**.\n\nI am initialized with his verified vocational dossiers and academic history. I can answer questions about:\n* 📊 His role as **Assistant Manager** at **CBRE / Microsoft Account**\n* 🏆 His prestigious **Vahani Scholarship** merit (one of 50 nationwide)\n* 🤖 His advanced **Robotics/IoT engineering projects** at VIT\n* 🧠 His **MRI Neurological CNN Classifier** programmed in TensorFlow\n* 📝 His published **IEEE research paper** on business sustainability\n\nAsk me anything or select a suggested prompt at the bottom of the twin panel!";
    }

    // STRICT OFF-TOPIC DIRECT REDIRECT GUARDRAIL (CRITICAL)
    setLastTopic(null);
    return "I am Yashwanth's Digital Twin, so I specialize in answering questions about his occupational journey, Business Intelligence skills, robotics projects, and publication details. I can't answer general queries outside his accomplishments, but I would be glad to tell you about his work at CBRE, his autonomous night patrolling vehicle, or his meritorious Vahani Scholarship!";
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
