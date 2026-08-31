import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import OverviewModule from "./components/OverviewModule";
import ExperienceModule from "./components/ExperienceModule";
import ProjectsModule from "./components/ProjectsModule";
import AcademicModule from "./components/AcademicModule";
import DigitalTwinModule from "./components/DigitalTwinModule";
import ContactModule from "./components/ContactModule";
import { Cpu } from "lucide-react";

const TABS = [
  { id: "overview", label: "About" },
  { id: "experience", label: "Career Milestones" },
  { id: "projects", label: "Projects" },
  { id: "academic", label: "Academics & Research" },
  { id: "digitalTwin", label: "AI Digital Twin" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" >(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse positions from the center (-0.5 to 0.5)
      setMousePos({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const renderActiveModule = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewModule setActiveTab={setActiveTab} />;
      case "experience":
        return <ExperienceModule />;
      case "projects":
        return <ProjectsModule />;
      case "academic":
        return <AcademicModule />;
      case "digitalTwin":
        return <DigitalTwinModule />;
      default:
        return <OverviewModule />;
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-brand-bg select-none overflow-x-hidden dot-grid">
      {/* 3D Global ambient background light pools which move with the mouse cursor */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/10 dark:bg-blue-400/5 blur-[120px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * 60}px, ${mousePos.y * 60}px, 0)`
          }}
        />
        <div
          className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-200/15 dark:bg-indigo-400/5 blur-[140px] transition-transform duration-1000 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * -70}px, ${mousePos.y * -70}px, 0)`
          }}
        />
        {/* Artistic skewed split panel background */}
        <div className="absolute top-0 right-0 w-[35%] h-full bg-zinc-200/30 dark:bg-zinc-800/10 -z-10 translate-x-12 skew-x-[-12deg] border-l-2 border-zinc-300/20 dark:border-zinc-800/20 hidden lg:block" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} tabs={TABS} theme={theme} toggleTheme={toggleTheme} />

        {/* Content Wrapper */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-8 md:py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full h-full"
            >
              {renderActiveModule()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Minimal Footer */}
        <footer className="w-full border-t border-zinc-300 dark:border-zinc-800 bg-brand-card py-6 px-6 transition-colors duration-300">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 tracking-wider font-bold">
                YASHWANTH TADIKONDA // PORTFOLIO © {new Date().getFullYear()}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-zinc-800 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 shadow-[2px_2px_0px_var(--brand-border-dark)] rounded-none px-2.5 py-1 font-bold">
                <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Vellore Institute Graduate
              </span>
            </div>
          </div>
        </footer>
        {/* Floating Bubble Contact Widget */}
        <ContactModule />
      </div>
    </div>
  );
}
