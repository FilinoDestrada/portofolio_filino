"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, MapPin } from "lucide-react";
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
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 py-6 sm:py-8 flex flex-col justify-between gap-10"
    >
      {/* Top Header */}
      <HeaderBar />

      {/* Center Stage: Title + Left Menu + Right Player Profile */}
      <main className="flex-1 flex flex-col justify-center py-2">
        {/* Main Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-10 lg:mb-12"
        >
          <h1
            className="font-semibold tracking-[0.06em] uppercase leading-[0.95] text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block text-4xl sm:text-6xl lg:text-7xl text-slate-100">
              DEVELOPER
            </span>
            <span className="block text-4xl sm:text-6xl lg:text-7xl text-blue-300/95 mt-1">
              PORTFOLIO
            </span>
          </h1>
          <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.26em] text-slate-400 uppercase">
            A JOURNEY THROUGH CODE &amp; CREATIVITY
          </p>
        </motion.div>

        {/* Split Layout: Left Vertical Menu | Right Player Profile Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Vertical Menu */}
          <nav
            aria-label="Main Menu"
            className="lg:col-span-7 flex flex-col gap-1.5"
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
                  className={`group relative flex items-center justify-between w-full max-w-md px-4 py-3 text-left transition-all duration-200 focus:outline-none cursor-pointer border-l-2 ${
                    isSelected
                      ? "border-blue-400 bg-slate-900/65 text-white translate-x-1.5"
                      : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors duration-200 ${
                        isSelected ? "text-blue-300" : "text-slate-600 group-hover:text-slate-400"
                      }`}
                    >
                      {item.index}
                    </span>

                    <div className="flex flex-col">
                      <span
                        className={`text-sm sm:text-base font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                          isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isSelected && (
                      <motion.span
                        layoutId="menu-indicator"
                        className="h-1.5 w-1.5 rotate-45 bg-blue-300"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <ChevronRight
                      className={`w-4 h-4 transition-all duration-200 ${
                        isSelected
                          ? "opacity-100 text-blue-300 translate-x-0"
                          : "opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Player Profile Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            aria-label="Player Profile"
            className="lg:col-span-5 lg:justify-self-end w-full max-w-sm bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-5"
          >
            <div className="flex items-center justify-between border-b border-slate-400/15 pb-3 mb-4">
              <span className="font-mono text-[10px] tracking-[0.22em] text-blue-300 uppercase">
                PLAYER PROFILE
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                ID // 01
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-slate-400/20 bg-slate-900">
                <Image
                  src={PLAYER_PROFILE.avatar}
                  alt={PLAYER_PROFILE.fullName}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-medium text-white leading-snug">
                  {PLAYER_PROFILE.fullName}
                </h2>
                <p className="text-xs text-blue-300 mt-0.5 font-medium">
                  {PLAYER_PROFILE.role}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {PLAYER_PROFILE.academicTitle}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-400/10 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {PLAYER_PROFILE.location}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                READY
              </span>
            </div>
          </motion.aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-slate-400/15 pt-4 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate(MENU_ITEMS[selectedIndex].id)}
            className="text-slate-200 hover:text-blue-300 transition-colors cursor-pointer text-left"
          >
            PRESS ENTER TO EXPLORE
          </button>
          <span className="hidden md:inline text-slate-600">
            [↑ / ↓] SELECT
          </span>
        </div>
        <span className="text-slate-500">{PLAYER_PROFILE.version}</span>
      </footer>
    </motion.div>
  );
}
