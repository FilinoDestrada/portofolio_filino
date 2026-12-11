"use client";

import Image from "next/image";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {PROJECTS.map((project) => {
        const hasLinks = Boolean(project.githubUrl || project.liveUrl);

        return (
          <article
            key={project.missionCode}
            className="group flex flex-col bg-[#0b0b0e]/90 border border-zinc-700 hover:border-zinc-200 transition-colors duration-200 overflow-hidden"
          >
            {/* Mission Classification Header Strip */}
            <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-red-600" />
                <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-100 uppercase font-medium">
                  {project.missionCode}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                {project.category}
              </span>
            </div>

            {/* Mission Thumbnail */}
            <div className="relative h-48 w-full overflow-hidden border-b border-zinc-800 bg-zinc-950">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-transparent to-transparent opacity-70" />
            </div>

            {/* Mission Details */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div>
                  {project.role && (
                    <p className="font-mono text-[10px] tracking-[0.18em] text-red-500 uppercase mb-1">
                      ROLE {"//"} {project.role}
                    </p>
                  )}
                  <h2
                    className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h2>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="pt-2 border-t border-zinc-800/90">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-2">
                      {project.highlightsLabel ?? "Highlights"}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-zinc-400"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 bg-red-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-2">
                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono text-zinc-300 bg-zinc-950 border border-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links (rendered only when actual URLs are available) */}
                {hasLinks && (
                  <div className="flex items-center gap-4 pt-3 border-t border-zinc-800">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-600 text-xs font-mono tracking-wider text-zinc-100 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>GITHUB</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-red-600 text-xs font-mono tracking-wider text-red-400 hover:bg-red-600 hover:text-white transition-colors ml-auto"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
