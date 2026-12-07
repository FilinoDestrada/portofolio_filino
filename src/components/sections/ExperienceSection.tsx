"use client";

import { Briefcase, Users } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <div className="space-y-5">
      {EXPERIENCES.map((exp, idx) => (
        <article
          key={exp.code}
          className="relative bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.2em] text-blue-300 uppercase">
                  {exp.code}
                </span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                  {exp.role}
                </span>
              </div>

              <h2
                className="text-xl sm:text-2xl font-medium text-white tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {exp.organization}
              </h2>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-400/20 bg-slate-900/80 text-blue-300">
              {idx === 0 ? (
                <Briefcase className="w-4 h-4" />
              ) : (
                <Users className="w-4 h-4" />
              )}
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {exp.description}
          </p>

          <div className="mt-5 pt-4 border-t border-slate-400/10 flex flex-wrap gap-2">
            {exp.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-mono text-slate-300 bg-slate-900/80 border border-slate-400/15"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
