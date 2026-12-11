"use client";

import {
  Atom,
  Braces,
  Code2,
  Database,
  FolderGit2,
  GitBranch,
  Layers,
  Network,
  Palette,
  Server,
  Terminal,
  Wind,
} from "lucide-react";
import { SKILL_INVENTORY } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  layers: Layers,
  wind: Wind,
  server: Server,
  network: Network,
  database: Database,
  "git-branch": GitBranch,
  github: FolderGit2,
  terminal: Terminal,
};

export function SkillsSection() {
  return (
    <div className="space-y-6">
      {SKILL_INVENTORY.map((group) => (
        <section
          key={group.category}
          className="bg-[#0b0b0e]/90 border border-zinc-700"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-zinc-900 border-b border-zinc-700 px-5 py-3">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-red-600" />
              <h2 className="font-mono text-xs tracking-[0.22em] text-zinc-100 uppercase font-semibold">
                {group.category}
              </h2>
            </div>
            <p className="text-xs text-zinc-400">{group.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-zinc-800">
            {group.items.map((item) => {
              const Icon = ICON_MAP[item.iconKey] ?? Code2;
              return (
                <div
                  key={item.name}
                  className="group flex flex-col items-start justify-between gap-4 p-4 bg-[#0b0b0e] hover:bg-zinc-100 hover:text-zinc-950 transition-colors duration-150"
                >
                  <Icon className="w-5 h-5 text-red-500 group-hover:text-red-600 transition-colors" />
                  <span className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-zinc-950">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
