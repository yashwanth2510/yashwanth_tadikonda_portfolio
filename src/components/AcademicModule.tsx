import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ThreeDCard from "./ThreeDCard";
import { EDUCATION_LIST, PUBLICATIONS } from "../data";
import { GraduationCap, Landmark, FileText, ClipboardList, BookOpen, Quote } from "lucide-react";

export default function AcademicModule() {
  const edu = EDUCATION_LIST[0];
  const pub = PUBLICATIONS[0];
  const [isPaperHovered, setIsPaperHovered] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Education Dashboard Block - Column Span 6 */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <ThreeDCard
          glowColor="rgba(37, 99, 235, 0.08)"
          className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 h-full flex flex-col justify-between"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-white bg-blue-600 px-3 py-1 rounded-none border border-zinc-900 dark:border-zinc-700 shadow-[2px_2px_0px_var(--brand-border-dark)] font-bold uppercase">
                <GraduationCap className="w-4 h-4" />
                Academic Background
              </span>
              <span className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-bold">{edu.duration}</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-black text-lg md:text-xl text-zinc-950 dark:text-zinc-100 tracking-tight">
                {edu.degree}
              </h3>
              <p className="text-sm font-sans font-bold text-indigo-650 dark:text-indigo-400 flex items-center gap-1.5">
                <Landmark className="w-4 h-4 text-indigo-500" />
                {edu.school}
              </p>
            </div>

            {/* GPA indicator */}
            <div className="flex items-center gap-4 p-4 rounded-none bg-zinc-50 dark:bg-zinc-805 border border-zinc-900 dark:border-zinc-700 shadow-[3px_3px_0px_var(--brand-border-dark)]">
              <div className="flex items-center justify-center w-12 h-12 rounded-none bg-zinc-900 dark:bg-zinc-950 border border-zinc-950 font-display font-black text-lg text-white">
                8.6
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono text-zinc-650 dark:text-zinc-355 uppercase tracking-widest font-black">Cumulative GPA</p>
                <p className="text-sm font-sans font-medium text-zinc-800 dark:text-zinc-200">8.6 / 10.0 scale representation</p>
              </div>
            </div>

            {/* Syllabus Coursework Grid */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <ClipboardList className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Rigorous Coursework
              </span>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-none text-xs font-sans bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-medium hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-[2px_2px_0px_#2563EB] transition-all"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            VIT // robotics specialization
          </div>
        </ThreeDCard>
      </div>

      {/* Publication Dashboard Block - Column Span 6 */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <ThreeDCard
          glowColor="rgba(79, 70, 229, 0.08)"
          className="bg-white dark:bg-zinc-900 border-zinc-900 dark:border-zinc-700 h-full flex flex-col justify-between"
          id="publication-card"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-white bg-blue-600 px-3 py-1 rounded-none border border-zinc-900 dark:border-zinc-700 shadow-[2px_2px_0px_var(--brand-border-dark)] font-bold uppercase">
                <FileText className="w-4 h-4" />
                Featured Research
              </span>
              <span className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-bold">{pub.date}</span>
            </div>

            {/* Interactive 3D Paper Model visualization */}
            <div className="flex gap-4 items-start pt-2">
              <div
                className="perspective-1000 shrink-0 select-none hidden sm:block"
                onMouseEnter={() => setIsPaperHovered(true)}
                onMouseLeave={() => setIsPaperHovered(false)}
              >
                {/* 3D Journal Spine & Cover - Styled retro brutalist */}
                <div
                  className="w-24 h-32 rounded-r-none bg-zinc-950 border border-zinc-800 border-l-4 border-l-blue-600 flex flex-col justify-between p-3 transition-transform duration-300 shadow-xl"
                  style={{
                    transform: isPaperHovered
                      ? "rotateY(-25deg) scale(1.05)"
                      : "rotateY(0deg) scale(1)",
                    transformOrigin: "left center"
                  }}
                >
                  <div className="space-y-1">
                    <div className="w-4 h-1.5 rounded-none bg-blue-500" />
                    <p className="text-[7px] font-mono text-zinc-400 font-bold">IEEE CORE</p>
                  </div>
                  <p className="text-[6.5px] font-display font-medium text-ellipsis line-clamp-3 text-zinc-100 leading-snug">
                    {pub.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <BookOpen className="w-3 h-3 text-blue-400" />
                    <span className="text-[5px] font-mono text-zinc-500 font-bold">VOL. 01</span>
                  </div>
                </div>
              </div>

              {/* Publication details */}
              <div className="space-y-3">
                <p className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-black tracking-widest uppercase">RESEARCH ORATION</p>
                <h4 className="font-display font-black text-base text-zinc-950 dark:text-zinc-50 leading-snug">
                  {pub.title}
                </h4>
                <p className="text-xs text-zinc-750 dark:text-zinc-200 leading-relaxed max-w-md font-light">
                  Presented at the leading International Conference on Digital Transformation for Business Sustainability, highlighting tech's impact.
                </p>
              </div>
            </div>

            {/* Research Insights Summary */}
            <div className="space-y-4 pt-2">
              <p className="text-[10px] font-mono text-zinc-650 dark:text-zinc-350 uppercase tracking-widest font-black">
                Key Findings & Contribution
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {pub.highlights.map((bullet, index) => (
                  <div
                    key={index}
                    className="flex gap-2.5 p-3 rounded-none bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed font-sans hover:border-blue-600 dark:hover:border-blue-400 hover:bg-white dark:hover:bg-zinc-800 hover:shadow-[3px_3px_0px_#2563EB] transition-all duration-300"
                  >
                    <Quote className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span className="font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            DIGITAL TRANSFORMATION // IEEE CONFERENCE
          </div>
        </ThreeDCard>
      </div>
    </div>
  );
}
