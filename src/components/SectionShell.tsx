"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { MENU_ITEMS, PLAYER_PROFILE } from "@/data/portfolio";
import { SectionId } from "@/types/portfolio";

interface SectionShellProps {
  sectionId: Exclude<SectionId, "menu">;
  title: string;
  subtitle: string;
  onBackToMenu: () => void;
  onNavigate: (section: Exclude<SectionId, "menu">) => void;
  children: ReactNode;
}

export function SectionShell({
  sectionId,
  title,
  subtitle,
  onBackToMenu,
  onNavigate,
  children,
}: SectionShellProps) {
  const activeItem = MENU_ITEMS.find((item) => item.id === sectionId);

  return (
    <motion.div
      key={sectionId}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full max-w-6xl mx-auto px-5 sm:px-10 lg:px-14 py-6 sm:py-8 flex flex-col justify-between gap-8"
    >
      {/* Top Bar with Back to Main Menu + Quick Section Switcher */}
      <header className="flex flex-col gap-4 border-b border-slate-400/15 pb-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-slate-400/20 bg-slate-900/60 hover:bg-slate-800/80 hover:border-blue-400/40 text-xs font-mono tracking-[0.16em] text-slate-200 hover:text-white uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-blue-300" />
            <span>Back to Main Menu</span>
            <span className="hidden sm:inline text-slate-500 ml-1">[ESC]</span>
          </button>

          <span className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase hidden sm:inline">
            {activeItem?.index} {"//"} {activeItem?.label}
          </span>
        </div>

        {/* Minimalist Horizontal Section Tabs for effortless exploration */}
        <nav
          aria-label="Section Navigation"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {MENU_ITEMS.map((item) => {
            const isActive = item.id === sectionId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`shrink-0 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer border ${
                  isActive
                    ? "border-blue-400/50 bg-blue-500/10 text-blue-200"
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                }`}
              >
                {item.index} {item.id === "about" ? "ABOUT" : item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Section Content */}
      <main className="flex-1 py-2">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-[0.24em] text-blue-300 uppercase">
            {subtitle}
          </p>
          <h1
            className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.04em] text-white uppercase"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h1>
        </div>

        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-slate-400/15 pt-4 font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase">
        <span>{PLAYER_PROFILE.fullName}</span>
        <span>{PLAYER_PROFILE.version}</span>
      </footer>
    </motion.div>
  );
}
