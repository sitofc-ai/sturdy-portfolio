import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#14161B] border border-white/[0.1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <span className="w-10 h-1.5 rounded-full bg-white/20" />
        </div>

        <div className="flex items-start justify-between gap-4 px-5 pt-3 pb-4 sm:px-7 sm:pt-6 border-b border-white/[0.08]">
          <div className="min-w-0">
            <p className="text-xs tracking-[0.14em] uppercase text-[#9B9DA6] mb-1">
              <span className="text-[#E5BE67] font-mono tabular-nums mr-2">
                {project.number}
              </span>
              {project.segment}
            </p>
            <h3
              id="modal-project-title"
              className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#F6F4EF]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar prévia do projeto"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/[0.12] bg-[#0C0D10] text-[#F6F4EF] hover:border-[#E5BE67] hover:text-[#E5BE67] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C0D10]">
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.08] bg-[#101217]">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="ml-2 text-[11px] text-[#9B9DA6] truncate">
                {project.displayUrl}
              </span>
            </div>

            <div className="relative aspect-[16/10] bg-[#0C0D10]">
              {!imgFailed ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div
                  className={`absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-br ${project.fallbackGradient}`}
                >
                  <span className="text-[11px] tracking-[0.2em] uppercase text-white/70">
                    {project.fallbackTag}
                  </span>
                  <strong className="font-display text-xl sm:text-2xl uppercase text-white mt-1">
                    {project.fallbackHeadline}
                  </strong>
                  <span className="text-xs tracking-[0.14em] uppercase text-white/70 mt-1">
                    {project.fallbackSub}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-[#E5BE67]">
              Objetivo do projeto: {project.objective}
            </p>
            <p className="text-sm sm:text-base text-[#C3C3CA] leading-relaxed">
              {project.description}
            </p>

            {project.highlights.length > 0 && (
              <p className="text-xs sm:text-sm text-[#9B9DA6]">
                {project.highlights.join(" · ")}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(project.title);
              }}
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F4EF] min-h-[48px] w-full sm:w-auto hover:border-[#E5BE67] hover:text-[#E5BE67] transition-colors"
            >
              Quero um site nesse estilo
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5BE67] hover:bg-[#EFD085] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0C0D10] min-h-[48px] w-full sm:w-auto active:scale-[0.98] transition-all"
            >
              <span>Visualizar site ao vivo</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
