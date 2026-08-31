import { motion } from "motion/react";
import ThreeDCard from "./ThreeDCard";
import { TECHNICAL_SKILLS, KEY_ACHIEVEMENTS } from "../data";
import { Award, Database, Cpu, Layout, FileCode, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

function TypingEffect({ words, speed = 80, delay = 2500 }: { words: string[]; speed?: number; delay?: number }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const blinkTimeout = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(blinkTimeout);
  }, [blink]);

  // Typing effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const reverseTimeout = setTimeout(() => setReverse(true), delay);
      return () => clearTimeout(reverseTimeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const typingTimeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? speed / 2 : speed);

    return () => clearTimeout(typingTimeout);
  }, [subIndex, index, reverse, words, speed, delay]);

  return (
    <span className="inline-flex items-center">
      <span>{words[index].substring(0, subIndex)}</span>
      <span 
        className={`inline-block ml-1 w-[3px] h-[1.1em] bg-blue-600 dark:bg-blue-400 transition-opacity duration-150 ${
          blink ? "opacity-100" : "opacity-0"
        }`}
        style={{ verticalAlign: "middle" }}
      />
    </span>
  );
}

export default function OverviewModule({ setActiveTab }: { setActiveTab?: (tab: string) => void }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Grouping skills under standard headings for clean layout
  const categories = Array.from(new Set(TECHNICAL_SKILLS.map((sk) => sk.category)));

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Data Science":
        return <Database className="w-4 h-4 text-blue-600" />;
      case "Programming":
        return <FileCode className="w-4 h-4 text-emerald-600" />;
      case "AI & ML":
        return <Cpu className="w-4 h-4 text-indigo-600" />;
      case "Hardware & Automation":
        return <RefreshCw className="w-4 h-4 text-amber-600" />;
      case "Product Design":
        return <Layout className="w-4 h-4 text-pink-600" />;
      default:
        return <Award className="w-4 h-4 text-zinc-650" />;
    }
  };

  return (
    <div className="space-y-8 w-full">
      {/* Executive Bio Card - Full Width to eliminate any column unbalance or empty space */}
      <ThreeDCard
        glowColor="rgba(37, 99, 235, 0.06)"
        className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 w-full"
      >
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none text-xs font-mono bg-blue-600 border border-zinc-900 dark:border-zinc-700 text-white font-bold tracking-wider shadow-[3px_3px_0px_#18181B] dark:shadow-[3px_3px_0px_var(--brand-border-dark)] uppercase">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-200"></span>
            </span>
            Executive Overview
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Main bio pitch */}
            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl leading-none text-zinc-900 dark:text-zinc-100 tracking-tighter">
                Hi, My name is Yashwanth <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-zinc-900 dark:from-blue-400 dark:via-indigo-400 dark:to-zinc-100 bg-clip-text text-transparent text-2xl md:text-3xl font-bold tracking-tight block mt-2 min-h-[64px] sm:min-h-[40px]">
                  <TypingEffect
                    words={[
                      "Empowering Decisions Through Intelligence",
                      "Assistant Manager @ CBRE (Microsoft Account)",
                      "Business Intelligence & Analytics Specialist",
                      "Microsoft Hackathon Winner (SustainAI Copilot)",
                      "Vahani Scholarship Recipient",
                      "Robotics Graduate & Deep Learning Developer"
                    ]}
                  />
                </span>
              </h2>
              <motion.p 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-zinc-700 dark:text-zinc-200 text-sm md:text-base leading-relaxed font-sans font-light"
              >
                I am a Business Intelligence & Analytics professional who builds elegant BI architectures
                and self-service reporting systems. From strategic executive dashboards to high-performance data pipelines, 
                I focus on translating complex operational datasets into actionable, real-time insights that improve business efficiency.
                Beyond dashboards, I love engineering end-to-end products — from AI-powered web studios and gamified learning
                platforms to robotics, IoT hardware, and deep-learning biomedical models. I hold a B.Tech in Computer Science
                (Robotics specialization) from VIT Vellore, won Second Prize in Microsoft's Build for the Planet Hackathon,
                and was selected as one of only 50 Vahani Scholars nationwide.
                <span className="mt-3 block text-xs font-mono text-blue-600 dark:text-blue-400">
                  <span className="inline-flex items-center gap-1.5">● My AI Digital Twin is powered by the Google Gemini API — click "Talk with my AI Digital Twin" to chat with it.</span>
                </span>
              </motion.p>

              {/* High visibility CTA buttons section */}
              <div id="overview-cta-actions" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  id="primary-cta-twin"
                  onClick={() => setActiveTab?.("digitalTwin")}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-sm font-mono border-2 border-zinc-900 dark:border-zinc-700 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all shadow-[4px_4px_0px_#18181B] dark:shadow-[4px_4px_0px_#ffffff] hover:shadow-[6px_6px_0px_#18181B] dark:hover:shadow-[6px_6px_0px_#ffffff] focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Cpu className="w-4 h-4 animate-pulse" />
                  <span>Talk with my AI Digital Twin</span>
                </button>
                <button
                  id="secondary-cta-milestones"
                  onClick={() => setActiveTab?.("experience")}
                  className="px-6 py-3.5 bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-950 dark:text-zinc-50 font-bold text-sm font-mono border-2 border-zinc-900 dark:border-zinc-700 hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all shadow-[4px_4px_0px_#18181B] dark:shadow-[4px_4px_0px_var(--brand-border-dark)] hover:shadow-[6px_6px_0px_#18181B] dark:hover:shadow-[6px_6px_0px_var(--brand-border-dark)] focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Career Milestones</span>
                </button>
              </div>
            </div>

            {/* Focus area / Capabilities micro-panels */}
            <div className="lg:col-span-4 flex flex-col gap-4 self-stretch justify-center">
              <div className="p-4 rounded-none bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-300 dark:border-zinc-700 shadow-[3px_3px_0px_var(--brand-border-dark)]">
                <p className="text-[10px] font-mono text-zinc-600 dark:text-zinc-300 uppercase tracking-widest font-bold">Focus Area</p>
                <p className="font-display font-black text-sm text-zinc-950 dark:text-zinc-50 mt-1">End-to-End Analytics</p>
              </div>
              <div className="p-4 rounded-none bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-300 dark:border-zinc-700 shadow-[3px_3px_0px_var(--brand-border-dark)]">
                <p className="text-[10px] font-mono text-zinc-600 dark:text-zinc-300 uppercase tracking-widest font-bold">Expertise</p>
                <p className="font-display font-black text-sm text-zinc-950 dark:text-zinc-50 mt-1">BI Delivery & UX</p>
              </div>
            </div>
          </div>
        </div>
      </ThreeDCard>

      {/* Balanced Double Column - Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Achievements Card - Column 1 */}
        <ThreeDCard
          glowColor="rgba(245, 158, 11, 0.08)"
          className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 flex flex-col justify-between"
        >
          <div className="space-y-4 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display font-black text-lg text-zinc-950 dark:text-zinc-100">
                  Key Achievements & Merits
                </h3>
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4">
                {KEY_ACHIEVEMENTS.map((achievement, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-none bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-300 dark:border-zinc-700 shadow-[3px_3px_0px_#3B82F6]"
                  >
                    <span className="text-[9px] font-mono text-blue-600 dark:text-blue-400 tracking-widest font-black uppercase block border-b border-zinc-200 dark:border-zinc-700/60 pb-1.5 mb-2">
                       {index === 0 ? "🏆 HACKATHON SECURED 2ND" : "🎓 SCHOLARSHIP RECIPIENT"}
                    </span>
                    <p className="text-xs font-sans text-zinc-700 dark:text-zinc-200 leading-relaxed font-light">
                      {achievement}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ThreeDCard>

        {/* Platform & Strategy Matrix Card - Column 2 */}
        <ThreeDCard
          glowColor="rgba(37, 99, 235, 0.08)"
          className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 flex flex-col justify-between"
        >
          <div className="space-y-4 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display font-black text-lg text-zinc-950 dark:text-zinc-100">
                  Platform & Strategy Matrix
                </h3>
                <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>

              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-light pt-4">
                My technical competencies cross the boundaries of software, autonomous robotics engineering, and deep business structures.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-4">
                {categories.map((category) => {
                  const skillsInCategory = TECHNICAL_SKILLS.filter((sk) => sk.category === category);
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-widest font-bold">
                        {getCategoryIcon(category)}
                        <span>{category}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skillsInCategory.map((sk, idx) => (
                          <div
                            key={idx}
                            className="px-2.5 py-1 rounded-none text-[11px] font-sans bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-medium hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                          >
                            {sk.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ThreeDCard>
        
      </div>
    </div>
  );
}
