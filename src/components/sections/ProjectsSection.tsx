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
            className="group flex flex-col bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 hover:border-blue-400/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
          >
            {/* Mission Thumbnail */}
            <div className="relative h-48 w-full overflow-hidden border-b border-slate-400/15 bg-slate-950">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09111e] via-transparent to-transparent opacity-85" />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#05080f]/85 border border-slate-400/20 font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase">
                {project.missionCode}
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#05080f]/85 border border-slate-400/15 font-mono text-[10px] tracking-[0.16em] text-slate-300 uppercase">
                {project.category}
              </div>
            </div>

            {/* Mission Details */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div>
                  {project.role && (
                    <p className="font-mono text-[10px] tracking-[0.18em] text-blue-300/90 uppercase mb-1">
                      ROLE {"//"} {project.role}
                    </p>
                  )}
                  <h2
                    className="text-lg sm:text-xl font-medium text-white tracking-wide"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h2>
                </div>

                <p className="text-sm text-slate-300/90 leading-relaxed">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="pt-2">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase mb-2">
                      {project.highlightsLabel ?? "Highlights"}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-400"
                        >
                          <span className="mt-1.5 h-1 w-1 rotate-45 bg-blue-400/75 shrink-0" />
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
                      className="px-2.5 py-1 text-[11px] font-mono text-slate-300 bg-slate-900/80 border border-slate-400/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links (rendered only when actual URLs are available) */}
                {hasLinks && (
                  <div className="flex items-center gap-4 pt-3 border-t border-slate-400/10">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider text-slate-200 hover:text-blue-300 transition-colors"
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
                        className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider text-blue-300 hover:text-white transition-colors ml-auto"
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
