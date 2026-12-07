"use client";

import Image from "next/image";
import { Compass, Layers, Sparkles, User } from "lucide-react";
import { ABOUT_CONTENT, PLAYER_PROFILE } from "@/data/portfolio";

export function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Character Summary Card */}
      <div className="lg:col-span-4 bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-slate-400/20 bg-slate-900">
              <Image
                src={PLAYER_PROFILE.avatar}
                alt={PLAYER_PROFILE.fullName}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase">
                CLASS // FRONTEND
              </span>
              <h2 className="text-base font-medium text-white mt-1">
                {PLAYER_PROFILE.fullName}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {PLAYER_PROFILE.academicTitle}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-slate-400/15 pt-4 text-xs">
            <div className="flex justify-between">
              <span className="font-mono text-slate-500 uppercase">ROLE</span>
              <span className="text-slate-200">{PLAYER_PROFILE.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-mono text-slate-500 uppercase">REGION</span>
              <span className="text-slate-200">{PLAYER_PROFILE.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-mono text-slate-500 uppercase">STATUS</span>
              <span className="text-emerald-400 font-mono">AVAILABLE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Biography, Career Interests & Strengths */}
      <div className="lg:col-span-8 space-y-6">
        <section className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <User className="w-4 h-4 text-blue-300" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-blue-300 uppercase">
              PERSONAL INTRODUCTION
            </h2>
          </div>
          <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-normal">
            {ABOUT_CONTENT.description}
          </p>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            {ABOUT_CONTENT.introduction}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Compass className="w-4 h-4 text-blue-300" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-blue-300 uppercase">
                CAREER INTERESTS
              </h2>
            </div>
            <ul className="space-y-2.5">
              {ABOUT_CONTENT.careerInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-3 text-sm text-slate-200"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-blue-400/80 shrink-0" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Sparkles className="w-4 h-4 text-blue-300" />
              <h2 className="font-mono text-xs tracking-[0.2em] text-blue-300 uppercase">
                PERSONAL STRENGTHS
              </h2>
            </div>
            <ul className="space-y-3">
              {ABOUT_CONTENT.strengths.map((strength) => (
                <li key={strength.title} className="space-y-0.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-100">
                    <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{strength.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-5">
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
