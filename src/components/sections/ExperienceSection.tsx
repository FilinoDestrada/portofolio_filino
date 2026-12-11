"use client";

import { Briefcase, Users } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <div className="space-y-5">
      {EXPERIENCES.map((exp, idx) => (
        <article
          key={exp.code}
          className="bg-[#0b0b0e]/90 border border-zinc-700"
        >
          <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-5 py-2.5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-red-600" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-100 uppercase font-medium">
                {exp.code}
              </span>
              <span className="text-zinc-600">{"//"}</span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                {exp.role}
              </span>
            </div>
            <div className="text-red-500">
              {idx === 0 ? (
                <Briefcase className="w-4 h-4" />
              ) : (
                <Users className="w-4 h-4" />
              )}
            </div>
          </div>

          <div className="p-6 sm:p-7">
            <h2
              className="text-xl sm:text-2xl font-bold text-white tracking-tight uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {exp.organization}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
              {exp.description}
            </p>

            <div className="mt-5 pt-4 border-t border-zinc-800 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[11px] font-mono text-zinc-300 bg-zinc-950 border border-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
