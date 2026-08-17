/**
 * ============================================================================
 *  CONTEÚDO EDITÁVEL DO SITE — Hotel Fazenda Búfalos
 * ============================================================================
 *  Este arquivo funciona como um "painel de conteúdo".
 *  A equipe do hotel pode alterar TEXTOS, FOTOS, QUARTOS, EXPERIÊNCIAS,
 *  DEPOIMENTOS, FAQ e CONTATOS aqui, sem mexer no restante do código.
 * ============================================================================
 */

export const site = {
  name: 'Hotel Fazenda Búfalos',
  shortName: 'Búfalos',
  url: 'https://hotelfazendabufalos.com.br',
  description:
    'Hotel Fazenda Búfalos em Carangola, Minas Gerais. Uma experiência autêntica de hospedagem no coração da Zona da Mata: natureza preservada, laticínio artesanal de búfalas, alta gastronomia mineira, conforto e hospitalidade.',
  city: 'Carangola',
  state: 'Minas Gerais',
  tagline: 'Onde a natureza encontra o conforto.',
}

export const contact = {
  whatsapp: '5532998765432',
  whatsappDisplay: '(32) 99876-5432',
  phone: '(32) 3741-2890',
  email: 'reservas@hotelfazendabufalos.com.br',
  address: 'Estrada Carangola-Conceição, Km 7 — Zona Rural, Carangola, Minas Gerais',
  cep: 'CEP 36800-000',
  instagram: 'https://instagram.com/hotelfazendabufalos',
  instagramHandle: '@hotelfazendabufalos',
  mapsQuery: 'Hotel Fazenda Búfalos Carangola MG',
  mapsEmbed:
    'https://www.google.com/maps?q=Carangola,+Minas+Gerais&output=embed',
  hours: 'Recepção 24h · Atendimento de reservas das 8h às 20h',
}

export const nav = [
  { label: 'Início', href: '/' },
  { label: 'O Hotel', href: '/o-hotel' },
  { label: 'Acomodações', href: '/acomodacoes' },
  { label: 'Experiências', href: '/experiencias' },
  { label: 'Gastronomia', href: '/gastronomia' },
  { label: 'A Região', href: '/a-regiao' },
  { label: 'Galeria', href: '/galeria' },
  { label: 'Contato', href: '/contato' },
]

/* ------------------------------- EXPERIÊNCIAS ---------------------------- */

export type Experience = {
  slug: string
  title: string
  short: string
  description: string
  image: string
  icon: 'leaf' | 'paw' | 'utensils' | 'moon' | 'users' | 'heart' | 'mountain' | 'sun' | 'flame' | 'fish' | 'horse'
}

export const experiencePillars: Experience[] = [
  {
    slug: 'natureza',
    title: 'Natureza',
    short: 'Caminhadas, cachoeiras e matas preservadas.',
    description:
      'Trilhas ecológicas privativas, mirantes com vista para o vale e áreas de Mata Atlântica preservada para respirar ar puro e se reconectar.',
    image: '/images/natureza.png',
    icon: 'leaf',
  },
  {
    slug: 'animais',
    title: 'Animais',
    short: 'O rebanho de búfalos e a vida rural.',
    description:
      'Acompanhe o manejo respeitoso dos nossos búfalos dócis, visite o laticínio artesanal e viva a rotina autêntica do campo.',
    image: '/images/bufalos.png',
    icon: 'paw',
  },
  {
    slug: 'gastronomia',
    title: 'Gastronomia',
    short: 'Fogão a lenha e laticínio da fazenda.',
    description:
      'Sabores mineiros autênticos, queijos e derivados de leite de búfala frescos, café especial das Matas de Minas e receitas de família.',
    image: '/images/gastronomia.png',
    icon: 'utensils',
  },
  {
    slug: 'descanso',
    title: 'Descanso',
    short: 'Silêncio, redes e o tempo desacelerado.',
    description:
      'Espaços aconchegantes com redes sob a sombra das árvores, piscina com borda panorâmica e noites silenciosas sob um céu estrelado.',
    image: '/images/lazer.png',
    icon: 'moon',
  },
  {
    slug: 'familia',
    title: 'Família',
    short: 'Momentos ao ar livre para todas as idades.',
    description:
      'Passeios de charrete, pescaria esportiva, colheita na horta orgânica e brincadeiras sem telas para criar memórias inesquecíveis.',
    image: '/images/cavalos.png',
    icon: 'users',
  },
  {
    slug: 'momentos',
    title: 'Momentos especiais',
    short: 'Cenários românticos e celebrações.',
    description:
      'Jantares privativos sob as estrelas, piqueniques ao pôr do sol nos mirantes da serra e fogueira com boa música e vinhos selecionados.',
    image: '/images/momentos.png',
    icon: 'heart',
  },
]

export const activities: Experience[] = [
  {
    slug: 'trilhas',
    title: 'Trilhas ecológicas e mirantes',
    short: 'Caminhadas pelas nascentes e morros.',
    description:
      'Percursos sinalizados de baixa e média intensidade que cortam bosques de mata nativa, nascentes de água cristalina e levam ao Mirante do Vale.',
    image: '/images/natureza.png',
    icon: 'mountain',
  },
  {
    slug: 'contato-animais',
    title: 'Vivência com os búfalos e ordenha',
    short: 'Aproximação com os animais e o laticínio.',
    description:
      'Visita guiada aos pastos verdes para interagir e alimentar os búfalos, conhecer os bezerros e acompanhar a produção artesanal da nossa mozzarella.',
    image: '/images/bufalos.png',
    icon: 'paw',
  },
  {
    slug: 'passeio-cavalo',
    title: 'Cavalgadas pelos cafezais',
    short: 'Passeios a cavalo com guias da fazenda.',
    description:
      'Cavalgadas com cavalos dóceis e bem treinados por trilhas rurais, passando por plantações de café de altitude e belas paisagens da serra.',
    image: '/images/cavalos.png',
    icon: 'horse',
  },
  {
    slug: 'por-do-sol',
    title: 'Pôr do sol no Mirante da Serra',
    short: 'Fim de tarde com vista panorâmica.',
    description:
      'Um dos espetáculos mais marcantes da fazenda: o entardecer pintando os vales de Carangola com tons dourados e rosados, com serviço de piquenique.',
    image: '/images/pordosol.png',
    icon: 'sun',
  },
  {
    slug: 'fogueira',
    title: 'Noites de fogueira e viola',
    short: 'Encontros à luz do fogo sob as estrelas.',
    description:
      'Noites aconchegantes ao redor da fogueira de pedra, com caldo quentinho servido em cumbucas de barro, marshmallows e causos mineiros.',
    image: '/images/momentos.png',
    icon: 'flame',
  },
  {
    slug: 'gastronomia-experiencia',
    title: 'Degustação de queijos e cafés especiais',
    short: 'Oficinas e degustações guiadas.',
    description:
      'Experiência sensorial com nossa linha de queijos de búfala harmonizados com doces caseiros em tacho de cobre e cafés especiais da região.',
    image: '/images/cafe.png',
    icon: 'utensils',
  },
]

/* ------------------------------ ACOMODAÇÕES ------------------------------ */

export type Accommodation = {
  slug: string
  name: string
  capacity: string
  beds: string
  bathroom: string
  view: string
  price: string
  short: string
  description: string
  amenities: string[]
  rules: string[]
  images: string[]
}

export const accommodations: Accommodation[] = [
  {
    slug: 'suite-mata',
    name: 'Suíte Mata',
    capacity: 'Até 2 hóspedes',
    beds: '1 cama Queen Size',
    bathroom: 'Banheiro privativo com ducha de alta pressão',
    view: 'Vista para o bosque de mata nativa',
    price: 'A partir de R$ 680 / diária',
    short: 'Aconchego rústico com acabamentos em madeira nobre, pedra natural e vista para o verde.',
    description:
      'Projetada especialmente para casais que buscam tranquilidade absoluta. Com piso e detalhes em peroba-do-campo de demolição, parede de pedra natural e varanda privativa com poltronas confortáveis para contemplar o cantar dos pássaros da Mata Atlântica.',
    amenities: [
      'Wi-Fi Starlink de alta velocidade',
      'Ar-condicionado Split Quente/Frio',
      'Cama Queen com enxoval 400 fios',
      'Cafeteira com cápsulas de café especial',
      'Frigobar abastecido com produtos da fazenda',
      'Varanda privativa com vista panorâmica',
      'Amenities artesanais biodegradáveis',
      'Ducha a gás de alta vazão',
    ],
    rules: [
      'Check-in a partir das 14h | Check-out até as 12h',
      'Café da manhã da fazenda incluso na diária',
      'Ambiente estritamente não-fumante',
      'Pet friendly mediante consulta prévia de pequeno porte',
    ],
    images: ['/images/quarto-1.png', '/images/quarto-3.png', '/images/natureza.png'],
  },
  {
    slug: 'chale-campo',
    name: 'Chalé Campo',
    capacity: 'Até 4 hóspedes',
    beds: '1 cama Casal Queen + 2 Camas de Solteiro',
    bathroom: 'Banheiro privativo espaçoso',
    view: 'Vista para os pastos verdes e montanhas',
    price: 'A partir de R$ 920 / diária',
    short: 'Chalé independente e acolhedor com lareira ecológica, varanda com rede e amplo espaço para famílias.',
    description:
      'Um refúgio espaçoso e independente, ideal para famílias ou grupos de amigos. Possui dois ambientes integrados com charme campestre, varanda com rede voltada para os pastos dos búfalos, sala de estar com lareira acolhedora e decoração que celebra a tradição mineira.',
    amenities: [
      'Wi-Fi Starlink de alta velocidade',
      'Lareira ecológica a álcool / lenha',
      'Varanda privativa com rede tradicional',
      'Ar-condicionado Quente/Frio em todos os cômodos',
      'Frigobar e chaleira elétrica para chás da horta',
      'Estacionamento privativo ao lado do chalé',
      'Berço ou cama extra mediante solicitação',
      'Roupões de banho felpudos e secador de cabelo',
    ],
    rules: [
      'Check-in a partir das 14h | Check-out até as 12h',
      'Crianças de até 5 anos têm gratuidade na hospedagem',
      'Café da manhã completo incluso',
      'Pet friendly com kit pet disponível (sob reserva)',
    ],
    images: ['/images/quarto-2.png', '/images/lazer.png', '/images/cavalos.png'],
  },
  {
    slug: 'suite-master',
    name: 'Suíte Master Panorâmica',
    capacity: 'Até 2 hóspedes',
    beds: '1 cama King Size',
    bathroom: 'Banheira de imersão com vista + Ducha dupla',
    view: 'Vista panorâmica 180° para a Serra e o Pôr do Sol',
    price: 'A partir de R$ 1.250 / diária',
    short: 'A acomodação mais nobre da fazenda: banheira de imersão junto à janela panorâmica, estar privativo e adega.',
    description:
      'Nossa experiência de hospedagem mais exclusiva. Uma suíte ampla e sofisticada no ponto mais alto da sede, com banheira de imersão estrategicamente posicionada diante de uma imensa janela de vidro que enquadra o pôr do sol na serra. Inclui mini-adega com rótulos selecionados, lareira, solarium privativo e atendimento VIP.',
    amenities: [
      'Banheira de imersão vitoriana com sais e espumas',
      'Cama King Size com colchão premium e lençóis de algodão egípcio',
      'Mini-adega climatizada com vinhos selecionados',
      'Wi-Fi Starlink de alta velocidade',
      'Solarium privativo com espreguiçadeiras',
      'Lareira e sistema de som ambiente Bluetooth',
      'Menu de travesseiros personalizados',
      'Café da manhã servido na suíte (opcional sob reserva)',
    ],
    rules: [
      'Check-in a partir das 14h | Check-out até as 12h',
      'Ambiente projetado especialmente para celebrações e casais',
      'Incluso espumante de boas-vindas e cesta de queijos finos da fazenda',
      'Política de cancelamento flexível até 7 dias antes',
    ],
    images: ['/images/quarto-3.png', '/images/quarto-1.png', '/images/pordosol.png'],
  },
]

/* -------------------------------- GALERIA -------------------------------- */

export type GalleryImage = {
  src: string
  category: 'Hotel' | 'Natureza' | 'Gastronomia' | 'Experiências' | 'Animais' | 'Acomodações'
  alt: string
  span?: 'tall' | 'wide' | 'normal'
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/hero.png', category: 'Hotel', alt: 'Vista panorâmica da sede do Hotel Fazenda Búfalos ao amanhecer em Carangola', span: 'wide' },
  { src: '/images/bufalos.png', category: 'Animais', alt: 'Rebanho de búfalos pastando nos campos verdejantes da fazenda', span: 'tall' },
  { src: '/images/natureza.png', category: 'Natureza', alt: 'Trilha ecológica na Mata Atlântica preservada da propriedade', span: 'normal' },
  { src: '/images/gastronomia.png', category: 'Gastronomia', alt: 'Mesa farta com pratos típicos mineiros no fogão a lenha', span: 'normal' },
  { src: '/images/quarto-1.png', category: 'Acomodações', alt: 'Suíte Mata com acabamento em madeira nobre e vista para a floresta', span: 'tall' },
  { src: '/images/lazer.png', category: 'Hotel', alt: 'Área de lazer com piscina panorâmica e vista para as montanhas de Minas', span: 'wide' },
  { src: '/images/cavalos.png', category: 'Experiências', alt: 'Passeio a cavalo guiado pelas colinas e cafezais da fazenda', span: 'normal' },
  { src: '/images/cafe.png', category: 'Gastronomia', alt: 'Café da manhã da roça com queijos de búfala, broa de milho e café fresco', span: 'normal' },
  { src: '/images/quarto-3.png', category: 'Acomodações', alt: 'Suíte Master com banheira de imersão e vista do vale', span: 'tall' },
  { src: '/images/momentos.png', category: 'Experiências', alt: 'Noite de fogueira sob o céu estrelado do campo', span: 'normal' },
  { src: '/images/pordosol.png', category: 'Natureza', alt: 'Pôr do sol espetacular sobre a Serra de Carangola', span: 'wide' },
  { src: '/images/quarto-2.png', category: 'Acomodações', alt: 'Chalé Campo com varanda de rede e arquitetura rústica elegante', span: 'normal' },
]

export const galleryCategories = [
  'Todos',
  'Hotel',
  'Natureza',
  'Gastronomia',
  'Experiências',
  'Animais',
  'Acomodações',
] as const

/* ------------------------------- A REGIÃO -------------------------------- */

export type RegionSpot = {
  name: string
  distance: string
  time: string
  description: string
  image: string
}

export const regionSpots: RegionSpot[] = [
  {
    name: 'Parque Estadual da Serra do Brigadeiro',
    distance: '35 km da fazenda',
    time: 'Aprox. 45 min de carro',
    description:
      'Um dos maiores santuários de Mata Atlântica de Minas Gerais. Abriga picos imponentes como o Pico do Boné (1.920 m) e a Pedra Redonda, trilhas com cachoeiras cristalinas e o refúgio do raro macaco muriqui-do-norte.',
    image: '/images/regiao.png',
  },
  {
    name: 'Cachoeira de Tombos',
    distance: '38 km da fazenda',
    time: 'Aprox. 40 min de carro',
    description:
      'Uma das maiores e mais belas quedas d’água da Zona da Mata mineira, com mais de 60 metros de queda sobre o leito do Rio Carangola. Conta com balneários, mirantes e fácil acesso para visitantes.',
    image: '/images/natureza.png',
  },
  {
    name: 'Cachoeiras de Carangola e Conceição',
    distance: '10 a 15 km da fazenda',
    time: 'Aprox. 15 a 20 min',
    description:
      'Circuito de quedas d’água cristalinas no município, incluindo a Cachoeira do Vaíco, a Cachoeira do Boi no Distrito de Conceição e a Cachoeira de Lacerdina, perfeitas para banhos refrescantes em dias de calor.',
    image: '/images/pordosol.png',
  },
  {
    name: 'Rota dos Cafés Especiais das Matas de Minas',
    distance: '15 km da fazenda',
    time: 'Aprox. 20 min',
    description:
      'Carangola e a região do Caparaó produzem alguns dos cafés arábica de altitude mais premiados do planeta. Visite propriedades cafeeiras centenárias e faça degustações de microlotes especiais.',
    image: '/images/cafe.png',
  },
  {
    name: 'Parque Nacional do Caparaó / Pico da Bandeira',
    distance: '75 km via Espera Feliz',
    time: 'Aprox. 1h20 de carro',
    description:
      'O 3º ponto mais alto do Brasil (2.892 m). Acesso pela portaria de Espera Feliz (MG) com piscinas naturais do Rio Caparaó, Cachoeira Bonita e trilhas deslumbrantes de alta montanha.',
    image: '/images/regiao.png',
  },
  {
    name: 'Centro Histórico e Cultural de Carangola',
    distance: '8 km da fazenda',
    time: 'Aprox. 12 min',
    description:
      'Cidade histórica da Zona da Mata com casario colonial, a bela Igreja Matriz de Santa Luzia, feiras de artesanato típico, cachaças regionais e a acolhedora pracinha central.',
    image: '/images/sobre.png',
  },
]

/* ------------------------------- DEPOIMENTOS ----------------------------- */

export type Testimonial = {
  name: string
  city: string
  rating: number
  text: string
  date: string
  photo?: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Eduardo & Marcela Vasconcelos',
    city: 'Belo Horizonte - MG',
    rating: 5,
    text: 'Uma experiência inesquecível! A paz do lugar, a vista do pôr do sol na Suíte Master e o sabor dos queijos de búfala frescos no café da manhã superaram todas as nossas expectativas. Voltaremos com certeza.',
    date: 'Estadia em Julho de 2026',
  },
  {
    name: 'Dra. Camila Nogueira',
    city: 'Rio de Janeiro - RJ',
    rating: 5,
    text: 'O Hotel Fazenda Búfalos conseguiu unir perfeitamente a simplicidade acolhedora da fazenda mineira com um padrão de conforto impecável. As noites na fogueira com vinho e causos foram mágicas para a nossa família.',
    date: 'Estadia em Junho de 2026',
  },
  {
    name: 'Rodrigo e Família',
    city: 'Juiz de Fora - MG',
    rating: 5,
    text: 'Nossos filhos amaram a vivência com os búfalos e os passeios a cavalo. Comida maravilhosa feita no fogão a lenha com muito carinho. O atendimento da equipe nos fez sentir em casa desde o primeiro minuto.',
    date: 'Estadia em Maio de 2026',
  },
]

/* ---------------------------------- FAQ ---------------------------------- */

export type FaqCategory = {
  category: string
  items: { q: string; a: string }[]
}

export const faq: FaqCategory[] = [
  {
    category: 'Hospedagem',
    items: [
      {
        q: 'Quais são os horários de check-in e check-out?',
        a: 'O check-in inicia às 14h00 e o check-out é até as 12h00. Caso precise de early check-in ou late check-out, consulte nossa recepção previamente sobre disponibilidade de horários.',
      },
      {
        q: 'O café da manhã está incluso na diária?',
        a: 'Sim! Todas as diárias incluem nosso farto Café da Manhã da Fazenda, servido das 7h30 às 10h30, com queijos artesanais de búfala, pães de queijo assados na hora, bolos da roça, geleias, frutas frescas e café especial das Matas de Minas.',
      },
      {
        q: 'Qual é a política para crianças?',
        a: 'Crianças de todas as idades são muito bem-vindas! Crianças de até 5 anos têm hospedagem gratuita (uma por acomodação acompanhada dos pais). Dispomos de berços e camas extras sob reserva.',
      },
      {
        q: 'O hotel aceita animais de estimação (Pet Friendly)?',
        a: 'Sim, aceitamos cães e gatos de pequeno e médio porte nos Chalés Campo mediante aviso prévio na reserva. Solicitamos apenas que os pets permaneçam na guia nas áreas comuns e que as vacinas estejam em dia.',
      },
      {
        q: 'Como é o estacionamento e o acesso?',
        a: 'Dispomos de estacionamento amplo, seguro e gratuito dentro da propriedade, inclusive com vagas privativas ao lado de cada chalé. O acesso a partir de Carangola é fácil e bem sinalizado.',
      },
      {
        q: 'O hotel possui internet Wi-Fi?',
        a: 'Sim! Toda a fazenda (suítes, chalés, restaurante e áreas sociais) conta com cobertura de internet Wi-Fi de alta velocidade via Starlink, garantindo conexão estável mesmo no coração da natureza.',
      },
    ],
  },
  {
    category: 'Reservas',
    items: [
      {
        q: 'Como posso fazer ou solicitar uma reserva?',
        a: 'Você pode solicitar sua reserva diretamente pela página de Reservas do nosso site, selecionando as datas e acomodação desejada, ou falar diretamente com nossa equipe pelo WhatsApp oficial para atendimento personalizado.',
      },
      {
        q: 'Qual é a política de cancelamento?',
        a: 'Cancelamentos realizados com até 7 dias de antecedência da data de check-in têm reembolso integral ou carta de crédito para remarcação em até 12 meses. Para feriados prolongados e datas comemorativas, o prazo é de 15 dias.',
      },
      {
        q: 'Quais são as formas de pagamento aceitas?',
        a: 'Aceitamos PIX (com 5% de desconto especial para pagamento integral), transferência bancária e cartões de crédito (Visa, Mastercard, Elo, American Express) em até 6x sem juros.',
      },
    ],
  },
  {
    category: 'Experiência',
    items: [
      {
        q: 'Quais atividades de lazer estão inclusas na hospedagem?',
        a: 'Estão inclusas: trilhas ecológicas autoguiadas, visita ao rebanho de búfalos, pesca esportiva no lago da fazenda, piscina panorâmica, redário, parquinho infantil, salão de jogos e as noites de fogueira sob as estrelas.',
      },
      {
        q: 'Como funciona o restaurante para almoço e jantar?',
        a: 'Nosso restaurante da fazenda funciona diariamente com serviço à la carte e menu degustação no almoço (12h30 às 15h30) e no jantar (19h30 às 22h00), celebrando a autêntica gastronomia mineira e criações com nossos queijos de búfala.',
      },
      {
        q: 'O hotel oferece passeios para cachoeiras e atrações da região?',
        a: 'Sim! Nossa recepção pode indicar guias parceiros credenciados e roteiros para a Serra do Brigadeiro, Cachoeira de Tombos e rotas cafeeiras históricas de Carangola e Caparaó.',
      },
    ],
  },
]

/* ---------------------------------- SOBRE -------------------------------- */

export const timeline = [
  {
    year: '1948',
    title: 'A origem da propriedade',
    text: 'A Fazenda inicia sua história no coração da Zona da Mata mineira com o cultivo tradicional de café de altitude e pastagens naturais, preservando as matas ciliares e as nascentes de água pura.',
  },
  {
    year: '1986',
    title: 'A chegada pioneira dos búfalos',
    text: 'A família introduz os primeiros exemplares de búfalos da raça Murrah na propriedade, descobrindo na docilidade dos animais e na riqueza nutritiva do leite uma vocação sustentável e singular.',
  },
  {
    year: '2008',
    title: 'O laticínio artesanal e a primeira hospedagem',
    text: 'Nasce o laticínio da fazenda para produzir mozzarellas de búfala frescas e queijos autorais. Apaixonados pela tranquilidade do local, amigos e viajantes motivam a restauração da sede centenária para receber hóspedes.',
  },
  {
    year: 'Hoje',
    title: 'Hotel Fazenda Búfalos: refúgio de alto padrão',
    text: 'Uma referência em turismo rural sofisticado em Minas Gerais, unindo o aconchego da arquitetura rústica, alta gastronomia no fogão a lenha, conforto refinado e o compromisso permanente de preservação ambiental.',
  },
]

export const accommodationTypes = accommodations.map((a) => a.name)
