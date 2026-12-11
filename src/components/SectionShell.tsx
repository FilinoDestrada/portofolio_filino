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
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-7 sm:py-9 flex flex-col justify-between gap-8"
    >
      {/* Top Bar: Back to Main Menu + Brutalist Section Switcher */}
      <header className="flex flex-col gap-4 border-b border-zinc-700/80 pb-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-zinc-600 bg-zinc-950/90 hover:bg-zinc-100 hover:text-zinc-950 hover:border-zinc-100 text-xs font-mono tracking-[0.16em] text-zinc-100 uppercase transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-red-500 group-hover:text-red-600" />
            <span>Back to Main Menu</span>
            <span className="hidden sm:inline opacity-60 ml-1">[ESC]</span>
          </button>

          <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase hidden sm:inline">
            {activeItem?.index} {"//"} {activeItem?.label}
          </span>
        </div>

        {/* Brutalist Section Tabs */}
        <nav
          aria-label="Section Navigation"
          className="flex items-center gap-1 overflow-x-auto pb-1"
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
                    ? "border-zinc-100 bg-zinc-100 text-zinc-950 font-semibold"
                    : "border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600"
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
        <div className="mb-8 pb-5 border-b-2 border-zinc-800">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="h-2 w-2 bg-red-600" />
            <p className="font-mono text-xs tracking-[0.22em] text-zinc-400 uppercase">
              {subtitle}
            </p>
          </div>
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] text-white uppercase leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h1>
        </div>

        {children}
      </main>

      {/* Minimal Footer */}
      <footer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-zinc-700/80 pt-4 font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
        <span>{PLAYER_PROFILE.fullName}</span>
        <span>{PLAYER_PROFILE.version}</span>
      </footer>
    </motion.div>
  );
}
