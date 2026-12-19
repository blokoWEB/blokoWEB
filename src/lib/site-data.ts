// Entidade legal que explora a marca comercial BLOKO — usada nas páginas legais.
export const legalEntity = {
  name: "Blokoativo, Lda",
  nif: "517924153",
};

export const site = {
  name: "BLOKO",
  tagline: "Padel, Ginásio & Lounge",
  city: "Bragança, Portugal",
  address: "Rua Coronel Teófilo Morais 40, Bragança, Portugal 5300-427",
  phone: "+351 912 129 102",
  phoneHref: "tel:+351912129102",
  email: "geral@bloko.com.pt",
  playtomicUrl: "https://playtomic.com/clubs/bloko-padel-gym-lounge",
  whatsappUrl: "https://wa.me/351912129102",
  whatsappCommunityUrl: "https://chat.whatsapp.com/JuBRo7xgtpHEEe0ppVEwnZ",
  whatsappBookingUrl: "https://chat.whatsapp.com/KhClWNjP0ADAvngusFRjIH",
  navPadelBookingUrl: "https://wa.link/1aozcg",
  blokosAppUrl: "https://blokos.bloko.com.pt",
  instagramUrl: "https://www.instagram.com/bloko_padel.gym.lounge/",
  facebookUrl: "https://www.facebook.com/BLOKO.PADEL.GYM.LOUNGE/",
  youtubeUrl: "https://www.youtube.com/@bloko_padel_gym_longe",
  googleReviewsUrl: "https://share.google/jg9JifDamS9sg6t9P",
  googleReviewUrl: "https://g.page/r/Cfif2PXqJyVlEBM/review",
  hours: {
    ginasio: [
      { days: "Seg. a Sex.", time: "07h–13h e 14h–22h" },
      { days: "Sáb., Dom. e feriados", time: "9h30–13h e 15h–19h30" },
    ],
    padel: [
      { days: "Seg. a Sex.", time: "07h–13h e 14h–00h" },
      { days: "Sáb., Dom. e feriados", time: "9h30–13h e 15h–19h30" },
    ],
  },
};

export type NavLink = {
  href: string;
  label: string;
  /** `nested`: item que pertence ao item anterior do submenu (mostra-se recuado). */
  submenu: { href: string; label: string; nested?: boolean }[];
  icon?: string;
};

export const navLinks: NavLink[] = [
  {
    href: "/sobre",
    label: "Sobre",
    submenu: [
      { href: "/sobre/equipa", label: "Equipa" },
      { href: "/sobre/eventos", label: "Eventos" },
    ],
  },
  {
    href: "/ginasio",
    label: "Ginásio",
    submenu: [
      { href: "/aulas?categoria=ginasio", label: "Aulas de Ginásio" },
      { href: "/ginasio/precario", label: "Preçário" },
    ],
  },
  {
    href: "/padel",
    label: "Padel",
    submenu: [
      { href: "/padel/aula-experimental", label: "Aula Experimental" },
      { href: "/padel/aulas", label: "Aulas de Padel" },
      { href: "/academia", label: "Academia BLOKO" },
      { href: "/torneios", label: "Torneios" },
      { href: "/torneios/ii-torneio-social-mudda-domus", label: "II Torneio Social Mudda Domus", nested: true },
      { href: "/torneios/torneio-social-outubro-2026", label: "Torneio Carlsberg", nested: true },
      { href: "/ligas", label: "Ligas" },
      { href: "/ligas/corporativa", label: "Liga Corporativa", nested: true },
      { href: "/padel/precario", label: "Preçário" },
    ],
  },
  { href: "/patrocinadores", label: "Patrocinadores", submenu: [] },
  { href: "/contactos", label: "Contactos", submenu: [] },
  { href: "/blokos", label: "Blokos", submenu: [], icon: "/images/blokos-logo.png" },
];

export const classCategories = [
  { key: "ginasio", label: "Ginásio", blurb: "Aulas de grupo incluídas na mensalidade." },
  { key: "padel", label: "Padel", blurb: "Aulas avulsas para todos os níveis." },
  { key: "academia", label: "Academia Padel", blurb: "Turmas fixas de formação, por escalão etário." },
] as const;

export type ClassCategoryKey = (typeof classCategories)[number]["key"];

export const classTypes = [
  // Ginásio — aulas de grupo, incluídas na mensalidade
  {
    slug: "gap",
    category: "ginasio" as ClassCategoryKey,
    name: "GAP",
    full: "Glúteos, Abdominais e Pernas",
    description:
      "Treino de tonificação focado nos membros inferiores e core, com séries curtas e alta intensidade.",
    image: "/images/class-gap-real.jpg",
  },
  {
    slug: "abs",
    category: "ginasio" as ClassCategoryKey,
    name: "ABS",
    full: "Core & Abdominais",
    description: "Sessão focada no fortalecimento do core, postura e definição abdominal.",
    image: "/images/class-abs-stock.png",
  },
  {
    slug: "funcional",
    category: "ginasio" as ClassCategoryKey,
    name: "Funcional",
    full: "Treino Funcional",
    description:
      "Movimentos multiarticulares e funcionais para força, mobilidade e resistência geral.",
    image: "/images/class-funcional-real.jpg",
  },
  {
    slug: "hiit",
    category: "ginasio" as ClassCategoryKey,
    name: "HIIT",
    full: "High-Intensity Interval Training",
    description:
      "Treinos de alta intensidade e curta duração que alternam picos de esforço máximo com curtos períodos de descanso.",
    image: "/images/class-hiit-stock.avif",
  },
  // Padel — aulas avulsas, para todos os níveis
  {
    slug: "padel-iniciacao",
    category: "padel" as ClassCategoryKey,
    name: "Iniciação",
    full: "Aula de Padel — Iniciação",
    description: "Para quem está a começar: técnica de base, posicionamento e regras do jogo.",
    image: "/images/real-court-meususuper.jpg",
  },
  {
    slug: "padel-aperfeicoamento",
    category: "padel" as ClassCategoryKey,
    name: "Aperfeiçoamento",
    full: "Aula de Padel — Aperfeiçoamento",
    description: "Para jogadores com experiência que querem evoluir tática e tecnicamente.",
    image: "/images/real-court-ca.jpg",
  },
  // Academia — turmas fixas, por escalão etário
  {
    slug: "academia-sub12",
    category: "academia" as ClassCategoryKey,
    name: "Academia Sub-12",
    full: "Academia BLOKO — Sub-12",
    description: "Turma fixa para os mais jovens: técnica de base e competição adaptada.",
    image: "/images/real-academia-sub12.jpg",
  },
  {
    slug: "academia-sub16",
    category: "academia" as ClassCategoryKey,
    name: "Academia Sub-16",
    full: "Academia BLOKO — Sub-16",
    description: "Turma fixa de formação e competição para adolescentes.",
    image: "/images/real-academia-sub16.jpg",
  },
] as const;

export const padelFeatures = [
  "4 campos panorâmicos indoor",
  "Piso Mondo Supercourt",
  "Iluminação LED de competição",
  "Aluguer de equipamento no local",
  "Reservas via Playtomic",
  "Torneios semanais e ligas",
];

// Número aproximado de equipamentos de treino disponíveis no Ginásio.
export const gymEquipmentCount = 40;

// Preçário — Ginásio: mensalidade base
export const gymMembership = {
  inscricao: "15€",
  plans: [
    { name: "Acesso Livre", price: "34,60€", period: "/mês" },
    {
      name: "Off Peak",
      price: "25,95€",
      period: "/mês",
      note: "Diariamente das 7h às 17h",
    },
  ],
  trial: [
    { name: "Treino Único", price: "4,99€" },
    { name: "1 Semana Acesso Livre", price: "9,99€" },
    { name: "2 Semanas Acesso Livre", price: "19,98€" },
  ],
};

// Preçário — Ginásio: Pack Família
export const gymFamilyPack = [
  { members: "2 elementos", price: "29,95€", period: "/mês por pessoa" },
  { members: "3 elementos", price: "25,95€", period: "/mês por pessoa" },
];

// Preçário — Ginásio: Pack Fim-de-Semana
export const gymWeekendPack = {
  price: "13,95€",
  period: "/mês",
  note: "Oferta sexta-feira das 17h às 22h",
};

// Preçário — Pack Padel + Ginásio (combo)
export const padelGymComboPack = {
  price: "45,95€",
  period: "/mês",
  note: "Inclui 20€ Padel",
  inscricao: "15€",
};

// Preçário — Aulas de Grupo (para quem não tem mensalidade de ginásio)
export const groupClassPricing = {
  note: "10% de desconto para clientes de ginásio",
  tiers: [
    {
      label: "Clientes Externos",
      plans: [
        { freq: "1 aula avulso", price: "5€" },
        { freq: "2 aulas/semana", price: "24,95€/mês" },
        { freq: "3 aulas/semana", price: "29,95€/mês" },
      ],
    },
  ],
};

// Preçário — Academia (mensalidade recorrente)
export const academiaPricing = {
  founderDiscount: "10% de desconto para Sócios Fundadores",
  tiers: [
    {
      label: "Adultos",
      plans: [
        { freq: "1x semana", price: "55€/mês", aulas: "~4 a 5 aulas/mês" },
        { freq: "2x semana", price: "95€/mês", aulas: "~8 a 10 aulas/mês" },
      ],
    },
    {
      label: "Kids",
      plans: [
        { freq: "1x semana", price: "45€/mês", aulas: "~4 a 5 aulas/mês" },
        { freq: "2x semana", price: "80€/mês", aulas: "~8 a 10 aulas/mês" },
      ],
    },
  ],
};

// Condições e política de faltas da Academia BLOKO.
export const academiaPolicies = [
  "1º mês pago na inscrição; restantes até ao dia 6 de cada mês, na receção",
  "Penalização de 4€ por pagamento em atraso",
  "Compromisso mínimo de 1 mês por inscrição",
  "Aulas pessoais e não transmissíveis",
  "Faltas sem aviso não têm reposição; faltas justificadas podem ser repostas consoante disponibilidade",
  "Cancelamento com 24h de antecedência não desconta do pack de aulas",
  "Aulas canceladas pelo clube são creditadas na mensalidade seguinte",
];

// Preçário — Ginásio: Treino Personalizado (PT)
export const gymPersonalTraining = [
  {
    label: "Individuais",
    plans: [
      { freq: "1 treino/semana", price: "71€", sessoes: "~4 a 5 treinos/mês" },
      { freq: "2 treinos/semana", price: "134€", sessoes: "~8 a 10 treinos/mês" },
      { freq: "3 treinos/semana", price: "188€", sessoes: "~12 a 15 treinos/mês" },
    ],
  },
  {
    label: "2 Pessoas",
    plans: [
      { freq: "1 treino/semana", price: "53€", sessoes: "~4 a 5 treinos/mês" },
      { freq: "2 treinos/semana", price: "98€", sessoes: "~8 a 10 treinos/mês" },
      { freq: "3 treinos/semana", price: "139€", sessoes: "~12 a 15 treinos/mês" },
    ],
  },
  {
    label: "3 Pessoas",
    plans: [
      { freq: "1 treino/semana", price: "44€", sessoes: "~4 a 5 treinos/mês" },
      { freq: "2 treinos/semana", price: "80€", sessoes: "~8 a 10 treinos/mês" },
      { freq: "3 treinos/semana", price: "112€", sessoes: "~12 a 15 treinos/mês" },
    ],
  },
];

// Preçário — Padel: aluguer de campo
export const padelCourtPricing = {
  offPeakHours: "Segunda a sexta, das 07h às 17h",
  offPeak: [
    { duration: "1h", price: "4€ / pessoa" },
    { duration: "1h30", price: "6€ / pessoa" },
  ],
  peak: [
    { duration: "1h", price: "6€ / pessoa" },
    { duration: "1h30", price: "8,5€ / pessoa" },
  ],
  racketRental: [
    { model: "Nox", price: "1,5€ / raquete" },
    { model: "Quad", price: "3,5€ / raquete" },
  ],
};

// Preçário — Padel: aulas (Peak Hour / Off Peak, por nº de alunos)
export const padelLessonPricing = {
  founderDiscount: "10% de desconto para Sócios Fundadores",
  peak: [
    {
      group: "Individuais",
      plans: [
        { label: "1 aula", price: "39€" },
        { label: "5 aulas", price: "175€" },
        { label: "10 aulas", price: "310€" },
      ],
    },
    {
      group: "2 Alunos",
      plans: [
        { label: "1 aula", price: "24€" },
        { label: "5 aulas", price: "110€" },
        { label: "10 aulas", price: "190€" },
      ],
    },
    {
      group: "3 Alunos",
      plans: [
        { label: "1 aula", price: "19€" },
        { label: "5 aulas", price: "85€" },
        { label: "10 aulas", price: "150€" },
      ],
    },
    {
      group: "4 Alunos",
      plans: [
        { label: "1 aula", price: "16€" },
        { label: "5 aulas", price: "70€" },
        { label: "10 aulas", price: "125€" },
      ],
    },
  ],
  offPeak: [
    {
      group: "Individuais",
      plans: [
        { label: "1 aula", price: "29€" },
        { label: "5 aulas", price: "130€" },
        { label: "10 aulas", price: "230€" },
      ],
    },
    {
      group: "2 Alunos",
      plans: [
        { label: "1 aula", price: "19€" },
        { label: "5 aulas", price: "85€" },
        { label: "10 aulas", price: "150€" },
      ],
    },
    {
      group: "3 Alunos",
      plans: [
        { label: "1 aula", price: "15€" },
        { label: "5 aulas", price: "68€" },
        { label: "10 aulas", price: "120€" },
      ],
    },
    {
      group: "4 Alunos",
      plans: [
        { label: "1 aula", price: "12€" },
        { label: "5 aulas", price: "55€" },
        { label: "10 aulas", price: "95€" },
      ],
    },
  ],
};

export const whatsappGroups = [
  {
    name: "Jogos Abertos Masculinos",
    description: "Combina jogos de padel masculinos com outros jogadores ou inscreve-te em torneios semanais.",
  },
  {
    name: "Jogos Abertos Femininos",
    description: "Combina jogos de padel femininos com outras jogadoras ou inscreve-te em torneios semanais.",
  },
  {
    name: "Jogos Abertos Mistos",
    description: "Combina jogos de padel mistos com outros jogadores ou inscreve-te em torneios semanais.",
  },
  {
    name: "Marcações",
    description: "Pedidos e avisos sobre marcações de campos e aulas.",
  },
];

// Formatos de competição recorrentes.
export const tournamentFormats = [
  {
    slug: "nonstop",
    name: "Nonstop Semanal",
    frequency: "Todas as semanas",
    description:
      "8 duplas, 7 jogos de 13 minutos, todas contra todas. Pode disputar-se em formato normal ou estilo americano. Inscrições via WhatsApp.",
  },
];

// Regulamento dos Nonstop semanais — usado na página de Torneios e pelo Blokinho.
export const nonstopRegulamento = [
  {
    title: "1 — Estrutura da prova",
    body: "Os Nonstop de cada categoria têm 8 duplas, que disputam 7 jogos de 13 minutos, de forma a que todas as duplas se defrontem. No final há uma classificação em função dos resultados obtidos, sendo a dupla vencedora a que tiver maior número de vitórias ao longo do torneio.",
  },
  {
    title: "2 — Inscrições",
    body: "As inscrições são feitas através do WhatsApp, com os nomes das duplas adicionados após o anúncio de vagas. O pagamento deve ser feito até 15 minutos antes do início — as duplas devem apresentar-se o mais tardar às 21h45. Cancelamentos com menos de 12h de antecedência fazem perder prioridade de inscrição no evento seguinte.",
  },
  {
    title: "3 — Jogos",
    body: "Início com 5 minutos de aquecimento. O serviço de abertura é definido por sorteio. Os jogos são disputados com ponto de ouro; só contam jogos completos, com regras específicas para empates e jogos incompletos.",
  },
  {
    title: "4 — Critérios de desempate",
    body: "1) Confrontos diretos entre duplas empatadas · 2) Diferença de jogos nesses confrontos · 3) Diferença de jogos no torneio · 4) Total de jogos ganhos · 5) Ordem de inscrição · 6) Sorteio.",
  },
  {
    title: "5 — Desistências e repescagens",
    body: "Se uma dupla desistir ou trocar de atleta (lesão ou outro motivo), os jogos dessa dupla são anulados para efeitos de classificação.",
  },
  {
    title: "6 — Horários e conduta desportiva",
    body: "Apresentação 15 min antes do jogo. Atrasos são penalizados com 3 jogos por cada 5 minutos; 10 minutos de atraso resultam em derrota por 6-0. Condutas antidesportivas reincidentes resultam também em derrota por 6-0, podendo levar a exclusão sem reembolso em casos graves.",
  },
];

export type TournamentDay = {
  label: string;
  /** Subpasta dentro de gallery/torneios/<slug>/ para as fotos deste dia. */
  gallerySlug: string;
  /** Data ISO (YYYY-MM-DD) deste dia, para ir buscar o cronograma à PadelTeams. */
  date?: string;
  /** true = dia só com jogos, sem fotos: não aparece nos separadores da galeria. */
  noGallery?: boolean;
};

export type TournamentWinner = {
  category: string;
  /** 1 ou 2 (só usado no texto alternativo do cartaz). */
  place?: 1 | 2;
  players: string;
  /** Cartaz do pódio já com lugar, categoria e nomes: nesse caso mostra-se só a imagem. */
  poster?: string;
  /** URL/caminho completo, mesma convenção do campo "poster". */
  photo?: string;
  sponsor?: string;
  sponsorLogo?: string;
};

export type TournamentEntry = {
  slug: string;
  name: string;
  dates: string;
  tag: string;
  summary: string;
  details?: string[];
  poster?: string | null;
  /** Foto de fundo do topo da página do torneio (sem esta, usa-se /images/real-tournament.jpg). */
  cover?: string;
  /** background-position da foto de topo em ecrãs largos (ex.: "center 30%" numa foto vertical). */
  coverPosition?: string;
  /** Prémios por lugar, mostrados na página do torneio. */
  prizes?: { title: string; items: string[] }[];
  registerUrl?: string;
  regulamentoUrl?: string;
  partnerUrl?: string;
  example?: boolean;
  comingSoon?: boolean;
  /** Folder name under the "gallery" Supabase Storage bucket for this entry's photos. */
  gallerySlug?: string;
  /** Whether a recap video exists under gallery/<type>/<gallerySlug>/video/. */
  hasVideo?: boolean;
  /** Se true, este torneio tem página própria em /torneios/<slug>. */
  hasDetailPage?: boolean;
  /** Dias com galeria separada (só para torneios com hasDetailPage). */
  days?: TournamentDay[];
  /** Finalistas por categoria (1.º e 2.º lugar) — undefined/vazio mostra "Finalistas em breve". */
  winners?: TournamentWinner[];
  /** Vídeos de stream no YouTube (lista fixa). */
  youtube?: { id: string; title: string }[];
  /** Mostra os diretos e os vídeos mais recentes do canal cujo título contém este texto (ex.: "torneio social"). */
  youtubeFilter?: string;
  /** Link para resultados (ex: página do torneio na PadelTeams). */
  resultsUrl?: string;
  /** URL de onde ler estatísticas de inscrição da PadelTeams (normalmente = registerUrl). */
  padelteamsStatsUrl?: string;
  /** Id da competição na PadelTeams (o "cid" no "k" da página de inscrição), para ir buscar o cronograma por dia. */
  padelteamsCid?: string;
};

// Torneios Sociais — os grandes eventos do clube, 3 a 4 por ano.
// Datas/resultados de próximos eventos são anunciados no grupo de WhatsApp.
// Torneio Social de Outubro 2026 (terminado): aparece em "anteriores"; a página própria
// (/torneios/torneio-social-outubro-2026) mantém resultados, fotos e finalistas.
const torneioSocialOutubro2026: TournamentEntry = {
  slug: "torneio-social-outubro-2026",
  name: "Torneio Social",
  dates: "9, 10 e 11 de Outubro de 2026",
  tag: "Com o apoio Carlsberg",
  summary: "+600€ em prémios, categorias M3 a M6, F6 e Mistos.",
  details: [
    "Categorias: M3, M4, M5, M6, F6 e MX",
    "Welcome kit incluído",
    "Fase de grupos + eliminatórias — melhor de 3 sets, com super tie-break no 3º (exceto finais)",
  ],
  poster: "/images/posters/poster-torneio-social-outubro-2026.webp",
  registerUrl: "https://padelteams.pt/info/competition?k=Y2lkPTc1NDQ%3D",
  partnerUrl: site.whatsappCommunityUrl,
  hasDetailPage: true,
  days: [
    { label: "Quinta-feira, 8 de Outubro", gallerySlug: "dia-0", date: "2026-10-08", noGallery: true },
    { label: "Sexta-feira, 9 de Outubro", gallerySlug: "dia-1", date: "2026-10-09" },
    { label: "Sábado, 10 de Outubro", gallerySlug: "dia-2", date: "2026-10-10" },
    { label: "Domingo, 11 de Outubro", gallerySlug: "dia-3", date: "2026-10-11" },
  ],
  resultsUrl: "https://padelteams.pt/info/competition?k=Y2lkPTc1NDQ%3D",
  padelteamsStatsUrl: "https://padelteams.pt/info/competition?k=Y2lkPTc1NDQ%3D",
  padelteamsCid: "7544",
  youtubeFilter: "torneio social",
  winners: [
    { category: "M3", place: 1, players: "João Matos / Luis Pisco", poster: "/images/winners/torneio-social-outubro-2026/m3-1.webp" },
    { category: "M3", place: 2, players: "Diogo Macedo / Fábio Sobral", poster: "/images/winners/torneio-social-outubro-2026/m3-2.webp" },
    { category: "M4", place: 1, players: "Francisco Neto / Bebeto", poster: "/images/winners/torneio-social-outubro-2026/m4-1.webp" },
    { category: "M4", place: 2, players: "João Machado / Francisco", poster: "/images/winners/torneio-social-outubro-2026/m4-2.webp" },
    { category: "M5", place: 1, players: "Eduardo Preto / Pedro Oura", poster: "/images/winners/torneio-social-outubro-2026/m5-1.webp" },
    { category: "M5", place: 2, players: "Nelson Torres / André Félix", poster: "/images/winners/torneio-social-outubro-2026/m5-2.webp" },
    { category: "M6", place: 1, players: "Tó Macedo / Miguel Santos", poster: "/images/winners/torneio-social-outubro-2026/m6-1.webp" },
    { category: "M6", place: 2, players: "Artur Gonçalves / Hugo Trigo", poster: "/images/winners/torneio-social-outubro-2026/m6-2.webp" },
    { category: "F6", place: 1, players: "Alexandra Pisco / Francisca", poster: "/images/winners/torneio-social-outubro-2026/f6-1.webp" },
    { category: "F6", place: 2, players: "Lidia Alves / Willemijn Leeuwen", poster: "/images/winners/torneio-social-outubro-2026/f6-2.webp" },
    { category: "MX", place: 1, players: "Lara Bastos / Manu Gomes", poster: "/images/winners/torneio-social-outubro-2026/mx-1.webp" },
    { category: "MX", place: 2, players: "Catarina Costa / Pedro Ribeiro", poster: "/images/winners/torneio-social-outubro-2026/mx-2.webp" },
  ],
};

// II Torneio Social Mudda Domus — 7 a 10 de Janeiro de 2027 (competição 8008 na PadelTeams).
const iiTorneioSocialMuddaDomus: TournamentEntry = {
  slug: "ii-torneio-social-mudda-domus",
  name: "II Torneio Social Mudda Domus",
  dates: "7 a 10 de Janeiro de 2027",
  tag: "Rede Imobiliária Mudda Domus",
  summary: "+700€ em prémios, categorias M3 a M6, F5, F6, MX4 e MX5.",
  details: [
    "Categorias: M3, M4, M5, M6, F5, F6, MX4 e MX5",
    "Inscrição: 23€ na 1.ª categoria, 17€ na 2.ª",
    "Até 28 de Dezembro: t-shirt personalizada com o nome do atleta",
    "Depois de 28 de Dezembro: t-shirt sem personalização",
    "Inscrições até 4 de Janeiro",
  ],
  poster: "/images/posters/poster-ii-torneio-social-mudda-domus.webp",
  cover: "/images/torneios/mudda-domus-ii-servico.jpg",
  coverPosition: "center 35%",
  prizes: [
    {
      title: "1.º classificados — prémios por dupla",
      items: [
        "M3 — 100€",
        "M4 — 50€",
        "M5 — 1 aula de padel + jantar",
        "M6 — 1 aula de padel + 20€ em consumíveis no BLOKO",
        "F5 — 50€",
        "F6 — 1 aula de padel + 20€ em consumíveis no BLOKO",
        "MX4 — 40€ em consumíveis no BLOKO",
        "MX5 — 1 aula de padel",
      ],
    },
    {
      title: "2.º classificados — prémios por dupla",
      items: [
        "M3, M4, M5, F5 e MX4 — 30€ em consumíveis no BLOKO",
        "M6, F6 e MX5 — 20€ em consumíveis no BLOKO",
      ],
    },
  ],
  registerUrl: "https://padelteams.pt/p/lqszdq",
  partnerUrl: site.whatsappCommunityUrl,
  hasDetailPage: true,
  days: [
    { label: "Quinta-feira, 7 de Janeiro", gallerySlug: "dia-1", date: "2027-01-07" },
    { label: "Sexta-feira, 8 de Janeiro", gallerySlug: "dia-2", date: "2027-01-08" },
    { label: "Sábado, 9 de Janeiro", gallerySlug: "dia-3", date: "2027-01-09" },
    { label: "Domingo, 10 de Janeiro", gallerySlug: "dia-4", date: "2027-01-10" },
  ],
  resultsUrl: "https://padelteams.pt/info/competition?k=Y2lkPTgwMDg%3D",
  padelteamsStatsUrl: "https://padelteams.pt/info/competition?k=Y2lkPTgwMDg%3D",
  padelteamsCid: "8008",
  // Os diretos/vídeos do YouTube aparecem se o título tiver "Mudda Domus".
  youtubeFilter: "mudda domus",
};

// Liga Corporativa 2027 — página /ligas/corporativa.
export const ligaCorporativa: {
  /** Link de inscrição: enquanto não existir, o botão "Inscrever equipa" fica inativo ("Em breve"). */
  registerUrl?: string;
  rounds: number;
  numbers: { value: string; label: string; note: string }[];
  dates: { date: string; day: string; label: string; time?: string; highlight?: boolean }[];
} = {
  rounds: 15,
  numbers: [
    { value: "3-4", label: "jogadores", note: "por equipa" },
    { value: "16", label: "equipas", note: "no máximo" },
    { value: "30€", label: "inscrição", note: "por equipa" },
  ],
  dates: [
    { date: "2027-01-11", day: "11 Jan", label: "Abertura de inscrições", time: "18h00" },
    { date: "2027-01-18", day: "18 Jan", label: "Fecho de inscrições", time: "00h00" },
    { date: "2027-01-19", day: "19 Jan", label: "Sorteio e calendário das jornadas" },
    { date: "2027-01-25", day: "25 Jan", label: "Início da competição", highlight: true },
  ],
};

export const upcomingTournaments: TournamentEntry[] = [iiTorneioSocialMuddaDomus];

// Torneios Sociais já realizados — nomes reais dos eventos do clube.
// Ordenados do mais recente para o mais antigo.
export const pastTournaments: TournamentEntry[] = [
  torneioSocialOutubro2026,
  {
    slug: "big-padel-masters-ii",
    name: "Big Padel Masters II",
    dates: "10 a 12 de Abril",
    tag: "Torneio Social",
    summary: "2º Torneio Social McDonald's Bragança.",
    details: ["Categorias: M4, M5, M6, F6, MX"],
    poster: "/images/posters/poster-big-padel-masters-ii.jpg",
    gallerySlug: "big-padel-masters-ii",
  },
  {
    slug: "torneio-social-mudda-domus",
    name: "I Torneio Social — Rede Imobiliária Mudda Domus",
    dates: "9 a 11 de Janeiro",
    tag: "Torneio Social",
    summary: "Mais de 700€ em prémios.",
    details: ["Categorias: M4, M5, M6, F6, MX"],
    poster: "/images/posters/poster-torneio-social-mudda-domus.jpg",
    gallerySlug: "torneio-social-mudda-domus",
    hasVideo: true,
  },
  {
    slug: "residentes-braganca-2026",
    name: "Torneio de Padel — Residentes no Distrito de Bragança",
    dates: "18 e 19 de Outubro",
    tag: "Torneio Social",
    summary: "Para jogadores com 50 ou mais anos. Inscrição gratuita, todos os jogos incluídos.",
    details: [
      "Jogadores: 50 ou mais anos",
      "Inscrição gratuita — todos os jogos incluídos + welcome kit",
      "Categorias: Masculino e Feminino",
      "Finalistas com acesso à Final Ibérica (Bragança–Zamora)",
    ],
    poster: "/images/posters/poster-residentes-braganca.jpg",
    registerUrl: "https://wa.me/351912129102",
    gallerySlug: "residentes-braganca-2026",
  },
  {
    slug: "big-padel-masters",
    name: "Big Padel Masters",
    dates: "2 a 4 de Maio",
    tag: "Torneio Social",
    summary: "1º Torneio Social McDonald's Bragança.",
    details: ["Categorias: M4, M5, M6, Mx"],
    poster: "/images/posters/poster-big-padel-masters.jpg",
    gallerySlug: "big-padel-masters",
    hasVideo: true,
  },
  {
    slug: "liga-corporativa-grandson",
    name: "Liga Corporativa — Grandson Interiores",
    dates: "",
    tag: "Liga",
    summary: "Liga corporativa em parceria com a Grandson Interiores.",
    poster: "/images/posters/poster-liga-corporativa-grandson.jpg",
    gallerySlug: "liga-corporativa-grandson",
  },
];

// Eventos sociais/temáticos do clube — distintos dos Torneios (sem formato
// competitivo/ranking): festas, aniversários, edições especiais.
// Ordenados do mais recente para o mais antigo.
export const events: TournamentEntry[] = [
  {
    slug: "ii-aniversario-bloko",
    name: "II Aniversário BLOKO",
    dates: "22 de Novembro de 2026",
    tag: "Aniversário",
    summary: "O dia do 2º aniversário do BLOKO: jogos de padel e convívio no lounge.",
    poster:
      "https://jucvqopkwuwgkvguupqy.supabase.co/storage/v1/object/public/gallery/eventos/ii-aniversario-bloko/full/2anivbloko-01.jpg",
    gallerySlug: "ii-aniversario-bloko",
  },
  {
    slug: "padel-training-experience",
    name: "Padel Training Experience",
    dates: "21 de Novembro de 2026",
    tag: "Treino",
    summary: "Sessão de treino de padel com treinador e grupo, nos campos do BLOKO.",
    poster:
      "https://jucvqopkwuwgkvguupqy.supabase.co/storage/v1/object/public/gallery/eventos/padel-training-experience/full/DSC08547.jpg",
    gallerySlug: "padel-training-experience",
    hasVideo: true,
  },
  {
    slug: "bloko-em-festa-edicao-2",
    name: "BLOKO em Festa — 1ª Maratona de Padel",
    dates: "5 e 6 de Setembro",
    tag: "Maratona",
    summary: "Maratona de padel masculinos e femininos, com jantar incluído na inscrição.",
    poster:
      "https://jucvqopkwuwgkvguupqy.supabase.co/storage/v1/object/public/gallery/eventos/bloko-em-festa-edicao-2/full/780748558_18030587834834522_6720622019271501258_n.jpg",
    gallerySlug: "bloko-em-festa-edicao-2",
    hasVideo: true,
  },
  {
    slug: "i-aniversario-bloko",
    name: "I Aniversário BLOKO",
    dates: "22 de Novembro",
    tag: "Aniversário",
    summary: "Acesso gratuito ao ginásio, torneio especial de padel, sorteios e giveaways.",
    poster:
      "https://jucvqopkwuwgkvguupqy.supabase.co/storage/v1/object/public/gallery/eventos/i-aniversario-bloko/full/583138688_17997259907834522_3626510149372453328_n.jpg",
    gallerySlug: "i-aniversario-bloko",
  },
  {
    slug: "bloko-especial-halloween",
    name: "BLOKO Especial Halloween — Edição Luz Negra",
    dates: "",
    tag: "Halloween",
    summary: "Edição especial de Halloween em luz negra, no padel e no ginásio.",
    poster:
      "https://jucvqopkwuwgkvguupqy.supabase.co/storage/v1/object/public/gallery/eventos/bloko-especial-halloween/full/DSC08736-Enhanced-NR-2.jpg",
    gallerySlug: "bloko-especial-halloween",
    hasVideo: true,
  },
  {
    slug: "bloko-em-festa",
    name: "BLOKO em Festa — Edição 1",
    dates: "5 de Julho",
    tag: "Evento",
    summary: "Torneio Duplo Padel — 8 duplas masculinas + 8 duplas femininas. Mais de 100€ em prémios.",
    poster: "/images/posters/poster-bloko-em-festa.jpg",
    gallerySlug: "bloko-em-festa",
    hasVideo: true,
  },
];

// Patrocinadores com naming rights de cada um dos 4 campos.
export const courtSponsors = [
  {
    court: 1,
    sponsor: "McDonald's" as string | null,
    image: "/images/real-court-mcdonalds.jpg",
    logo: "/images/logos/mcdonalds.png" as string | null,
  },
  {
    court: 2,
    sponsor: "Chamauto" as string | null,
    image: "/images/real-court-chamauto.jpg",
    logo: "/images/logos/chamauto.png" as string | null,
  },
  {
    court: 3,
    sponsor: "Caixa Crédito Agrícola" as string | null,
    image: "/images/real-court-ca.jpg",
    logo: "/images/logos/ca-credito-agricola.png" as string | null,
  },
  {
    court: 4,
    sponsor: "Meu Super Bragança" as string | null,
    image: "/images/real-court-meususuper.jpg",
    logo: "/images/logos/meususuper.png" as string | null,
  },
];

export type Sponsor = { name: string; url?: string; logo?: string };

export const sponsors: Sponsor[] = [
  { name: "Barrad'Ouro Bragança", logo: "/images/sponsors/barradouro.png" },
  { name: "Farmácia Vale D'Álvaro", logo: "/images/sponsors/farmacia-vale-dalvaro.png" },
  { name: "Farmácia Bem Saúde", logo: "/images/sponsors/farmacia-bem-saude.png" },
  { name: "be up — Agência Criativa", logo: "/images/sponsors/be-up.png" },
  { name: "NORD Higiene", logo: "/images/sponsors/nord-higiene.png" },
  { name: "Mundotur", logo: "/images/sponsors/mundotur.png" },
  { name: "CrossXLed Solutions", logo: "/images/sponsors/crossxled-solutions.png" },
  { name: "TMJanelas", logo: "/images/sponsors/tmjanelas.png" },
];

// Patrocinadores de torneios anteriores (Big Padel Masters, Torneio Social
// Mudda Domus, Liga Corporativa Grandson).
export const tournamentSponsors: Sponsor[] = [
  { name: "McDonald's Bragança", logo: "/images/logos/mcdonalds.png" },
  { name: "Mudda Domus", logo: "/images/sponsors/mudda-domus.png" },
  { name: "Barrad'Ouro Bragança", logo: "/images/sponsors/barradouro.png" },
  { name: "Grandson Interiores", logo: "/images/sponsors/grandson-interiores.jpg" },
];

// Exemplo de distribuição de Blokos por classificação num Nonstop (8 duplas) —
// a distribuição pode variar de torneio para torneio. Ver página /blokos.
export const blokosDistribution = [
  { place: "1.º lugar", blokos: "600", note: "300 por jogador" },
  { place: "2.º lugar", blokos: "400", note: "" },
  { place: "3.º lugar", blokos: "250", note: "" },
  { place: "4.º lugar", blokos: "150", note: "" },
  { place: "5.º ao 8.º lugar", blokos: "50 (por dupla)", note: "Blokos garantidos" },
];

// Equipa técnica do BLOKO — professores de Padel e monitores de Ginásio.
export type EquipaMember = {
  name: string;
  roles: string[];
  qualification: string[];
  /** Preenche quando houver foto real — até lá mostra as iniciais. */
  image?: string;
};

export const equipa: EquipaMember[] = [
  {
    name: "André Rodrigues",
    roles: ["Diretor Técnico", "Professor de Padel", "Monitor de Ginásio"],
    qualification: [
      "Licenciado em Desporto — UPB",
      "Mestre em Exercício e Saúde — UPB",
      "Treinador de Padel Nível I pela FPDP",
      "Técnico de Exercício Físico e Bem-Estar",
    ],
  },
  {
    name: "André Teixeira",
    roles: ["Professor de Padel", "Monitor de Ginásio"],
    qualification: [
      "Licenciatura em Desporto — UPB",
      "Treinador de Padel Nível I pela FPDP",
      "Técnico de Exercício Físico e Bem-Estar",
    ],
  },
  {
    name: "André Félix",
    roles: ["Monitor de Ginásio", "Personal Trainer"],
    qualification: ["Licenciatura em Desporto", "Técnico de Exercício Físico e Bem-Estar"],
  },
  {
    name: "Rodrigo Sá",
    roles: ["Monitor de Ginásio", "Personal Trainer"],
    qualification: ["Licenciatura em Desporto — UPB", "Técnico de Exercício Físico e Bem-Estar"],
  },
  {
    name: "Pedro Aires",
    roles: ["Monitor de Ginásio", "Personal Trainer"],
    qualification: [
      "Licenciatura — IPG",
      "Mestrado em Ensino de Educação Física nos Ensinos Básico e Secundário — UC",
      "Técnico de Exercício Físico e Bem-Estar",
    ],
  },
];

// Condições de formato da Academia — ver página /academia.
export const academiaFormat = [
  "Máximo 4 alunos por turma, mínimo 3 para a turma avançar",
  "Turmas fixas, uma ou duas vezes por semana, ao longo do ano",
  "Mensalidade ou packs de aulas válidos por 1 ano",
  "Raquetes de padel disponíveis para empréstimo",
];

// Aula Experimental Gratuita — para quem nunca jogou padel. Ver página /padel/aula-experimental.
export const experimentalAulaInfo = {
  duration: "1 hora",
  day: "Normalmente às sextas-feiras",
  equipment: "Raquetes e bolas incluídas",
  audience: "Para quem nunca jogou padel",
  booking: "Marcação obrigatória",
};

export const experimentalAulaTopics = [
  {
    title: "Regras Básicas do Padel",
    body: "Como se joga, como se conta e as regras essenciais para começares a jogar com confiança.",
  },
  {
    title: "Movimentos Básicos de Padel",
    body: "Técnica de base: pega na raquete, posicionamento e os primeiros golpes.",
  },
  {
    title: "Contexto em Jogo Real",
    body: "Aplica o que aprendeste num jogo a sério, dentro de campo, com o apoio do professor.",
  },
  {
    title: "Integração na Comunidade WhatsApp",
    body: "Entra nos grupos do clube para continuares a jogar com outros sócios depois da aula.",
  },
];
