"use client";

import { PLAYER_PROFILE } from "@/data/portfolio";

export function HeaderBar() {
  const currentYear = 2026;

  return (
    <header className="w-full flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-700/80 pb-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="h-2.5 w-2.5 shrink-0 bg-red-600" />
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.18em] text-zinc-200 uppercase truncate">
          {PLAYER_PROFILE.shortBrand}{" "}
          <span className="text-zinc-600">/</span>{" "}
          <span className="text-white font-semibold">PORTFOLIO</span>
        </p>
      </div>

      <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase shrink-0">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-emerald-400" />
          <span className="text-zinc-200">ONLINE STATUS</span>
        </div>
        <span className="text-zinc-700" aria-hidden="true">
          |
        </span>
        <span className="text-zinc-200">{currentYear}</span>
      </div>
    </header>
  );
}
