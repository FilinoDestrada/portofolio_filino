"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <div className="max-w-3xl space-y-5">
      {EDUCATION.map((edu) => (
        <article
          key={edu.degree}
          className="bg-[#0b0b0e]/90 border border-zinc-700"
        >
          <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-red-600" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-100 uppercase font-medium">
                ACADEMIC RECORD
              </span>
            </div>
            <GraduationCap className="w-4 h-4 text-red-500" />
          </div>

          <div className="p-6 sm:p-8">
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {edu.degree}
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-zinc-800 py-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  INSTITUTION
                </p>
                <p className="mt-1 text-sm text-zinc-100 font-medium">
                  {edu.institution}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                  PERIOD
                </p>
                <p className="mt-1 text-sm text-zinc-100 font-medium">
                  {edu.period}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-zinc-400 leading-relaxed">
              {edu.focus}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
