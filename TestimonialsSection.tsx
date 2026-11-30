import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/portfolio";
import { ScrollIcon, ScrollReveal } from "./ScrollReveal";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const cardsPerView = isDesktop ? 2 : 1;
  const maxIndex = Math.max(0, TESTIMONIALS.length - cardsPerView);
  const safeIndex = Math.min(activeIndex, maxIndex);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const visibleTestimonials = TESTIMONIALS.slice(
    safeIndex,
    safeIndex + cardsPerView
  );

  const pageCount = maxIndex + 1;

  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
              02 · Depoimentos de clientes
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
              O que dizem quem já{" "}
              <span className="text-[#E5BE67]">confiou no trabalho.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Depoimento anterior"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-white/[0.12] bg-[#14161B] text-[#F6F4EF] hover:border-[#E5BE67] hover:text-[#E5BE67] active:scale-[0.96] transition-all"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo depoimento"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-white/[0.12] bg-[#14161B] text-[#F6F4EF] hover:border-[#E5BE67] hover:text-[#E5BE67] active:scale-[0.96] transition-all"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        <div
          aria-live="polite"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {visibleTestimonials.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delay={idx * 0.08}
              className="rounded-2xl bg-[#14161B] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <ScrollIcon delay={0.08 + idx * 0.08}>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0C0D10] border border-white/[0.08] text-[#E5BE67]">
                    <Quote className="w-4 h-4" aria-hidden="true" />
                  </span>
                </ScrollIcon>

                <blockquote className="text-base sm:text-lg text-[#E5E3DD] leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <p className="font-display text-base font-bold text-[#F6F4EF]">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm text-[#9B9DA6] mt-0.5">
                  {item.role} <span aria-hidden="true">·</span>{" "}
                  <span className="text-[#E5BE67]">{item.company}</span>
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Slide Indicators */}
        <div
          className="flex items-center justify-center gap-2 mt-8"
          role="tablist"
          aria-label="Selecionar página de depoimentos"
        >
          {Array.from({ length: pageCount }).map((_, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ver depoimentos ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[28px] px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-200 ${
                    isActive ? "w-7 bg-[#E5BE67]" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
