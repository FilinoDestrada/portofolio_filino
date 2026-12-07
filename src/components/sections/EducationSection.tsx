"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <div className="max-w-3xl space-y-5">
      {EDUCATION.map((edu) => (
        <article
          key={edu.degree}
          className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-300 uppercase">
                ACADEMIC RECORD
              </span>
              <h2
                className="text-2xl sm:text-3xl font-medium text-white tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {edu.degree}
              </h2>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-400/20 bg-slate-900/80 text-blue-300">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-slate-400/15 py-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                INSTITUTION
              </p>
              <p className="mt-1 text-sm text-slate-200 font-medium">
                {edu.institution}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                PERIOD
              </p>
              <p className="mt-1 text-sm text-slate-200 font-medium">
                {edu.period}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-400 leading-relaxed">
            {edu.focus}
          </p>
        </article>
      ))}
    </div>
  );
}
