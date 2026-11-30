import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../config";
import { ScrollIcon, ScrollReveal } from "./ScrollReveal";

const SITE_TYPES = [
  "Landing Page",
  "Site Institucional",
  "Catálogo / Vitrine",
  "Ainda não sei — quero recomendação",
];

interface QuoteSectionProps {
  preselectedReference?: string | null;
  preselectedType?: string | null;
}

export function QuoteSection({
  preselectedReference,
  preselectedType,
}: QuoteSectionProps) {
  const [siteType, setSiteType] = useState(SITE_TYPES[0]);
  const [businessName, setBusinessName] = useState("");
  const [goal, setGoal] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedReference) {
      setGoal((prev) =>
        prev.trim()
          ? prev
          : `Gostei do projeto ${preselectedReference} e quero algo nesse nível para minha empresa.`
      );
    }
  }, [preselectedReference]);

  useEffect(() => {
    if (preselectedType && SITE_TYPES.includes(preselectedType)) {
      setSiteType(preselectedType);
    }
  }, [preselectedType]);

  const buildMessage = () => {
    const parts = [
      `Olá Artur! Conheci seu portfólio e gostaria de solicitar um orçamento.`,
      `Formato de interesse: ${siteType}.`,
    ];
    if (businessName.trim()) {
      parts.push(`Empresa/Segmento: ${businessName.trim()}.`);
    }
    if (goal.trim()) {
      parts.push(`Objetivo: ${goal.trim()}`);
    }
    return parts.join(" ");
  };

  const message = buildMessage();
  const whatsappHref = getWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contato"
      className="relative py-16 sm:py-24 lg:py-32 border-t border-white/[0.08] overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[340px] sm:w-[680px] h-[300px] rounded-full blur-3xl opacity-50"
        style={{
          background: "radial-gradient(circle, rgba(229,190,103,0.14), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-start">
          <ScrollReveal className="space-y-5">
            <div className="flex items-center gap-3">
              <ScrollIcon>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#14161B] border border-white/[0.08] text-[#E5BE67]">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </ScrollIcon>
              <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6]">
                08 · Orçamento rápido
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
              Vamos tirar o seu{" "}
              <span className="text-[#E5BE67]">novo site</span> do papel?
            </h2>
            <p className="text-base sm:text-lg text-[#9B9DA6] leading-relaxed max-w-lg">
              Escolha o formato que mais combina com o seu momento, conte em uma frase o que você
              precisa e envie direto pelo WhatsApp sem complicação.
            </p>

            <div className="pt-2 space-y-2 text-sm text-[#C3C3CA]">
              <p>Atendimento direto com quem desenvolve o projeto</p>
              <p className="text-[#9B9DA6]">
                Layout exclusivo · Adaptado para celular · Pronto para receber clientes
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="rounded-2xl bg-[#14161B] border border-white/[0.09] p-5 sm:p-8 space-y-6">
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#9B9DA6]">
                1. O que você precisa?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SITE_TYPES.map((type) => {
                  const active = siteType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSiteType(type)}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all ${
                        active
                          ? "bg-[#1B1E25] border-[#E5BE67] text-[#F6F4EF]"
                          : "bg-[#0C0D10] border-white/[0.08] text-[#9B9DA6] hover:text-[#F6F4EF]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="business-input"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#9B9DA6] mb-2"
                >
                  2. Nome da empresa ou segmento (opcional)
                </label>
                <input
                  id="business-input"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Ex.: Clínica Viva Bem, Loja de Móveis..."
                  className="w-full min-h-[46px] rounded-xl bg-[#0C0D10] border border-white/[0.1] px-4 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#9B9DA6]/60 focus:border-[#E5BE67] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="goal-input"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#9B9DA6] mb-2"
                >
                  3. O que você gostaria de destacar no site? (opcional)
                </label>
                <textarea
                  id="goal-input"
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Ex.: Mostrar nossos serviços e direcionar clientes para o WhatsApp..."
                  className="w-full rounded-xl bg-[#0C0D10] border border-white/[0.1] px-4 py-3 text-sm text-[#F6F4EF] placeholder:text-[#9B9DA6]/60 focus:border-[#E5BE67] focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5BE67] hover:bg-[#EFD085] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0C0D10] min-h-[50px] flex-1 active:scale-[0.98] transition-all"
              >
                <span>Enviar no WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F4EF] min-h-[50px] hover:border-[#E5BE67] hover:text-[#E5BE67] active:scale-[0.98] transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#E5BE67]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
