import { useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="flex flex-col rounded-2xl bg-[#14161B] border border-white/[0.08] overflow-hidden hover:border-[#E5BE67]/40 transition-colors duration-300">
      {/* Clickable Real Website Preview */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Ampliar prévia do projeto ${project.title}`}
        className="group relative block w-full text-left p-3 sm:p-4 pb-0 focus-visible:outline-[#E5BE67]"
      >
        <div className="rounded-xl border border-white/[0.08] bg-[#0C0D10] overflow-hidden shadow-lg">
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/[0.07] bg-[#101217]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
              <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
              <span className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
              <span className="ml-2 text-[11px] text-[#9B9DA6] bg-[#0C0D10] px-2.5 py-0.5 rounded-full truncate">
                {project.displayUrl}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#9B9DA6] group-hover:text-[#E5BE67] transition-colors shrink-0">
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Ampliar</span>
            </span>
          </div>

          <div className="relative aspect-[16/10] bg-[#0C0D10] overflow-hidden">
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div
                className={`absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-br ${project.fallbackGradient}`}
              >
                <small className="text-[10px] tracking-[0.22em] uppercase text-white/70">
                  {project.fallbackTag}
                </small>
                <strong className="font-display text-lg sm:text-xl uppercase text-white mt-1">
                  {project.fallbackHeadline}
                </strong>
                <span className="text-[11px] tracking-[0.14em] uppercase text-white/70">
                  {project.fallbackSub}
                </span>
              </div>
            )}
          </div>
        </div>
      </button>

      {/* Project Narrative & Action */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 gap-5">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#9B9DA6]">
            <span className="font-mono tabular-nums text-[#E5BE67] font-semibold">
              {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.segment}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-[1.7rem] font-extrabold uppercase tracking-tight text-[#F6F4EF]">
            {project.title}
          </h3>

          <p className="text-sm font-medium text-[#E5BE67]/95">
            Objetivo: {project.objective}
          </p>

          <p className="text-sm sm:text-[15px] text-[#B9BAC2] leading-relaxed">
            {project.description}
          </p>

          {project.highlights.length > 0 && (
            <p className="text-xs text-[#9B9DA6] pt-1">
              {project.highlights.join(" · ")}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2 border-t border-white/[0.06]">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5BE67] hover:bg-[#EFD085] px-5 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0C0D10] min-h-[46px] w-full sm:w-auto hover:-translate-y-0.5 active:scale-[0.98] transition-all"
          >
            <span>Visualizar site</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-5 py-3 text-xs sm:text-sm font-semibold text-[#F6F4EF] min-h-[46px] w-full sm:w-auto hover:border-[#E5BE67]/60 hover:text-[#E5BE67] active:scale-[0.98] transition-all"
          >
            <span>Ver detalhes</span>
          </button>
        </div>
      </div>
    </article>
  );
}
