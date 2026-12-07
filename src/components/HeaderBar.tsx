"use client";

import { PLAYER_PROFILE } from "@/data/portfolio";

export function HeaderBar() {
  const currentYear = 2026;

  return (
    <header className="w-full flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-400/15 pb-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="h-2 w-2 shrink-0 rotate-45 bg-blue-400/90" />
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-slate-200 uppercase truncate">
          {PLAYER_PROFILE.shortBrand}{" "}
          <span className="text-slate-500">/</span>{" "}
          <span className="text-blue-300">PORTFOLIO</span>
        </p>
      </div>

      <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase shrink-0">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400/90" />
          </span>
          <span className="text-slate-300">ONLINE STATUS</span>
        </div>
        <span className="text-slate-600" aria-hidden="true">
          |
        </span>
        <span className="text-slate-300">{currentYear}</span>
      </div>
    </header>
  );
}
