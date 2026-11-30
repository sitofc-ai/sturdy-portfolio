/* ===== CONFIGURAÇÃO — edite aqui ===== */
export const CONFIG = {
  brand: "Artur Silva",
  whatsapp: "", // ex.: "5591999999999" (código do país + DDD + número)
  instagram: "", // ex.: "https://instagram.com/seuusuario" (vazio = oculto)
  message:
    "Olá! Conheci seu portfólio e gostaria de conversar sobre a criação de um site para meu negócio.",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = CONFIG.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(customMessage || CONFIG.message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}
