export type ProjectCategory = "all" | "institucional" | "vendas" | "local";

export interface ProjectItem {
  id: string;
  number: string;
  category: Exclude<ProjectCategory, "all">;
  segment: string;
  title: string;
  objective: string;
  description: string;
  url: string;
  displayUrl: string;
  image: string;
  imageAlt: string;
  fallbackGradient: string;
  fallbackTag: string;
  fallbackHeadline: string;
  fallbackSub: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  idealFor: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "palette" | "compass" | "smartphone" | "layout" | "trending" | "search";
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Todos os projetos" },
  { id: "institucional", label: "Marcas e Serviços" },
  { id: "vendas", label: "Catálogo e Produtos" },
  { id: "local", label: "Negócios Locais" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eight",
    number: "01",
    category: "institucional",
    segment: "Publicidade e comunicação",
    title: "Eight Publicidade",
    objective: "Posicionar a agência com autoridade e gerar pedidos de orçamento",
    description:
      "Site institucional criado para transmitir posicionamento premium, apresentar serviços de estratégia e audiovisual de forma clara e conduzir empresas interessadas direto para o orçamento.",
    url: "https://eightpublicidade.ai.studio/",
    displayUrl: "eightpublicidade.ai.studio",
    image: "/assets/aistudio/eight_81c464d2.jpg",
    imageAlt: "Prévia do site Eight Publicidade",
    fallbackGradient: "from-[#12101d] to-[#1e1933]",
    fallbackTag: "eight PUBLICIDADE",
    fallbackHeadline: "Transformamos visão em marcas memoráveis",
    fallbackSub: "Estratégia. Criatividade. Impacto.",
    highlights: ["Identidade visual", "Apresentação de serviços", "Captação de orçamentos"],
  },
  {
    id: "n2",
    number: "02",
    category: "local",
    segment: "Academia e centro de treinamento",
    title: "N2 Calistenia",
    objective: "Atrair novos alunos e facilitar o agendamento de aulas experimentais",
    description:
      "Landing page energética para centro de treinamento especializado em calistenia, destacando modalidades, proposta esportiva e chamadas diretas para agendar uma aula.",
    url: "https://n2calistenia.ai.studio/",
    displayUrl: "n2calistenia.ai.studio",
    image: "/assets/aistudio/n2_1bb2c0bb.jpg",
    imageAlt: "Prévia do site N2 Calistenia",
    fallbackGradient: "from-[#0d0d0d] to-[#232326]",
    fallbackTag: "N2 CALISTENIA",
    fallbackHeadline: "Domine o seu próprio peso",
    fallbackSub: "Força e controle corporal",
    highlights: ["Visual esportivo de alto impacto", "Estrutura orientada à conversão"],
  },
  {
    id: "haya",
    number: "03",
    category: "vendas",
    segment: "Perfumaria e comércio de decants",
    title: "Haya Decants",
    objective: "Apresentar fragrâncias com sofisticação e simplificar o pedido",
    description:
      "Página comercial elegante para loja de perfumaria, organizada para valorizar cada fragrância do catálogo, explicar os tamanhos disponíveis e tornar a compra intuitiva pelo celular.",
    url: "https://sites.google.com/view/hayadecants/haya-decants",
    displayUrl: "hayadecants.com.br",
    image: "/assets/aistudio/haya_65a75e02.jpg",
    imageAlt: "Prévia do site Haya Decants",
    fallbackGradient: "from-[#1c1610] to-[#3a2c18]",
    fallbackTag: "HAYA DECANTS",
    fallbackHeadline: "Perfumaria selecionada",
    fallbackSub: "Catálogo organizado",
    highlights: ["Catálogo organizado", "Estética editorial", "Experiência de compra"],
  },
  {
    id: "casa",
    number: "04",
    category: "vendas",
    segment: "Móveis planejados e decoração",
    title: "Casa Brasileira",
    objective: "Valorizar projetos sob medida e gerar atendimentos pelo WhatsApp",
    description:
      "Vitrine digital desenvolvida para destacar o padrão de acabamento, os ambientes planejados e os diferenciais da marca, conectando clientes da região diretamente ao atendimento.",
    url: "https://sites.google.com/view/casa-brasileira-ananindeua/casa-brasileira",
    displayUrl: "casabrasileira.com.br",
    image: "/assets/aistudio/casa_90429ad3.jpg",
    imageAlt: "Prévia do site Casa Brasileira",
    fallbackGradient: "from-[#16130f] to-[#33291f]",
    fallbackTag: "CASA BRASILEIRA",
    fallbackHeadline: "Móveis e decoração",
    fallbackSub: "Projetos sob medida",
    highlights: ["Apresentação de ambientes", "Atendimento direto no WhatsApp"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Alinhamento e estratégia",
    description:
      "Conversamos sobre o seu negócio, público e objetivo para definir exatamente o que o site precisa comunicar.",
  },
  {
    number: "02",
    title: "Design e construção",
    description:
      "Crio o layout sob medida com identidade visual profissional, textos claros e adaptação completa para celular e computador.",
  },
  {
    number: "03",
    title: "Revisão e entrega",
    description:
      "Você acompanha, aprova os detalhes e recebe o site pronto para divulgar nas redes sociais, anúncios e Google.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Landing Pages",
    idealFor: "Ideal para campanhas, serviços e captação rápida no WhatsApp",
    description:
      "Páginas diretas e persuasivas criadas para transformar visitantes em contatos e pedidos de orçamento.",
  },
  {
    number: "02",
    title: "Sites Institucionais",
    idealFor: "Ideal para empresas que querem transmitir credibilidade imediata",
    description:
      "Apresentação completa da sua marca, história, serviços e diferenciais com visual moderno e confiável.",
  },
  {
    number: "03",
    title: "Vitrines e Catálogos",
    idealFor: "Ideal para lojas, showrooms e marcas com portfólio de produtos",
    description:
      "Organização visual dos seus produtos ou ambientes para facilitar a escolha e acelerar o atendimento.",
  },
  {
    number: "04",
    title: "Adaptação Mobile",
    idealFor: "Padrão obrigatório em todos os projetos entregues",
    description:
      "Experiência fluida no celular, tablet e computador, pensada para quem navega e decide com o polegar.",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "custom",
    title: "Design sob medida",
    description: "Visual pensado para a realidade e o posicionamento da sua marca.",
    icon: "palette",
  },
  {
    id: "navigation",
    title: "Leitura rápida e clara",
    description: "Seu cliente entende o que você faz nos primeiros segundos.",
    icon: "compass",
  },
  {
    id: "responsive",
    title: "Perfeito no celular",
    description: "Layout adaptado para a maior parte dos acessos hoje em dia.",
    icon: "smartphone",
  },
  {
    id: "visual",
    title: "Imagem que gera confiança",
    description: "Estética profissional que valoriza o preço do seu serviço.",
    icon: "layout",
  },
  {
    id: "conversion",
    title: "Caminho direto ao WhatsApp",
    description: "Botões estratégicos para facilitar o contato do cliente.",
    icon: "trending",
  },
  {
    id: "details",
    title: "Cuidado em cada detalhe",
    description: "Acabamento limpo, rápido e sem elementos que distraem.",
    icon: "search",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "prazo",
    question: "Qual é o prazo de entrega do site?",
    answer:
      "Em média, uma landing page fica pronta entre 5 e 10 dias úteis após o alinhamento inicial e envio das informações da sua empresa. Sites institucionais completos ou catálogos maiores levam de 10 a 15 dias úteis, sempre com acompanhamento de cada etapa.",
  },
  {
    id: "pagamento",
    question: "Quais são as formas de pagamento?",
    answer:
      "O pagamento pode ser feito via Pix, transferência ou cartão de crédito. Geralmente trabalhamos com 50% de entrada para iniciar o projeto e 50% na entrega final após a sua aprovação.",
  },
  {
    id: "suporte",
    question: "Como funciona o suporte após a entrega?",
    answer:
      "Após a publicação, você conta com suporte incluído para ajustes finos, dúvidas de uso e orientações de atualização. Se precisar de novas páginas, mudanças frequentes ou manutenção contínua no futuro, também oferecemos planos sob demanda.",
  },
  {
    id: "celular",
    question: "O site já vem adaptado para celular?",
    answer:
      "Sim. Todo projeto é construído pensando primeiro em quem acessa pelo smartphone, garantindo leitura confortável, carregamento rápido e botões fáceis de clicar tanto no celular quanto em tablets e computadores.",
  },
  {
    id: "dominio",
    question: "Preciso já ter domínio e hospedagem contratados?",
    answer:
      "Não precisa se preocupar com a parte técnica. Caso ainda não tenha domínio (ex.: suaempresa.com.br) ou hospedagem, eu oriento e ajudo você a escolher e configurar tudo no seu nome.",
  },
  {
    id: "conteudo",
    question: "E se eu ainda não tiver os textos ou fotos prontos?",
    answer:
      "Sem problemas. Durante o briefing inicial, organizamos juntos a estrutura das informações e eu ajudo a refinar os textos comerciais para que fiquem claros, objetivos e persuasivos para o seu cliente.",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-eight",
    name: "Rafael Mendes",
    role: "Diretor Criativo",
    company: "Eight Publicidade",
    quote:
      "O site elevou imediatamente a percepção da nossa agência. Hoje enviamos o link nas propostas comerciais e os clientes já chegam entendendo nosso posicionamento.",
  },
  {
    id: "t-n2",
    name: "Bruno Teixeira",
    role: "Fundador e Treinador",
    company: "N2 Calistenia",
    quote:
      "Precisávamos de uma página direta que convertesse visitantes do Instagram em aulas experimentais. O visual ficou forte e os contatos no WhatsApp aumentaram já na primeira semana.",
  },
  {
    id: "t-haya",
    name: "Camila Nogueira",
    role: "Proprietária",
    company: "Haya Decants",
    quote:
      "Antes os clientes ficavam perdidos para escolher as fragrâncias. Com o catálogo organizado e fácil de navegar pelo celular, o atendimento ficou muito mais rápido.",
  },
  {
    id: "t-casa",
    name: "Eduardo Vasconcelos",
    role: "Sócio-Diretor",
    company: "Casa Brasileira",
    quote:
      "Ficamos impressionados com o cuidado em cada detalhe. O site traduziu o padrão dos nossos móveis planejados e trouxe muito mais confiança para quem solicita orçamento.",
  },
];
