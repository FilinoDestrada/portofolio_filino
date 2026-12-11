"use client";

import Image from "next/image";
import { Compass, Layers, Sparkles, User } from "lucide-react";
import { ABOUT_CONTENT, PLAYER_PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Personnel Dossier Card */}
      <div className="lg:col-span-4 bg-[#0b0b0e]/90 border border-zinc-700 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-5 py-2.5">
            <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-200 uppercase">
              SUBJECT RECORD
            </span>
            <span className="h-2 w-2 bg-red-600" />
          </div>

          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-zinc-600 bg-zinc-950">
                <Image
                  src={PLAYER_PROFILE.avatar}
                  alt={PLAYER_PROFILE.fullName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-red-500 uppercase">
                  CLASS {"//"} FRONTEND
                </span>
                <h2
                  className="text-base font-bold text-white mt-1 leading-snug"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {PLAYER_PROFILE.fullName}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {PLAYER_PROFILE.academicTitle}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-zinc-800 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="font-mono text-zinc-500 uppercase">ROLE</span>
                <span className="text-zinc-100">{PLAYER_PROFILE.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-zinc-500 uppercase">REGION</span>
                <span className="text-zinc-100">{PLAYER_PROFILE.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-zinc-500 uppercase">STATUS</span>
                <span className="text-emerald-400 font-mono">AVAILABLE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Biography, Career Interests & Strengths */}
      <div className="lg:col-span-8 space-y-6">
        <section className="bg-[#0b0b0e]/90 border border-zinc-700 p-6">
          <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-zinc-800">
            <User className="w-4 h-4 text-red-500" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-200 uppercase">
              PERSONAL INTRODUCTION
            </h2>
          </div>
          <p className="text-base sm:text-lg text-zinc-100 leading-relaxed font-normal">
            {ABOUT_CONTENT.description}
          </p>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
            {ABOUT_CONTENT.introduction}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-[#0b0b0e]/90 border border-zinc-700 p-6">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-zinc-800">
              <Compass className="w-4 h-4 text-red-500" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-200 uppercase">
                CAREER INTERESTS
              </h2>
            </div>
            <ul className="space-y-2.5">
              {ABOUT_CONTENT.careerInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-3 text-sm text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 bg-red-600 shrink-0" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-[#0b0b0e]/90 border border-zinc-700 p-6">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-zinc-800">
              <Sparkles className="w-4 h-4 text-red-500" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-200 uppercase">
                PERSONAL STRENGTHS
              </h2>
            </div>
            <ul className="space-y-3.5">
              {ABOUT_CONTENT.strengths.map((strength) => (
                <li key={strength.title} className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                    <Layers className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>{strength.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed pl-5">
                    {strength.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
