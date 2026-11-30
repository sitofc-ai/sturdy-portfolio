import { useState } from "react";
import { ArrowUpRight, ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../data/portfolio";
import { ScrollIcon, ScrollReveal } from "./ScrollReveal";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          <ScrollReveal className="space-y-5">
            <div className="flex items-center gap-3">
              <ScrollIcon>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#14161B] border border-white/[0.08] text-[#E5BE67]">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </ScrollIcon>
              <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6]">
                06 · Perguntas frequentes
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
              Dúvidas comuns antes de{" "}
              <span className="text-[#E5BE67]">começar.</span>
            </h2>
            <p className="text-base text-[#9B9DA6] leading-relaxed max-w-md">
              Respostas diretas sobre prazos, pagamento, funcionamento no celular e suporte após a
              publicação do seu site.
            </p>

            <div className="pt-2">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E5BE67] hover:text-[#EFD085] transition-colors py-2"
              >
                <span>Ainda tem alguma dúvida? Fale comigo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left min-h-[56px] group focus-visible:outline-[#E5BE67]"
                    >
                      <span
                        className={`font-display text-base sm:text-lg font-bold transition-colors ${
                          isOpen
                            ? "text-[#E5BE67]"
                            : "text-[#F6F4EF] group-hover:text-[#E5BE67]"
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-[#E5BE67]"
                            : "text-[#9B9DA6] group-hover:text-[#F6F4EF]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-4 text-sm sm:text-base text-[#B9BAC2] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
