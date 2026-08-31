import React, { useRef, useState, MouseEvent } from "react";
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
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [shadow, setShadow] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Creative randomized float offset timing parameters so individual plates float asynchronously and organically
  const [floatDuration] = useState(() => 4 + Math.random() * 2);
  const [floatDelay] = useState(() => Math.random() * -4);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const card = containerRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse coords relative to the card's bounded area
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Distances from center
    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;
    
    const deltaX = x - centerX;
    const deltaY = y - centerY;
    
    // Max rotation is 10 degrees. rotateX maps to y movement, rotateY maps to x movement
    const rX = (deltaY / centerY) * -8;
    const rY = (deltaX / centerX) * 8;
    
    // Shadow shifting
    const sX = (deltaX / centerX) * 15;
    const sY = (deltaY / centerY) * 15;

    setRotate({ x: rX, y: rY });
    setShadow({ x: -sX, y: -sY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
    setShadow({ x: 0, y: 0 });
  };

  // We craft dynamic inline transforms to create a neat 3D depth feeling with the Artistic Flair block shadows
  const cardStyle = {
    transform: isHovered
      ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`
      : `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    transition: isHovered ? "transform 0.05s ease-out, box-shadow 0.2s ease-out" : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
    boxShadow: isHovered
      ? `16px 16px 0px var(--brand-primary)`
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
        className={`relative rounded-none border bg-brand-card p-6 overflow-hidden select-none preserve-3d transition-colors duration-300 ${className}`}
        onMouseMove={handleMouseMove}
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
        
        {/* 3D Depth Card Content Wrapper */}
        <div className="relative z-10 h-full w-full preserve-3d">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
