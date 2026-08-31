import React, { useState } from "react";
import { motion } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Layers, RotateCw, ShieldCheck, HardDrive, Cpu, Terminal, ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  key?: React.Key;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Simple tilt effect on the card container
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // Creative randomized float offset timing parameters so individual plates float asynchronously and organically
  const [floatDuration] = useState(() => 4 + Math.random() * 2);
  const [floatDelay] = useState(() => Math.random() * -4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isFlipped) return; // Disable tilt when flipped
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt calculations
    const rX = ((y - centerY) / centerY) * -6;
    const rY = ((x - centerX) / centerX) * 6;
    setRotate({ x: rX, y: rY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const getCardIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Terminal className="w-5 h-5 text-blue-600" />;
      case 1:
        return <HardDrive className="w-5 h-5 text-indigo-600" />;
      case 2:
        return <Cpu className="w-5 h-5 text-amber-500" />;
      case 3:
        return <Layers className="w-5 h-5 text-purple-600 animate-pulse" />;
      default:
        return <Layers className="w-5 h-5 text-blue-600" />;
    }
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
      onMouseMove={handleMouseMove}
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
        className="relative w-full h-full duration-500 transition-all preserve-3d"
        style={{
          transform: isFlipped
            ? "rotateY(180deg)"
            : `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) ${isHovered ? "scale(1.02)" : "scale(1)"}`,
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
                  {getCardIcon(index)}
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
                  <Github className="w-3 h-3" />
                  <span>View on GitHub</span>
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
            Hover over the modules to tilt them in 3D perspective and click to flip the cartridge 180° to project the backplate containing the complete hardware/software engineering logs.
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
