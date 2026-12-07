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
          className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-400/15 pb-3 mb-5">
            <h2 className="font-mono text-xs tracking-[0.22em] text-blue-300 uppercase">
              {group.category}
            </h2>
            <p className="text-xs text-slate-400">{group.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {group.items.map((item) => {
              const Icon = ICON_MAP[item.iconKey] ?? Code2;
              return (
                <div
                  key={item.name}
                  className="flex flex-col items-start justify-between gap-3 p-4 bg-slate-900/60 border border-slate-400/15 hover:border-blue-400/35 transition-colors duration-200"
                >
                  <Icon className="w-5 h-5 text-blue-300/90" />
                  <span className="text-sm font-medium text-slate-100">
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
