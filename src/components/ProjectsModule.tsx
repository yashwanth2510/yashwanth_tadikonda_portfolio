import React, { useState } from "react";
import { motion } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Leaf, Utensils, ShieldAlert, Radar, Brain, Keyboard, GraduationCap, Palette, Gamepad2, MessageSquareText, RotateCw, ShieldCheck, ExternalLink, Github, Globe, FolderArchive } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  key?: React.Key;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Creative randomized float offset timing parameters so individual plates float asynchronously and organically
  const [floatDuration] = useState(() => 4 + Math.random() * 2);
  const [floatDelay] = useState(() => Math.random() * -4);

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const getCardIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes("sustain") || t.includes("copilot")) return <Leaf className="w-5 h-5 text-emerald-600" />;
    if (t.includes("canteen")) return <Utensils className="w-5 h-5 text-amber-500" />;
    if (t.includes("rider") || t.includes("safety")) return <ShieldAlert className="w-5 h-5 text-red-500" />;
    if (t.includes("patrol") || t.includes("robot")) return <Radar className="w-5 h-5 text-purple-600" />;
    if (t.includes("brain") || t.includes("mri") || t.includes("disease")) return <Brain className="w-5 h-5 text-pink-500" />;
    if (t.includes("typing")) return <Keyboard className="w-5 h-5 text-indigo-600" />;
    if (t.includes("responsible")) return <GraduationCap className="w-5 h-5 text-sky-600" />;
    if (t.includes("sand") || t.includes("signal") || t.includes("art")) return <Palette className="w-5 h-5 text-fuchsia-600" />;
    if (t.includes("ludo") || t.includes("game")) return <Gamepad2 className="w-5 h-5 text-orange-500" />;
    if (t.includes("chatbot") || t.includes("conversational") || t.includes("narrative") || t.includes("ai-driven")) return <MessageSquareText className="w-5 h-5 text-blue-600" />;
    return <FolderArchive className="w-5 h-5 text-zinc-600" />;
  };

  return (
    <motion.div
      className="perspective-1000 w-full min-h-[380px] cursor-pointer rounded-none focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped(!isFlipped);
        }
      }}
      onClick={() => setIsFlipped(!isFlipped)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        y: [0, -6, 0]
      }}
      transition={{
        duration: floatDuration,
        delay: floatDelay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <div
        className="relative w-full h-full duration-500 transition-all"
        style={{
          transform: isFlipped
            ? "rotateY(180deg)"
            : `scale(${isHovered ? "1.015" : "1"})`,
          transformStyle: "preserve-3d"
        }}
      >
        {/* FRONT FACE OF THE CARTRIDGE */}
        <div
          className="absolute inset-0 backface-hidden rounded-none p-6 flex flex-col justify-between transition-all"
          style={{ 
            backfaceVisibility: "hidden",
            border: "2px solid var(--brand-border-dark)",
            backgroundColor: "var(--brand-card)",
            boxShadow: isHovered ? "12px 12px 0px var(--brand-primary)" : "6px 6px 0px var(--brand-border-dark)"
          }}
        >
          <div className="space-y-4">
            {/* Top Indicator & Icon */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-10 h-10 rounded-none bg-zinc-50 dark:bg-zinc-800 border border-zinc-900 dark:border-zinc-700 shadow-[2px_2px_0px_var(--brand-border-dark)]">
                  {getCardIcon(project.title)}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-black text-blue-600 dark:text-blue-400">
                    PROJECT 0{index + 1}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-none text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-bold shadow-[1px_1px_0px_var(--brand-border-dark)]">
                <RotateCw className="w-3 h-3 text-blue-600 dark:text-blue-400 animate-spin-slow" />
                Flip
              </div>
            </div>

            {/* Title & Short Details */}
            <div className="space-y-2">
              <h3 className="font-display font-black text-lg text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug">
                {project.title}
              </h3>
              <p className="text-xs font-sans text-zinc-750 dark:text-zinc-200 leading-relaxed line-clamp-3 font-light">
                {project.highlights[0]}
              </p>
            </div>
          </div>

          {/* Bottom Technologies array */}
          <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2 py-1 rounded-none bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-mono text-[9px] text-zinc-800 dark:text-zinc-100 font-bold"
                >
                  {tag}
                </span>
               ))}
            </div>
            <div className="space-y-2.5">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-none bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-[10px] font-mono text-zinc-800 dark:text-zinc-100 uppercase tracking-widest font-black shadow-[2px_2px_0px_var(--brand-border-dark)] hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                >
                  {project.url.includes("github.com") ? <Github className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  <span>{project.url.includes("github.com") ? "View on GitHub" : "Open Web App"}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <div className="text-[10px] text-center font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-widest flex items-center justify-center gap-1.5 font-black">
                  <span className="text-blue-600 dark:text-blue-400">View Technical Details</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* REVERSE FACE OF THE CARTRIDGE */}
        <div
          className="absolute inset-0 backface-hidden rounded-none p-6 flex flex-col justify-between"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            border: "2px solid var(--brand-border-dark)",
            backgroundColor: "var(--brand-card)",
            boxShadow: "6px 6px 0px var(--brand-primary)"
          }}
        >
          <div className="space-y-4 flex-grow flex flex-col min-h-0">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
              <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 uppercase tracking-[0.15em] font-black">
                Technical Highlights
              </span>
              <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-650 dark:text-zinc-350 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Dossier
              </div>
            </div>

            {/* Scroll-safe highlights container */}
            <div className="overflow-y-auto flex-grow pr-1 space-y-3 max-h-[180px] scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700">
              <ul className="space-y-3">
                {project.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-none bg-blue-500 mt-1.5 shrink-0" />
                    <span className="text-xs text-zinc-800 dark:text-zinc-100 leading-relaxed font-sans font-light">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 shrink-0">
            {/* Category Indicator */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-wider font-bold">ENVIRONMENT</span>
              <span className="text-[10.5px] font-mono text-zinc-750 dark:text-zinc-100 font-bold">{project.tech.join(" // ")}</span>
            </div>
            <div className="text-center font-mono text-[10.5px] text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] font-black">
              <span>Click Card to Return</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsModule() {
  return (
    <div className="space-y-6">
      <div 
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-none bg-brand-card mb-2 transition-colors duration-300"
        style={{ border: "1px solid var(--brand-border-dark)", boxShadow: "3px 3px 0px var(--brand-border-dark)" }}
      >
        <div className="space-y-1">
          <h3 className="font-display font-black text-lg text-zinc-950 dark:text-zinc-50">
            Physical 3D Project cartridges
          </h3>
          <p className="text-xs text-zinc-705 dark:text-zinc-250 max-w-2xl leading-relaxed font-light">
            Hover over a cartridge to highlight it, and click to flip it 180° and reveal the backplate containing the complete hardware/software engineering logs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
