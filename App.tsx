import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  Compass,
  Layout,
  MessageSquareText,
  MousePointerClick,
  Palette,
  PenTool,
  Rocket,
  ScanSearch,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { FaqSection } from "./components/FaqSection";
import { HeroShowcase } from "./components/HeroShowcase";
import { Navbar } from "./components/Navbar";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectModal } from "./components/ProjectModal";
import { QuoteSection } from "./components/QuoteSection";
import { ScrollIcon, ScrollReveal } from "./components/ScrollReveal";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CONFIG, getWhatsAppUrl } from "./config";
import {
  FEATURES,
  PROCESS_STEPS,
  PROJECT_FILTERS,
  PROJECTS,
  SERVICES,
  type FeatureItem,
  type ProjectCategory,
  type ProjectItem,
} from "./data/portfolio";

function FeatureIcon({ icon }: { icon: FeatureItem["icon"] }) {
  const cls = "w-7 h-7 text-[#E5BE67]";
  switch (icon) {
    case "palette":
      return <Palette className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "layout":
      return <Layout className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "search":
      return <ScanSearch className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

function ProcessIcon({ index }: { index: number }) {
  const cls = "w-5 h-5 text-[#E5BE67]";
  if (index === 0) return <MessageSquareText className={cls} strokeWidth={1.7} aria-hidden="true" />;
  if (index === 1) return <PenTool className={cls} strokeWidth={1.7} aria-hidden="true" />;
  return <Rocket className={cls} strokeWidth={1.7} aria-hidden="true" />;
}

function ServiceIcon({ index }: { index: number }) {
  const cls = "w-6 h-6 text-[#E5BE67]";
  if (index === 0) return <MousePointerClick className={cls} strokeWidth={1.6} aria-hidden="true" />;
  if (index === 1) return <Building2 className={cls} strokeWidth={1.6} aria-hidden="true" />;
  if (index === 2) return <ShoppingBag className={cls} strokeWidth={1.6} aria-hidden="true" />;
  return <Smartphone className={cls} strokeWidth={1.6} aria-hidden="true" />;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [quoteReference, setQuoteReference] = useState<string | null>(null);
  const [quoteType, setQuoteType] = useState<string | null>(null);

  const whatsappUrl = getWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleRequestSimilar = (projectTitle: string) => {
    setQuoteReference(projectTitle);
    const el = document.getElementById("contato");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleChooseStructure = (selectedType: string) => {
    setQuoteType(selectedType);
    const el = document.getElementById("contato");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0C0D10] text-[#F6F4EF] selection:bg-[#E5BE67] selection:text-[#0C0D10]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-[#E5BE67] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0C0D10]"
        >
          Pular para o conteúdo
        </a>

        <Navbar />

        <main id="main">
          {/* HERO */}
          <section
            id="topo"
            className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-x-clip"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage: "radial-gradient(ellipse at 70% 40%, #000 10%, transparent 72%)",
                WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, #000 10%, transparent 72%)",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-8 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full blur-3xl opacity-55"
              style={{
                background: "radial-gradient(circle, rgba(229,190,103,0.16), transparent 65%)",
              }}
            />

            <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
                <div className="space-y-6">
                  <p className="text-xs sm:text-sm tracking-[0.16em] uppercase text-[#9B9DA6]">
                    Web design · Landing pages · Sites para empresas
                  </p>

                  <h1 className="font-display text-[clamp(2.1rem,6.8vw,4.35rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-[#F6F4EF]">
                    Sites que fazem o cliente{" "}
                    <span className="text-[#E5BE67]">confiar e escolher</span> a sua empresa.
                  </h1>

                  <p className="text-base sm:text-lg text-[#9B9DA6] max-w-xl leading-relaxed">
                    Desenvolvo sites e landing pages sob medida para valorizar o seu trabalho,
                    passar credibilidade no primeiro clique e gerar novos contatos pelo WhatsApp.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                    <a
                      href="#portfolio"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E5BE67] hover:bg-[#EFD085] px-7 py-4 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0C0D10] min-h-[48px] w-full sm:w-auto hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                    >
                      <span>Ver sites criados</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#contato"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-7 py-4 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F6F4EF] min-h-[48px] w-full sm:w-auto hover:border-[#E5BE67] hover:text-[#E5BE67] active:scale-[0.98] transition-all"
                    >
                      <span>Solicitar orçamento</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="w-full">
                  <HeroShowcase onChooseStructure={handleChooseStructure} />
                </div>
              </div>

              {/* 4-Column Value Strip below the hero split */}
              <div className="mt-12 sm:mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                <ScrollReveal delay={0}>
                  <ScrollIcon delay={0.05} className="mb-2.5">
                    <Palette className="w-5 h-5 text-[#E5BE67]" strokeWidth={1.7} aria-hidden="true" />
                  </ScrollIcon>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#F6F4EF]">
                    Design sob medida
                  </p>
                  <p className="text-xs sm:text-sm text-[#9B9DA6] mt-1">
                    Visual exclusivo para destacar sua marca da concorrência
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.07}>
                  <ScrollIcon delay={0.12} className="mb-2.5">
                    <Smartphone className="w-5 h-5 text-[#E5BE67]" strokeWidth={1.7} aria-hidden="true" />
                  </ScrollIcon>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#F6F4EF]">
                    100% Adaptado ao celular
                  </p>
                  <p className="text-xs sm:text-sm text-[#9B9DA6] mt-1">
                    Navegação confortável no smartphone, tablet e computador
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.14}>
                  <ScrollIcon delay={0.19} className="mb-2.5">
                    <TrendingUp className="w-5 h-5 text-[#E5BE67]" strokeWidth={1.7} aria-hidden="true" />
                  </ScrollIcon>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#F6F4EF]">
                    Foco em conversão
                  </p>
                  <p className="text-xs sm:text-sm text-[#9B9DA6] mt-1">
                    Estrutura clara que conduz o visitante até o contato
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.21}>
                  <ScrollIcon delay={0.26} className="mb-2.5">
                    <Rocket className="w-5 h-5 text-[#E5BE67]" strokeWidth={1.7} aria-hidden="true" />
                  </ScrollIcon>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#F6F4EF]">
                    Entrega acompanhada
                  </p>
                  <p className="text-xs sm:text-sm text-[#9B9DA6] mt-1">
                    Atendimento direto do briefing inicial até o site no ar
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* PORTFOLIO */}
          <section id="portfolio" className="py-16 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
                    01 · Portfólio
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
                    Projetos reais em <span className="text-[#E5BE67]">diferentes segmentos</span>
                  </h2>
                </div>

                {/* Functional Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filtrar projetos por segmento"
                  className="flex flex-wrap gap-2"
                >
                  {PROJECT_FILTERS.map((filter) => {
                    const isActive = activeFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(filter.id)}
                        className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                          isActive
                            ? "bg-[#E5BE67] text-[#0C0D10] font-bold"
                            : "bg-[#14161B] text-[#9B9DA6] border border-white/[0.08] hover:text-[#F6F4EF]"
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {filteredProjects.map((project, idx) => (
                  <ScrollReveal key={project.id} delay={(idx % 2) * 0.08}>
                    <ProjectCard
                      project={project}
                      onInspect={setSelectedProject}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* DEPOIMENTOS DE CLIENTES */}
          <TestimonialsSection />

          {/* PROCESSO */}
          <section
            id="processo"
            className="py-16 sm:py-24 lg:py-28 bg-[#14161B] border-y border-white/[0.08]"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="mb-10 sm:mb-14 max-w-2xl">
                <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
                  03 · Como funciona
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
                  Do primeiro contato ao seu site{" "}
                  <span className="text-[#E5BE67]">pronto no ar.</span>
                </h2>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {PROCESS_STEPS.map((step, idx) => (
                  <ScrollReveal
                    key={step.number}
                    delay={idx * 0.1}
                    className="rounded-2xl bg-[#0C0D10] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono tabular-nums text-xs tracking-[0.2em] text-[#E5BE67] font-semibold">
                          Etapa {step.number}
                        </span>
                        <ScrollIcon delay={0.12 + idx * 0.1}>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#14161B] border border-white/[0.08]">
                            <ProcessIcon index={idx} />
                          </span>
                        </ScrollIcon>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F6F4EF] mt-4 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#9B9DA6] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* SERVIÇOS */}
          <section id="servicos" className="py-16 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="mb-10 sm:mb-14">
                <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
                  04 · Soluções
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
                  Qual formato faz mais sentido para o{" "}
                  <span className="text-[#E5BE67]">seu negócio?</span>
                </h2>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08]">
                {SERVICES.map((service, idx) => (
                  <ScrollReveal
                    key={service.number}
                    delay={idx * 0.08}
                    className={`py-8 sm:p-7 lg:py-9 lg:px-7 border-b border-white/[0.08] lg:border-b-0 ${
                      idx < SERVICES.length - 1 ? "lg:border-r lg:border-white/[0.08]" : ""
                    } ${idx % 2 === 0 ? "sm:border-r sm:border-white/[0.08]" : "sm:border-r-0"} ${
                      idx === 0 ? "lg:pl-0" : ""
                    } flex flex-col justify-between gap-6`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono tabular-nums text-xs tracking-[0.2em] text-[#E5BE67]">
                          {service.number}
                        </span>
                        <ScrollIcon delay={0.1 + idx * 0.09}>
                          <ServiceIcon index={idx} />
                        </ScrollIcon>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#F6F4EF] mt-5 mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#E5BE67]/90 mb-3">
                        {service.idealFor}
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#9B9DA6] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <a
                      href="#contato"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F6F4EF] hover:text-[#E5BE67] transition-colors py-2"
                    >
                      <span>Solicitar este formato</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* DIFERENCIAIS */}
          <section
            id="diferenciais"
            className="py-16 sm:py-24 lg:py-28 border-t border-white/[0.08]"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <ScrollReveal className="mb-10 sm:mb-14">
                <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
                  05 · Por que investir em um site próprio
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
                  Seu projeto não precisa ser mais um{" "}
                  <span className="text-[#E5BE67]">site genérico.</span>
                </h2>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {FEATURES.map((feat, idx) => (
                  <ScrollReveal
                    key={feat.id}
                    delay={(idx % 3) * 0.08}
                    className="rounded-2xl bg-[#14161B] border border-white/[0.08] p-6 sm:p-8 hover:border-[#E5BE67]/40 transition-colors group"
                  >
                    <ScrollIcon
                      delay={0.08 + (idx % 3) * 0.08}
                      className="mb-5 w-12 h-12 rounded-xl bg-[#0C0D10] border border-white/[0.08] items-center justify-center group-hover:border-[#E5BE67]/45 transition-colors"
                    >
                      <FeatureIcon icon={feat.icon} />
                    </ScrollIcon>
                    <h3 className="font-display text-lg font-bold text-[#F6F4EF] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#9B9DA6]">{feat.description}</p>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* PERGUNTAS FREQUENTES */}
          <FaqSection />

          {/* SOBRE */}
          <section
            id="sobre"
            className="py-16 sm:py-24 lg:py-28 bg-[#14161B] border-t border-white/[0.08]"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                <ScrollReveal>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#9B9DA6] mb-3">
                    07 · Sobre mim
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.04]">
                    Criatividade, estratégia e{" "}
                    <span className="text-[#E5BE67]">compromisso com resultado.</span>
                  </h2>
                </ScrollReveal>

                <ScrollReveal
                  delay={0.1}
                  className="space-y-5 text-base sm:text-lg text-[#C3C3CA] leading-relaxed max-w-prose"
                >
                  <p>
                    Sou Artur Silva, desenvolvedor focado em criação de sites e landing pages
                    profissionais para empresas e negócios locais que querem se apresentar melhor na
                    internet.
                  </p>
                  <p>
                    Cada projeto é pensado a partir da identidade da sua marca, do comportamento de
                    quem acessa pelo celular e do objetivo comercial que você deseja alcançar.
                  </p>
                  <p>
                    Acredito que um bom site precisa ir além da estética: ele deve transmitir
                    confiança imediata, explicar seu valor com clareza e facilitar o contato com
                    novos clientes.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* ORÇAMENTO INTERATIVO & CONTATO */}
          <QuoteSection
            preselectedReference={quoteReference}
            preselectedType={quoteType}
          />
        </main>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.08] pt-14 pb-10 bg-[#0C0D10]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr] gap-10">
              <div className="sm:col-span-2 md:col-span-1">
                <a
                  href="#topo"
                  className="font-display text-lg font-extrabold tracking-wide text-[#F6F4EF] inline-block py-1"
                >
                  {CONFIG.brand}
                </a>
                <p className="text-sm text-[#9B9DA6] mt-3 max-w-xs">
                  Criação de sites institucionais, vitrines digitais e landing pages profissionais.
                </p>
              </div>

              <div>
                <h4 className="text-xs tracking-[0.2em] uppercase text-[#9B9DA6] font-semibold mb-4">
                  Projetos
                </h4>
                <ul className="space-y-1">
                  {PROJECTS.map((p) => (
                    <li key={p.id}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[40px] text-sm text-[#C3C3CA] hover:text-[#E5BE67] transition-colors"
                      >
                        {p.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs tracking-[0.2em] uppercase text-[#9B9DA6] font-semibold mb-4">
                  Contato
                </h4>
                <ul className="space-y-1">
                  <li>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[40px] text-sm text-[#C3C3CA] hover:text-[#E5BE67] transition-colors"
                    >
                      WhatsApp
                    </a>
                  </li>
                  {CONFIG.instagram && (
                    <li>
                      <a
                        href={CONFIG.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[40px] text-sm text-[#C3C3CA] hover:text-[#E5BE67] transition-colors"
                      >
                        Instagram
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <p className="text-center text-xs text-[#9B9DA6] mt-14 pt-6 border-t border-white/[0.06]">
              © {currentYear} {CONFIG.brand}. Todos os direitos reservados.
            </p>
          </div>
        </footer>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestSimilar={handleRequestSimilar}
        />
      </div>
    </MotionConfig>
  );
}
