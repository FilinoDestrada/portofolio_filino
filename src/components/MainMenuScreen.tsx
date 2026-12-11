"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { MENU_ITEMS, PLAYER_PROFILE } from "@/data/portfolio";
import { SectionId } from "@/types/portfolio";
import { HeaderBar } from "./HeaderBar";

interface MainMenuScreenProps {
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onNavigate: (section: Exclude<SectionId, "menu">) => void;
}

export function MainMenuScreen({
  selectedIndex,
  onSelectIndex,
  onNavigate,
}: MainMenuScreenProps) {
  return (
    <motion.div
      key="main-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-7 sm:py-9 flex flex-col justify-between gap-10"
    >
      {/* Top Header */}
      <HeaderBar />

      {/* Center Stage: Monumental Brutalist Title + Left Menu + Right Dossier Panel */}
      <main className="flex-1 flex flex-col justify-center py-2">
        {/* Main Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-10 lg:mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="h-1 w-8 bg-red-600" />
            <span className="font-mono text-[10px] tracking-[0.26em] text-zinc-400 uppercase">
              INDEX // MAIN TERMINAL
            </span>
          </div>

          <h1
            className="font-extrabold tracking-[-0.025em] uppercase leading-[0.88] text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block text-5xl sm:text-7xl lg:text-[5.25rem] text-zinc-100">
              DEVELOPER
            </span>
            <span className="block text-5xl sm:text-7xl lg:text-[5.25rem] text-red-600 mt-1">
              PORTFOLIO
            </span>
          </h1>

          <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.24em] text-zinc-400 uppercase">
            A JOURNEY THROUGH CODE &amp; CREATIVITY
          </p>
        </motion.div>

        {/* Split Layout: Left Vertical Menu | Right Personnel Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Vertical Menu (Control-inspired high-contrast inversion on selection) */}
          <nav
            aria-label="Main Menu"
            className="lg:col-span-7 flex flex-col max-w-md border-y border-zinc-800 divide-y divide-zinc-800/80 bg-[#09090b]/70 backdrop-blur-sm"
          >
            {MENU_ITEMS.map((item, idx) => {
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => onSelectIndex(idx)}
                  onFocus={() => onSelectIndex(idx)}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isSelected ? "true" : undefined}
                  className={`group relative flex items-center justify-between w-full px-4 py-3.5 text-left transition-colors duration-150 focus:outline-none cursor-pointer ${
                    isSelected
                      ? "bg-zinc-100 text-zinc-950"
                      : "bg-transparent text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/75"
                  }`}
                >
                  {/* Stark Crimson Active Edge Marker */}
                  {isSelected && (
                    <motion.span
                      layoutId="menu-active-bar"
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-600"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  <div className="flex items-center gap-4 pl-2">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] ${
                        isSelected
                          ? "text-red-600 font-semibold"
                          : "text-zinc-600 group-hover:text-zinc-400"
                      }`}
                    >
                      {item.index}
                    </span>

                    <span
                      className={`text-sm sm:text-base font-bold tracking-[0.1em] uppercase ${
                        isSelected
                          ? "text-zinc-950"
                          : "text-zinc-200 group-hover:text-white"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-150 ${
                      isSelected
                        ? "text-zinc-950 translate-x-0 opacity-100"
                        : "text-zinc-500 -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Player Profile Panel (Brutalist Personnel Dossier) */}
          <motion.aside
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            aria-label="Player Profile"
            className="lg:col-span-5 lg:justify-self-end w-full max-w-sm bg-[#0b0b0e]/90 border border-zinc-700"
          >
            <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-red-600" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-200 uppercase">
                  PLAYER PROFILE
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                FILE {"//"} 01
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-zinc-600 bg-zinc-950">
                  <Image
                    src={PLAYER_PROFILE.avatar}
                    alt={PLAYER_PROFILE.fullName}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2
                    className="text-sm sm:text-base font-bold text-white leading-snug tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {PLAYER_PROFILE.fullName}
                  </h2>
                  <p className="font-mono text-[11px] text-red-500 mt-1 uppercase tracking-wider">
                    {PLAYER_PROFILE.role}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {PLAYER_PROFILE.academicTitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  {PLAYER_PROFILE.location}
                </span>
                <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-[10px] text-zinc-200">
                  READY
                </span>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-zinc-700/80 pt-4 font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate(MENU_ITEMS[selectedIndex].id)}
            className="text-zinc-100 hover:text-red-500 transition-colors cursor-pointer text-left font-medium"
          >
            PRESS ENTER TO EXPLORE
          </button>
          <span className="hidden md:inline text-zinc-600">
            [↑ / ↓] SELECT
          </span>
        </div>
        <span className="text-zinc-500">{PLAYER_PROFILE.version}</span>
      </footer>
    </motion.div>
  );
}
