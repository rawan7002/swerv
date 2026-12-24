import type { Product } from '../types/catalog';

const DEFAULT_SIZES = [38, 39, 40, 41, 42, 43];

/**
 * Catálogo real da SWERV montado a partir das 26 fotos originais em /public/products.
 * Para atualizar preços, tamanhos em estoque ou nomes de linha específica, basta editar aqui.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'new-balance-9060-sea-salt',
    brand: 'New Balance',
    name: '9060',
    colorway: 'Branco / Creme / Prata',
    category: 'street',
    images: ['/products/IMG_7361.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 299.9,
    cardPrice: 329.9,
    featured: true,
    badge: 'Destaque',
    description:
      'Silhueta robusta de inspiração Y2K com entressola escultural de dupla densidade e acabamento em mesh respirável com detalhes prateados.',
    material: 'Mesh respirável, camurça e detalhes sintéticos metalizados',
  },
  {
    id: 'air-jordan-1-low-lakers',
    brand: 'Jordan',
    name: 'Air Jordan 1 Low SE "Lakers"',
    colorway: 'Branco / Roxo / Amarelo (Sola Translúcida)',
    category: 'street',
    images: ['/products/IMG_7368.webp', '/products/IMG_7369.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 299.9,
    cardPrice: 329.9,
    featured: true,
    badge: 'Edição Especial',
    description:
      'Clássico Air Jordan 1 Low em couro branco com recortes roxos, logo Wings bordado em amarelo e solado translúcido exibindo o escudo dos Lakers.',
    material: 'Couro liso e solado translúcido emborrachado',
  },
  {
    id: 'vans-hylane-brown-gum',
    brand: 'Vans',
    name: 'Hylane',
    colorway: 'Marrom Dois Tons / Branco / Sola Gum',
    category: 'street',
    images: ['/products/IMG_7219.webp'],
    sizes: [38, 39, 40, 41, 42, 43],
    cashPrice: 199.9,
    cardPrice: 229,
    featured: true,
    badge: 'Novidade',
    description:
      'Visual retrô skate dos anos 2000 com língua acolchoada, cadarços largos, Sidestripe 3D branca e solado cupsole com borracha natural.',
    material: 'Camurça em dois tons e solado cupsole gum',
  },
  {
    id: 'adidas-samba-og-white-black',
    brand: 'adidas',
    name: 'Samba OG',
    colorway: 'Branco / Preto / Sola Gum',
    category: 'casual',
    images: ['/products/IMG_6746.webp'],
    sizes: [38, 39, 40, 41, 42, 43],
    cashPrice: 219.9,
    cardPrice: 239.9,
    featured: true,
    badge: 'Clássico',
    description:
      'Perfil baixo atemporal com biqueira em T de camurça cinza, três listras pretas, assinatura Samba dourada e sola gum de alta aderência.',
    material: 'Couro, biqueira em camurça e solado de borracha natural',
  },
  {
    id: 'nike-air-force-1-triple-white',
    brand: 'Nike',
    name: "Air Force 1 Low '07",
    colorway: 'Triple White (Branco Total)',
    category: 'street',
    images: ['/products/IMG_7363.webp'],
    sizes: DEFAULT_SIZES,
    cashPrice: 199.9,
    cardPrice: 239.9,
    badge: 'Essencial',
    description:
      'Ícone absoluto do streetwear em branco total. Construção estruturada com biqueira perfurada e entressola Air de alto conforto.',
    material: 'Couro estruturado e entressola Air',
  },
  {
    id: 'air-jordan-1-low-white-black-wings',
    brand: 'Jordan',
    name: 'Air Jordan 1 Low',
    colorway: 'Branco / Wings Preto',
    category: 'street',
    images: ['/products/IMG_7365.webp', '/products/IMG_7366.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 239.9,
    cardPrice: 269.9,
    description:
      'Visual clean todo branco com contraste cirúrgico do logo Air Jordan Wings bordado em preto no calcanhar.',
    material: 'Couro liso e solado cupsole branco',
  },
  {
    id: 'nike-dunk-low-navy-sail',
    brand: 'Nike',
    name: 'Dunk Low',
    colorway: 'Azul-Marinho / Branco / Entressola Off-White',
    category: 'street',
    images: ['/products/IMG_7364.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 199.9,
    cardPrice: 239.9,
    description:
      'Combinação clássica de branco e azul-marinho profundo com entressola levemente envelhecida em tom off-white.',
    material: 'Couro liso com biqueira perfurada',
  },
  {
    id: 'nike-dunk-low-chocolate-black',
    brand: 'Nike',
    name: 'Dunk Low',
    colorway: 'Marrom Chocolate / Branco / Swoosh Preto',
    category: 'street',
    images: ['/products/IMG_7367.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 199.9,
    cardPrice: 239.9,
    description:
      'Paleta terrosa sofisticada combinando marrom escuro, base branca, Swoosh preto e entressola off-white.',
    material: 'Couro estruturado e solado emborrachado escuro',
  },
  {
    id: 'nike-air-force-1-teal-cream',
    brand: 'Nike',
    name: 'Air Force 1 Low',
    colorway: 'Verde-Petróleo / Off-White / Swoosh Preto',
    category: 'street',
    images: ['/products/IMG_6749.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 264.99,
    cardPrice: 294.9,
    description:
      'Releitura cheia de personalidade do Air Force 1 com sobreposições em camurça verde-petróleo, base creme e Swoosh preto.',
    material: 'Camurça e couro com entressola off-white',
  },
  {
    id: 'asics-runner-mesh-black-silver',
    brand: 'ASICS',
    name: 'Runner Mesh',
    colorway: 'Preto / Cinza Escuro / Prata',
    category: 'esportivo',
    images: ['/products/IMG_6738.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 259.9,
    cardPrice: 289.9,
    description:
      'Estética tech-runner com cabedal respirável em mesh preto, painéis em camurça escura e listras laterais com contorno prateado.',
    material: 'Mesh técnico, camurça e solado amortecido',
  },
  {
    id: 'adidas-adizero-boston-11',
    brand: 'adidas',
    name: 'Adizero Boston 11',
    colorway: 'Off-White / Azul Claro / Vinho',
    category: 'esportivo',
    images: ['/products/IMG_6739.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 239.9,
    cardPrice: 259.9,
    description:
      'Tênis esportivo de alta leveza com entressola responsiva, mesh respirável e combinação marcante em off-white, azul claro e vinho.',
    material: 'Mesh técnico leve e entressola esportiva de alto perfil',
  },
  {
    id: 'armani-exchange-ax-black-white',
    brand: 'Armani Exchange',
    name: 'A|X Logo Couro',
    colorway: 'Preto / Logo AX Branco',
    category: 'casual',
    images: ['/products/IMG_7370.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 239.9,
    cardPrice: 269.9,
    description:
      'Casual urbano de alto contraste em couro preto com monograma AX aplicado em branco na lateral e detalhe traseiro coordenado.',
    material: 'Couro liso e solado emborrachado preto',
  },
  {
    id: 'armani-exchange-ax-white-black',
    brand: 'Armani Exchange',
    name: 'A|X Logo Couro',
    colorway: 'Branco / Logo AX Preto',
    category: 'casual',
    images: ['/products/IMG_7371.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 239.9,
    cardPrice: 269.9,
    description:
      'Versão clean em couro branco com o monograma AX em preto na lateral e calcanhar contrastante.',
    material: 'Couro liso e solado emborrachado branco',
  },
  {
    id: 'armani-exchange-knit-white',
    brand: 'Armani Exchange',
    name: 'A|X Slip-On Knit',
    colorway: 'Branco Total',
    category: 'casual',
    images: ['/products/IMG_7362.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 229.9,
    cardPrice: 259.9,
    description:
      'Calce fácil estilo meia em malha knit respirável com elástico frontal, etiqueta A|X e solado leve para uso prolongado.',
    material: 'Malha knit respirável e solado leve em EVA',
  },
  {
    id: 'tommy-hilfiger-leather-black',
    brand: 'Tommy Hilfiger',
    name: 'Casual Couro Flag',
    colorway: 'Preto / Faixa Tricolor / Sola Off-White',
    category: 'casual',
    images: ['/products/IMG_7358.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 249.9,
    cardPrice: 269.9,
    description:
      'Solado robusto off-white combinado com cabedal preto, assinatura Tommy Hilfiger e a clássica faixa tricolor lateral.',
    material: 'Couro liso e solado caixa emborrachado',
  },
  {
    id: 'boss-derby-grey-suede',
    brand: 'BOSS',
    name: 'Derby Brogue Camurça',
    colorway: 'Cinza Claro / Sola Off-White',
    category: 'casual',
    images: ['/products/IMG_7217.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 229.9,
    cardPrice: 249.9,
    description:
      'Visual smart-casual que une a elegância dos recortes brogue em camurça cinza ao conforto de um solado casual off-white.',
    material: 'Camurça com perfurações brogue e solado leve',
  },
  {
    id: 'aeropostale-leather-white-black',
    brand: 'Aéropostale',
    name: 'Casual Logo A',
    colorway: 'Branco / Preto',
    category: 'casual',
    images: ['/products/IMG_7359.webp'],
    sizes: [40, 41, 42],
    cashPrice: 299.9,
    cardPrice: 329.9,
    description:
      'Tênis casual limpo da linha Aéropostale em branco com aplicação marcante da letra A em preto e recorte traseiro contrastante.',
    material: 'Sintético liso estruturado e solado emborrachado',
  },
  {
    id: 'reserva-r-grey-navy-red',
    brand: 'Reserva',
    name: 'Casual R Recortes',
    colorway: 'Cinza / Marinho / Detalhe Vermelho',
    category: 'casual',
    images: ['/products/IMG_6740.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 319.9,
    cardPrice: 349.9,
    description:
      'Silhueta retrô runner da Reserva com recortes em camurça cinza e marinho, letra R lateral, detalhe vermelho no calcanhar e pica-pau na entressola.',
    material: 'Camurça, couro e solado tratorado bicolor',
  },
  {
    id: 'reserva-r-white-grey-black',
    brand: 'Reserva',
    name: 'Casual R Recortes',
    colorway: 'Branco / Cinza Claro / Preto',
    category: 'casual',
    images: ['/products/IMG_6741.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 319.9,
    cardPrice: 349.9,
    description:
      'Paleta neutra versátil com sobreposições em camurça cinza claro, R escuro na lateral e solado leve com boa tração.',
    material: 'Camurça, sintético e solado tratorado',
  },
  {
    id: 'reserva-rsv-triple-black',
    brand: 'Reserva',
    name: 'RSV All-Black',
    colorway: 'Preto Total',
    category: 'casual',
    images: ['/products/IMG_6748.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 294.9,
    cardPrice: 329.9,
    description:
      'Design discreto todo preto combinando mesh e camurça com assinatura RSV na língua e logo R discreto na lateral.',
    material: 'Camurça e mesh respirável com solado preto',
  },
  {
    id: 'reserva-r-black-suede-offwhite',
    brand: 'Reserva',
    name: 'Camurça R Off-White',
    colorway: 'Preto / Sola Off-White',
    category: 'casual',
    images: ['/products/IMG_7357.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 259.9,
    cardPrice: 279.9,
    description:
      'Cabedal preto em camurça com biqueira perfurada, R pespontado em tom sobre tom e solado reto off-white com pica-pau em relevo.',
    material: 'Camurça, couro perfurado e solado cupsole off-white',
  },
  {
    id: 'reserva-loafer-brown-suede',
    brand: 'Reserva',
    name: 'Loafer Camurça Casual',
    colorway: 'Marrom / Sola Off-White',
    category: 'casual',
    images: ['/products/IMG_7214.webp', '/products/IMG_7215.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 269.9,
    cardPrice: 289.9,
    description:
      'Modelo híbrido calce fácil estilo loafer em camurça marrom com costura mocassim, pica-pau discreto no calcanhar e sola casual off-white.',
    material: 'Camurça macia e solado cupsole off-white com base gum',
  },
  {
    /** TODO: Confirmar a marca exata do modelo IMG_7360.HEIC com o dono da loja */
    id: 'skate-black-suede-gum',
    brand: 'SWERV Select',
    name: 'Camurça Preto Sola Gum',
    colorway: 'Preto / Off-White / Sola Gum',
    category: 'street',
    images: ['/products/IMG_7360.webp'],
    sizes: [39, 40, 41, 42, 43],
    cashPrice: 299.9,
    cardPrice: 329.9,
    description:
      'Tênis minimalista em camurça preta sem logos aparentes, com entressola off-white e base gum para combinar com qualquer produção.',
    material: 'Camurça preta e solado cupsole com base gum',
  },
];

export const ALL_BRANDS: string[] = Array.from(
  new Set(PRODUCTS.map((product) => product.brand)),
).sort((a, b) => a.localeCompare(b, 'pt-BR'));

export const ALL_SIZES: number[] = Array.from(
  new Set(PRODUCTS.flatMap((product) => product.sizes)),
).sort((a, b) => a - b);

export const BRAND_COUNTS: Record<string, number> = PRODUCTS.reduce<Record<string, number>>(
  (acc, product) => {
    acc[product.brand] = (acc[product.brand] ?? 0) + 1;
    return acc;
  },
  {},
);

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
