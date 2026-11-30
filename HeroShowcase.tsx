import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, LayoutGrid, MessageSquare } from "lucide-react";

interface StructureOption {
  id: string;
  tabLabel: string;
  quoteType: string;
  headline: string;
  summary: string;
  pillars: string[];
  ctaPreview: string;
}

const STRUCTURES: StructureOption[] = [
  {
    id: "autoridade",
    tabLabel: "Autoridade",
    quoteType: "Site Institucional",
    headline: "Posicionamento claro nos primeiros 3 segundos",
    summary:
      "Ideal para empresas e prestadores de serviço que querem transmitir confiança imediata e justificar o valor do trabalho.",
    pillars: [
      "Proposta de valor objetiva logo na abertura",
      "Serviços apresentados sem textos confusos",
      "Depoimentos e portfólio para gerar credibilidade",
    ],
    ctaPreview: "Solicitar proposta personalizada",
  },
  {
    id: "catalogo",
    tabLabel: "Catálogo",
    quoteType: "Catálogo / Vitrine",
    headline: "Seus produtos organizados para decisão rápida",
    summary:
      "Pensado para lojas, showrooms e marcas que precisam mostrar linhas de produtos com leveza no celular.",
    pillars: [
      "Categorias fáceis de navegar com o polegar",
      "Destaques visuais que valorizam o acabamento",
      "Pedido ou orçamento direto pelo WhatsApp",
    ],
    ctaPreview: "Consultar disponibilidade no WhatsApp",
  },
  {
    id: "captacao",
    tabLabel: "Captação",
    quoteType: "Landing Page",
    headline: "Do clique no anúncio direto para o seu WhatsApp",
    summary:
      "Estrutura enxuta e persuasiva para campanhas de tráfego pago, lançamentos e agendamentos rápidos.",
    pillars: [
      "Foco total em uma única ação do visitante",
      "Quebra de objeções com perguntas frequentes",
      "Carregamento leve em conexões móveis 4G",
    ],
    ctaPreview: "Agendar atendimento agora",
  },
];

interface HeroShowcaseProps {
  onChooseStructure: (quoteType: string) => void;
}

export function HeroShowcase({ onChooseStructure }: HeroShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(STRUCTURES[0].id);
  const current = STRUCTURES.find((s) => s.id === activeId) ?? STRUCTURES[0];

  return (
    <div className="w-full max-w-[560px] mx-auto rounded-2xl bg-[#14161B] border border-white/[0.09] p-5 sm:p-7 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.85)] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#E5BE67] font-semibold">
            Arquitetura de resultado
          </p>
          <p className="font-display text-base sm:text-lg font-bold text-[#F6F4EF] mt-0.5">
            O que não pode faltar no seu site
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Explorar estruturas de site"
          className="inline-grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0C0D10] border border-white/[0.08] w-full sm:w-auto"
        >
          {STRUCTURES.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#E5BE67] text-[#0C0D10]"
                    : "text-[#9B9DA6] hover:text-[#F6F4EF]"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Structural Blueprint Preview */}
      <div className="rounded-xl bg-[#0C0D10] border border-white/[0.07] p-4 sm:p-5 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <span className="text-[11px] tracking-[0.14em] uppercase text-[#9B9DA6]">
              {current.quoteType}
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#F6F4EF] leading-snug">
              {current.headline}
            </h2>
          </div>
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14161B] border border-white/[0.08] text-[#E5BE67] shrink-0">
            {current.id === "autoridade" && <Layers className="w-4 h-4" aria-hidden="true" />}
            {current.id === "catalogo" && <LayoutGrid className="w-4 h-4" aria-hidden="true" />}
            {current.id === "captacao" && <MessageSquare className="w-4 h-4" aria-hidden="true" />}
          </span>
        </div>

        <p className="text-sm text-[#9B9DA6] leading-relaxed">{current.summary}</p>

        <ul className="space-y-2.5 pt-1">
          {current.pillars.map((pillar) => (
            <li
              key={pillar}
              className="flex items-start gap-2.5 text-sm text-[#E5E3DD]"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#E5BE67] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{pillar}</span>
            </li>
          ))}
        </ul>

        {/* Simulated Conversion Bar */}
        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
          <span className="text-xs text-[#9B9DA6]">Chamada principal do site</span>
          <span className="text-xs font-semibold text-[#E5BE67] truncate">
            {current.ctaPreview}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs text-[#9B9DA6]">
          Adaptado para celular e computador
        </span>

        <button
          type="button"
          onClick={() => onChooseStructure(current.quoteType)}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5BE67]/50 bg-[#1B1E25] hover:bg-[#E5BE67] hover:text-[#0C0D10] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E5BE67] min-h-[44px] w-full sm:w-auto transition-colors"
        >
          <span>Quero essa estrutura</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
