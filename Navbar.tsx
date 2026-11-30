import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CONFIG } from "../config";

const NAV_LINKS = [
  { href: "#portfolio", label: "Projetos" },
  { href: "#processo", label: "Processo" },
  { href: "#servicos", label: "Serviços" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#sobre", label: "Sobre" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#E5BE67] origin-left z-[60] pointer-events-none transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "bg-[#0C0D10]/92 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#topo"
            onClick={handleNavClick}
            className="font-display text-base sm:text-lg font-extrabold tracking-wide text-[#F6F4EF] whitespace-nowrap shrink-0 py-2"
          >
            {CONFIG.brand}
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#9B9DA6] hover:text-[#F6F4EF] transition-colors whitespace-nowrap shrink-0 py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contato"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E5BE67] hover:bg-[#EFD085] px-4 py-2 text-xs sm:text-sm font-bold tracking-wide text-[#0C0D10] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Orçamento</span>
              <ArrowUpRight className="w-3.5 h-3.5 hidden sm:inline" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/[0.12] bg-[#14161B] text-[#F6F4EF] active:scale-[0.96] transition-transform"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 top-16 z-40 md:hidden flex flex-col justify-between bg-[#0C0D10]/98 backdrop-blur-xl px-5 pt-6 pb-8 overflow-y-auto"
        >
          <nav className="flex flex-col divide-y divide-white/[0.08]" aria-label="Menu mobile">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex items-center justify-between min-h-[56px] py-4 text-xl font-display font-bold text-[#F6F4EF] active:text-[#E5BE67] transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs font-mono tabular-nums text-[#E5BE67]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-4 border-t border-white/[0.08]">
            <p className="text-sm text-[#9B9DA6]">
              Quer um site profissional para destacar sua empresa?
            </p>
            <a
              href="#contato"
              onClick={handleNavClick}
              className="flex items-center justify-center gap-2 w-full min-h-[52px] rounded-full bg-[#E5BE67] px-6 py-3.5 text-sm font-bold tracking-wider uppercase text-[#0C0D10] active:scale-[0.98] transition-transform"
            >
              <span>Solicitar orçamento</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
