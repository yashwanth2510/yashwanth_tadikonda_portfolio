import { motion } from "motion/react";
import { Mail, Linkedin, ArrowUpRight, Sun, Moon } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: { id: string; label: string }[];
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export default function Header({ activeTab, setActiveTab, tabs, theme, toggleTheme }: HeaderProps) {
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--brand-card)]/90 text-zinc-900 dark:text-zinc-100 border-b border-zinc-300 dark:border-zinc-800 px-6 py-4 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo / Brand Name */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-none bg-blue-600 border-2 border-zinc-900 dark:border-zinc-700 shadow-[4px_4px_0px_var(--brand-border-dark)]">
            <span className="font-display font-black text-lg text-white">YT</span>
          </div>
          <div>
            <h1 className="font-display font-black text-lg tracking-tight text-zinc-900 dark:text-zinc-50">
              YASHWANTH TADIKONDA
            </h1>
            <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-bold">
              BI & Analytics Specialist
            </p>
          </div>
        </div>

        {/* Dynamic Navigation Tabs */}
        <nav className="flex flex-wrap items-center justify-center bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-none border border-zinc-300 dark:border-zinc-700 shadow-[3px_3px_0px_var(--brand-border-dark)] transition-all duration-300">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative px-3.5 py-2 text-xs md:text-sm font-bold tracking-tight rounded-none transition-colors cursor-pointer"
                style={{
                  color: isActive ? "#ffffff" : "var(--brand-text-muted)"
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-zinc-900 dark:bg-blue-600 border border-zinc-950 dark:border-blue-500 rounded-none"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Contact Essentials (No location, no contact number, as requested) */}
        <div className="flex items-center gap-3">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to High-Contrast Dark Mode"}
            className="flex items-center justify-center p-2 rounded-none bg-white dark:bg-zinc-800 border border-zinc-900 dark:border-zinc-700 text-zinc-950 dark:text-zinc-50 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-[3px_3px_0px_var(--brand-border-dark)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_var(--brand-border-dark)] cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-blue-600" />}
          </button>

          <a
            href="mailto:yashwanthtadikonda@gmail.com"
            title="Email Yashwanth"
            className="flex items-center gap-2 px-3 py-2 rounded-none text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-900 dark:border-zinc-700 text-zinc-950 dark:text-zinc-50 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-[3px_3px_0px_var(--brand-border-dark)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_var(--brand-border-dark)] group"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="hidden lg:inline font-bold">Email</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform" />
          </a>
          
          <a
            href="https://linkedin.com/in/yashwanthtadikonda"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            className="flex items-center gap-2 px-3 py-2 rounded-none text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-900 dark:border-zinc-700 text-zinc-950 dark:text-zinc-50 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-[3px_3px_0px_var(--brand-border-dark)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_var(--brand-border-dark)] group"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span className="hidden lg:inline font-bold">LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform" />
          </a>
        </div>
      </div>
    </header>
  );
}
