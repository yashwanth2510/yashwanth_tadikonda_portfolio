import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ThreeDCard from "./ThreeDCard";
import { JOBS } from "../data";
import { Briefcase, Calendar, Sparkles, ArrowRight, Kanban } from "lucide-react";

export default function ExperienceModule() {
  const [selectedJobIdx, setSelectedJobIdx] = useState(0);
  const activeJob = JOBS[selectedJobIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Selection Control Panel - Column Span 4 */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="p-4 rounded-none bg-white dark:bg-zinc-900 border border-zinc-900 dark:border-zinc-700 shadow-[3px_3px_0px_var(--brand-border-dark)]">
          <p className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
            <Kanban className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Career Milestones
          </p>
          <p className="text-xs text-zinc-705 dark:text-zinc-200 mt-1.5 leading-relaxed font-light">
            Click on any position to project its full metrics and structural achievements on the 3D detail plate.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {JOBS.map((job, idx) => {
            const isSelected = selectedJobIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedJobIdx(idx)}
                className={`relative w-full text-left p-4 rounded-none border transition-all duration-300 cursor-pointer overflow-hidden group focus-visible:outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 ${
                  isSelected
                    ? "bg-zinc-900 border-zinc-900 dark:bg-zinc-950 dark:border-zinc-800 text-white shadow-[4px_4px_0px_#2563EB]"
                    : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:border-zinc-400 dark:hover:border-zinc-600 shadow-[3px_3px_0px_var(--brand-border-dark)]"
                }`}
              >
                {/* Visual active tab feedback glow */}
                {isSelected && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500" />
                )}
                
                <div className="flex flex-col gap-1 z-10 relative">
                  <span className={`text-[10px] font-mono tracking-wider font-bold ${isSelected ? "text-blue-300" : "text-zinc-500 dark:text-zinc-400"}`}>
                    {job.duration}
                  </span>
                  <h4 className={`font-display font-black text-sm md:text-base mt-1 transition-colors leading-tight ${isSelected ? "text-white" : "text-zinc-900 dark:text-zinc-100"}`}>
                    {job.role}
                  </h4>
                  <p className={`text-xs font-sans mt-0.5 ${isSelected ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-400"}`}>
                    {job.company}
                  </p>
                </div>

                <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight className={`w-4 h-4 ${isSelected ? "text-white" : "text-blue-600 dark:text-blue-400"}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Physics 3D Detail Stage - Column Span 8 */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedJobIdx}
            initial={{ opacity: 0, x: 20, rotateY: 5 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -20, rotateY: -5 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full"
          >
            <ThreeDCard
              glowColor="rgba(37, 99, 235, 0.08)"
              className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 h-full flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-white bg-blue-600 px-3 py-1 rounded-none border border-zinc-900 dark:border-zinc-700 shadow-[2px_2px_0px_var(--brand-border-dark)] font-bold uppercase">
                      <Briefcase className="w-3.5 h-3.5" />
                      Active Dossier
                    </span>
                    <h3 className="font-display font-black text-xl md:text-2xl text-zinc-900 dark:text-zinc-50 mt-3 leading-tight">
                      {activeJob.role}
                    </h3>
                    <p className="text-sm font-sans text-zinc-750 dark:text-zinc-200 font-bold italic">
                      {activeJob.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-800 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-none shadow-[2px_2px_0px_var(--brand-border-dark)] shrink-0 self-start md:self-center">
                    <Calendar className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
                    <span className="font-bold">{activeJob.duration}</span>
                  </div>
                </div>

                {/* Scope & Bullet points */}
                <div className="space-y-4">
                  <p className="text-[10px] font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-widest font-black">
                    Core Actionable Deliverables
                  </p>
                  <ul className="space-y-3.5">
                    {activeJob.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3 group">
                        <div className="w-2 h-2 rounded-none bg-blue-600 dark:bg-blue-500 mt-2 shrink-0 group-hover:scale-150 transition-transform duration-200" />
                        <span className="text-sm text-zinc-800 dark:text-zinc-100 font-sans leading-relaxed font-light">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Security audit note to fulfill No Speaking Languages, No Location, No Contact info rule */}
              <div className="mt-8 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 tracking-wider">
                  YT // SECURE ANALYTICS VAULT
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2 py-1 rounded-none border border-blue-200 dark:border-blue-900/50 font-bold uppercase">
                  <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  PII-Filtered Profile
                </span>
              </div>
            </ThreeDCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
