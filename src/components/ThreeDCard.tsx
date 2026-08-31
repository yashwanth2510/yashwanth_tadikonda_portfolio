import React, { useRef, useState } from "react";
import { motion } from "motion/react";

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(56, 189, 248, 0.15)"
  id?: string;
  disable3D?: boolean;
}

export default function ThreeDCard({ children, className = "", glowColor = "rgba(56, 189, 248, 0.12)", id, disable3D = false }: ThreeDCardProps) {
  if (disable3D) {
    return (
      <div
        id={id}
        className={`relative rounded-none border border-zinc-900 dark:border-zinc-700 bg-brand-card p-6 overflow-hidden transition-colors duration-300 ${className}`}
        style={{
          boxShadow: "8px 8px 0px var(--brand-border-dark)",
          borderColor: "var(--brand-border-dark)"
        }}
      >
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </div>
    );
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Creative randomized float offset timing parameters so individual plates float asynchronously and organically
  const [floatDuration] = useState(() => 4 + Math.random() * 2);
  const [floatDelay] = useState(() => Math.random() * -4);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // The card stays flat (no 3D tilt) so the content is always easy to read.
  // On hover we only gently lift and enlarge it and shift the hard-shadow accent.
  const cardStyle = {
    transform: isHovered ? "scale3d(1.015, 1.015, 1.015)" : "scale3d(1, 1, 1)",
    transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
    boxShadow: isHovered
      ? `14px 14px 0px var(--brand-primary)`
      : `8px 8px 0px var(--brand-border-dark)`,
    borderColor: "var(--brand-border-dark)"
  };

  return (
    <motion.div
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        duration: floatDuration,
        delay: floatDelay,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      className="w-full h-full"
    >
      <div
        ref={containerRef}
        id={id}
        className={`relative rounded-none border bg-brand-card p-6 overflow-hidden select-none transition-colors duration-300 h-full ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={cardStyle}
      >
        {/* 3D Dynamic Radial Glow under mouse pointer */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
            style={{
              background: `radial-gradient(circle 250px at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 100%)`,
              mixBlendMode: "multiply"
            }}
            ref={(elm) => {
              if (elm && containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                containerRef.current.addEventListener("mousemove", (e) => {
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  elm.style.setProperty("--mouse-x", `${x}px`);
                  elm.style.setProperty("--mouse-y", `${y}px`);
                });
              }
            }}
          />
        )}
        
        {/* Card Content Wrapper */}
        <div className="relative z-10 h-full w-full">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
