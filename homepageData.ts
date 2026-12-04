import type {
  BundleOffer,
  CategoryItem,
  FooterLinkGroup,
  NavLinkItem,
  ProductItem,
  Testimonial,
  TrustStat,
  ValueProp,
} from '../types/store';

export function formatKsh(amount: number): string {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

export const WHATSAPP_NUMBER_LOCAL = '0746816845';
export const WHATSAPP_NUMBER_INTL = '254746816845';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Fortune Furniture, I would like to inquire about your furniture.';
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
    message ?? defaultMsg
  )}`;
}

export const BRAND_INFO = {
  name: 'FORTUNE FURNITURE',
  tagline: 'Comfort Meets Affordability',
  // PLACEHOLDER: Verify active delivery cities before launch
  deliveryCities: 'Nairobi • Mombasa • Kisumu • Nakuru',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', iconKey: 'home', isActive: true },
  { label: 'Shop', href: '#bestsellers', iconKey: 'shop', categoryFilter: 'All' },
  {
    label: 'Living Room',
    href: '#bestsellers',
    iconKey: 'living-room',
    categoryFilter: 'Living Room',
  },
  {
    label: 'Bedroom',
    href: '#bestsellers',
    iconKey: 'bedroom',
    categoryFilter: 'Bedroom',
  },
  {
    label: 'Dining',
    href: '#bestsellers',
    iconKey: 'dining',
    categoryFilter: 'Dining',
  },
  { label: 'About Us', href: '#why-fortune', iconKey: 'about' },
  { label: 'Contact', href: '#contact', iconKey: 'contact' },
];

// PLACEHOLDER: Verify customer count, rating, and delivery turnaround metrics
export const HERO_TRUST_STATS: TrustStat[] = [
  { value: '3,200+', label: 'Kenyan Homes', accentClass: 'text-light-primary' },
  { value: '4.9 / 5', label: 'Verified Rating', accentClass: 'text-light-secondary' },
  { value: '2–5 Days', label: 'Fast Delivery', accentClass: 'text-light-tertiary' },
];

export const HERO_CONTENT = {
  headline: 'Transform Your Space. Love Your Home.',
  subheadline:
    'Discover beautiful, affordable furniture designed to make every space feel like home.',
  primaryCta: 'Explore Furniture',
  secondaryCta: 'View Collections',
  heroImageUrl: '/src/assets/images/hero_living_room_1796312673582.jpg',
  heroImageAlt:
    'Contemporary Kenyan living room with a plush curved sofa, travertine coffee table, and indoor greenery',
  // PLACEHOLDER: Verify seasonal offer, delivery threshold, and M-Pesa readiness
  seasonalOfferLabel: 'SEASONAL OFFER',
  seasonalOfferTitle: 'Save up to 25% on Living Sets',
  deliveryBenefitTitle: 'Free Nairobi Delivery',
  deliveryBenefitSubtitle: 'Orders over KSh 35,000 • M-Pesa Ready',
  featuredProduct: {
    name: 'Kilimani Velvet 3-Seater',
    discountLabel: '-20% OFF',
    rating: 4.9,
    priceKsh: 48500,
  },
};

// PLACEHOLDER: Item counts (42, 31, 24, 19) are design placeholders until connected to live catalog inventory
export const CATEGORIES: CategoryItem[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    href: '#bestsellers',
    imageUrl: '/src/assets/images/nairobi_living_bundle_1796312675257.jpg',
    imageAlt: 'Modern living room sofa and accent table',
    startingPriceKsh: 14500,
    itemCount: 42,
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    href: '#bestsellers',
    imageUrl: '/src/assets/images/karen_boucle_bed_1796312674531.jpg',
    imageAlt: 'Serene modern bedroom with upholstered bed',
    startingPriceKsh: 12000,
    itemCount: 31,
  },
  {
    id: 'dining',
    name: 'Dining',
    href: '#bestsellers',
    imageUrl: '/src/assets/images/mombasa_dining_set_1796312675686.jpg',
    imageAlt: 'Solid oak 6-seater dining table and chairs',
    startingPriceKsh: 28900,
    itemCount: 24,
  },
  {
    id: 'home-office',
    name: 'Home Office',
    href: '#bestsellers',
    imageUrl: '/src/assets/images/home_office_bookshelf_1796312675664.jpg',
    imageAlt: 'Bright modern home office desk and ergonomic chair',
    startingPriceKsh: 11500,
    itemCount: 19,
  },
];

export const BEST_SELLING_PRODUCTS: ProductItem[] = [
  {
    id: 'kilimani-velvet-3-seater',
    name: 'Kilimani Velvet 3-Seater',
    category: 'Living Room',
    subtitle: 'Living Room • Solid Cypress Frame',
    description:
      'Tailored for warm Kenyan living rooms, the Kilimani Velvet 3-Seater pairs plush, soft-touch velvet upholstery with a sturdy solid cypress inner frame for lasting everyday comfort.',
    specs: [
      { label: 'Room', value: 'Living Room' },
      { label: 'Seating', value: '3-Seater' },
      { label: 'Structure', value: 'Solid Cypress Frame' },
      { label: 'Upholstery', value: 'Soft Plush Velvet' },
    ],
    priceKsh: 48500,
    originalPriceKsh: 60000,
    rating: 4.9,
    badgeText: '-20% OFF',
    badgeVariant: 'discount',
    imageUrl: '/src/assets/images/kilimani_velvet_sofa_1796312674653.jpg',
    imageAlt: 'Kilimani Velvet 3-Seater Sofa',
  },
  {
    id: 'nairobi-mvule-coffee-table',
    name: 'Nairobi Mvule Coffee Table',
    category: 'Living Room',
    subtitle: 'Living Room • Tempered Glass Top',
    description:
      'A sculpted centerpiece blending rich mvule timber warmth with a sleek tempered glass surface that keeps apartments and lounges feeling bright and open.',
    specs: [
      { label: 'Room', value: 'Living Room' },
      { label: 'Tabletop', value: 'Tempered Glass' },
      { label: 'Base', value: 'Mvule Hardwood' },
      { label: 'Shape', value: 'Round Centerpiece' },
    ],
    priceKsh: 16800,
    originalPriceKsh: 19800,
    rating: 4.8,
    badgeText: '-15% OFF',
    badgeVariant: 'discount',
    illustrationId: 'mvule-coffee-table',
    imageAlt: 'Nairobi Round Mvule Coffee Table',
  },
  {
    id: 'karen-boucle-queen-bed',
    name: 'Karen Bouclé Queen Bed',
    category: 'Bedroom',
    subtitle: 'Bedroom • 5x6 Upholstered Headboard',
    description:
      'Sink back into textured bouclé comfort with a supportive 5x6 queen bed frame designed to bring serene hotel-inspired calm to your bedroom.',
    specs: [
      { label: 'Room', value: 'Bedroom' },
      { label: 'Bed Size', value: '5x6 Queen' },
      { label: 'Headboard', value: 'Upholstered Bouclé' },
      { label: 'Care', value: 'Gentle Dry Brush' },
    ],
    priceKsh: 39900,
    rating: 4.9,
    badgeText: 'BESTSELLER',
    badgeVariant: 'bestseller',
    imageUrl: '/src/assets/images/karen_boucle_bed_1796312674531.jpg',
    imageAlt: 'Karen Bouclé Queen Bed Frame',
  },
  {
    id: 'mombasa-6-seater-dining-set',
    name: 'Mombasa 6-Seater Dining Set',
    category: 'Dining',
    subtitle: 'Dining • Solid Oak & Linen Chairs',
    description:
      'Built for family dinners and weekend hosting, featuring a generous solid oak dining table paired with six breathable linen-upholstered chairs.',
    specs: [
      { label: 'Room', value: 'Dining' },
      { label: 'Capacity', value: '6-Seater Table + Chairs' },
      { label: 'Table Wood', value: 'Solid Oak Finish' },
      { label: 'Chair Fabric', value: 'Woven Linen' },
    ],
    priceKsh: 54000,
    originalPriceKsh: 60000,
    rating: 4.8,
    badgeText: '-10% OFF',
    badgeVariant: 'discount',
    imageUrl: '/src/assets/images/mombasa_dining_set_1796312675686.jpg',
    imageAlt: 'Mombasa 6-Seater Oak Dining Set',
  },
];

// PLACEHOLDER: Verify bundle pricing, installment terms, and assembly offer
export const SPECIAL_BUNDLE_OFFER: BundleOffer = {
  id: 'nairobi-living-room-bundle',
  badgeText: 'LIMITED TIME OFFER • SAVE KSh 18,500',
  title: 'The Nairobi Living Room Bundle',
  description:
    'Pair our signature L-shaped sectional sofa with a solid mvule coffee table and woven accent rug. Pay via M-Pesa or split into 3 monthly installments.',
  priceKsh: 74500,
  originalPriceKsh: 93000,
  ctaText: 'Claim Bundle Offer',
  noteText: 'Free assembly in Nairobi',
  imageUrl: '/src/assets/images/nairobi_living_bundle_1796312675257.jpg',
  imageAlt:
    'Sunlit apartment living room featuring L-shaped sofa and coffee table bundle',
};

export const NEW_ARRIVAL_PRODUCTS: ProductItem[] = [
  {
    id: 'westlands-velvet-armchair',
    name: 'Westlands Velvet Armchair',
    category: 'Living Room',
    subtitle: 'Living Room • Blush Rose Velvet',
    description:
      'A sculptural single-seater accent chair upholstered in blush rose velvet with a channel-tufted back, ideal for reading corners and living spaces.',
    specs: [
      { label: 'Room', value: 'Living Room / Study' },
      { label: 'Seating', value: 'Single Accent Chair' },
      { label: 'Upholstery', value: 'Blush Rose Velvet' },
      { label: 'Detail', value: 'Tapered Timber Legs' },
    ],
    priceKsh: 24500,
    rating: 5.0,
    badgeText: 'NEW',
    badgeVariant: 'new',
    illustrationId: 'velvet-armchair',
    imageAlt: 'Westlands Blush Velvet Armchair',
  },
  {
    id: 'lavington-fluted-tv-console',
    name: 'Lavington Fluted TV Console',
    category: 'Living Room',
    subtitle: 'Living Room • Fits up to 75" TV',
    description:
      'Clean architectural fluted doors conceal everyday clutter while an open center shelf neatly organizes decoders, consoles, and living room media.',
    specs: [
      { label: 'Room', value: 'Living Room' },
      { label: 'Screen Fit', value: 'Up to 75" TV' },
      { label: 'Storage', value: 'Fluted Cabinets + Shelf' },
      { label: 'Finish', value: 'Warm Oak Tone' },
    ],
    priceKsh: 29900,
    originalPriceKsh: 34000,
    rating: 4.8,
    badgeText: '-12% OFF',
    badgeVariant: 'discount',
    illustrationId: 'fluted-tv-console',
    imageAlt: 'Lavington Fluted TV Console',
  },
  {
    id: 'runda-open-oak-bookshelf',
    name: 'Runda Open Oak Bookshelf',
    category: 'Home Office',
    subtitle: 'Home Office • 5-Tier Steel & Oak',
    description:
      'Five airy open shelves supported by a sleek steel frame keep books, plants, and workspace essentials organized in home offices or living rooms.',
    specs: [
      { label: 'Room', value: 'Home Office / Living' },
      { label: 'Levels', value: '5-Tier Open Shelving' },
      { label: 'Materials', value: 'Steel & Oak Finish' },
      { label: 'Style', value: 'Open Modern Silhouette' },
    ],
    priceKsh: 19500,
    rating: 4.9,
    badgeText: 'NEW',
    badgeVariant: 'new',
    imageUrl: '/src/assets/images/home_office_bookshelf_1796312675664.jpg',
    imageAlt: 'Runda Open Oak Bookshelf',
  },
  {
    id: 'kileleshwa-walnut-nightstand',
    name: 'Kileleshwa Walnut Nightstand',
    category: 'Bedroom',
    subtitle: 'Bedroom • Soft-Close Drawers',
    description:
      'A compact bedside table finished in deep walnut tones with two smooth soft-close drawers for effortless evening storage.',
    specs: [
      { label: 'Room', value: 'Bedroom' },
      { label: 'Drawers', value: '2 Soft-Close Drawers' },
      { label: 'Finish', value: 'Rich Walnut Tone' },
      { label: 'Use', value: 'Bedside & Lamp Table' },
    ],
    priceKsh: 12400,
    rating: 4.7,
    badgeText: 'NEW',
    badgeVariant: 'new',
    illustrationId: 'walnut-nightstand',
    imageAlt: 'Kileleshwa Walnut Nightstand',
  },
];

// PLACEHOLDER: Verify delivery coverage, pricing policy, and M-Pesa Till/installment details
export const VALUE_PROPOSITIONS: ValueProp[] = [
  {
    icon: 'verified',
    title: 'Solid Kenyan Timber',
    description:
      'Kiln-dried cypress and mvule frames built to last through years of family life.',
    iconContainerClass: 'bg-light-surface-container text-light-primary',
  },
  {
    icon: 'payments',
    title: 'Honest KSh Pricing',
    description:
      'Direct workshop-to-home pricing with zero showroom markups and clear totals.',
    iconContainerClass:
      'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    icon: 'local_shipping',
    title: 'Countrywide Delivery',
    description:
      'Free Nairobi delivery over KSh 35,000, plus reliable dispatch to Mombasa, Kisumu, and Eldoret.',
    iconContainerClass: 'bg-light-surface-container text-light-tertiary',
  },
  {
    icon: 'smartphone',
    title: 'M-Pesa & Installments',
    description:
      'Pay seamlessly with M-Pesa Till or split larger orders into flexible monthly plans.',
    iconContainerClass: 'bg-light-surface-container text-light-primary',
  },
];

// PLACEHOLDER: Sample customer testimonials from Stitch prototype; replace with verified customer reviews
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'wanjiku-mwangi',
    quote:
      '"The Kilimani 3-Seater transformed our apartment. Delivery to Kileleshwa took two days and the team assembled everything cleanly."',
    author: 'Wanjiku Mwangi',
    location: 'Kileleshwa, Nairobi',
    badge: 'Verified Buyer',
    rating: 5,
  },
  {
    id: 'brian-ochieng',
    quote:
      '"Unbeatable value in KSh. We furnished our entire dining room for under sixty thousand and guests always ask where we bought the set."',
    author: 'Brian Ochieng',
    location: 'Nyali, Mombasa',
    badge: 'Verified Buyer',
    rating: 5,
  },
  {
    id: 'amina-kassim',
    quote:
      '"Being able to pay with M-Pesa and inspect the Karen Bouclé Bed in person at their Ngong Road showroom gave me complete peace of mind."',
    author: 'Amina Kassim',
    location: 'Westlands, Nairobi',
    badge: 'Verified Buyer',
    rating: 5,
  },
];

// PLACEHOLDER: Verify subscriber count (12,000+) and welcome voucher offer (KSh 2,500)
export const NEWSLETTER_CONTENT = {
  eyebrow: 'JOIN 12,000+ KENYAN HOMEOWNERS',
  headline: 'Get KSh 2,500 Off Your First Order',
  description:
    'Receive early access to seasonal clearance sales, new Nairobi showroom arrivals, and interior styling tips.',
  placeholder: 'wanjiku@example.co.ke',
  buttonLabel: 'Subscribe for Offers',
  demoFeedback:
    'Asante! Check your inbox for your KSh 2,500 welcome voucher.',
};

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Shop Categories',
    links: [
      { label: 'Living Room Sofas', href: '#bestsellers', categoryFilter: 'Living Room' },
      { label: 'Bedroom & Beds', href: '#bestsellers', categoryFilter: 'Bedroom' },
      { label: 'Dining Tables & Sets', href: '#bestsellers', categoryFilter: 'Dining' },
      { label: 'Home Office Desks', href: '#bestsellers', categoryFilter: 'Home Office' },
      { label: 'Special Offers', href: '#special-offers' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Nairobi & Countrywide Delivery', href: '#why-fortune' },
      { label: 'M-Pesa & Installment Plans', href: '#why-fortune' },
      { label: '2-Year Structural Warranty', href: '#why-fortune' },
      { label: 'Care & Timber Guide', href: '#why-fortune' },
    ],
  },
];

// PLACEHOLDER: Verify showroom address, email, hours, and M-Pesa Till number before launch
export const CONTACT_INFO = {
  address: 'Ngong Road Showroom, Prestige Plaza Wing B, Nairobi',
  phone: WHATSAPP_NUMBER_LOCAL,
  whatsappLabel: `WhatsApp: ${WHATSAPP_NUMBER_LOCAL}`,
  email: 'hello@fortunefurniture.co.ke',
  hours: 'Mon–Sat: 8:30 AM – 6:30 PM',
  copyright: '© 2026 Fortune Furniture Kenya. All prices in KSh (VAT inclusive).',
  mpesaFooterNote: 'Crafted for Kenyan Homes • M-Pesa Till 542190',
};

const PRODUCT_SEARCH_KEYWORDS: Record<
  string,
  { primary: string[]; secondary: string[] }
> = {
  'kilimani-velvet-3-seater': {
    primary: ['sofa', 'couch', 'settee', '3 seater', 'three seater', 'velvet sofa'],
    secondary: ['cypress', 'living room', 'kilimani', 'seater'],
  },
  'nairobi-mvule-coffee-table': {
    primary: ['coffee table', 'center table', 'table'],
    secondary: ['mvule', 'glass top', 'glass table', 'round table', 'living room', 'nairobi'],
  },
  'karen-boucle-queen-bed': {
    primary: ['bed', 'queen bed', '5x6 bed', 'bed frame'],
    secondary: ['boucle', 'upholstered', 'headboard', 'bedroom', 'karen'],
  },
  'mombasa-6-seater-dining-set': {
    primary: ['dining set', 'dining table', 'table'],
    secondary: ['6 seater', 'six seater', 'dining chair', 'oak', 'linen', 'mombasa'],
  },
  'westlands-velvet-armchair': {
    primary: ['armchair', 'chair', 'accent chair'],
    secondary: ['velvet', 'single seater', 'lounge chair', 'blush', 'rose', 'pink', 'westlands'],
  },
  'lavington-fluted-tv-console': {
    primary: ['tv console', 'tv stand', 'tv unit', 'console'],
    secondary: ['media console', 'entertainment unit', 'tv cabinet', 'fluted', '75', 'lavington'],
  },
  'runda-open-oak-bookshelf': {
    primary: ['bookshelf', 'bookcase', 'shelf'],
    secondary: ['rack', 'oak', 'steel', '5 tier', 'home office', 'study', 'office', 'runda'],
  },
  'kileleshwa-walnut-nightstand': {
    primary: ['nightstand', 'bedside table', 'bedside cabinet'],
    secondary: ['side table', 'drawer', 'walnut', 'bedroom', 'kileleshwa'],
  },
  'nairobi-living-room-bundle': {
    primary: ['bundle', 'living room bundle', 'living room set'],
    secondary: ['l shaped sofa', 'sectional sofa', 'corner sofa', 'sofa', 'couch', 'coffee table', 'table', 'rug', 'offer', 'deal'],
  },
};

function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function stemSearchToken(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith('shelves')) return `${token.slice(0, -7)}shelf`;
  if (token.endsWith('ches') || token.endsWith('shes') || token.endsWith('xes')) {
    return token.slice(0, -2);
  }
  if (token.endsWith('ies') && token.length > 4) {
    return `${token.slice(0, -3)}y`;
  }
  if (token.endsWith('s') && !token.endsWith('ss')) {
    return token.slice(0, -1);
  }
  return token;
}

function tokenizeNormalized(text: string): string[] {
  const normalized = normalizeSearchText(text);
  if (!normalized) return [];
  return normalized.split(/\s+/).filter(Boolean);
}

function matchesToken(candidateToken: string, queryTerm: string): boolean {
  const stemmedCandidate = stemSearchToken(candidateToken);
  const stemmedTerm = stemSearchToken(queryTerm);

  if (candidateToken === queryTerm || stemmedCandidate === stemmedTerm) {
    return true;
  }
  if (queryTerm.length >= 2) {
    return (
      candidateToken.startsWith(queryTerm) ||
      stemmedCandidate.startsWith(stemmedTerm)
    );
  }
  return false;
}

function scoreProductAgainstQuery(
  item: ProductItem,
  rawQuery: string
): number {
  const normalizedQuery = normalizeSearchText(rawQuery);
  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);
  if (queryTerms.length === 0) return 1;

  const meta = PRODUCT_SEARCH_KEYWORDS[item.id] ?? {
    primary: [],
    secondary: [],
  };

  const normalizedName = normalizeSearchText(item.name);
  const nameTokens = tokenizeNormalized(item.name);
  const primaryText = meta.primary.map(normalizeSearchText);
  const primaryTokens = tokenizeNormalized(meta.primary.join(' '));
  const secondaryText = meta.secondary.map(normalizeSearchText);
  const secondaryTokens = tokenizeNormalized(meta.secondary.join(' '));
  const subtitleTokens = tokenizeNormalized(item.subtitle);
  const categoryTokens = tokenizeNormalized(item.category);

  // Every query term must meaningfully match at least one real field/keyword
  for (const term of queryTerms) {
    const matched =
      nameTokens.some((t) => matchesToken(t, term)) ||
      primaryTokens.some((t) => matchesToken(t, term)) ||
      secondaryTokens.some((t) => matchesToken(t, term)) ||
      subtitleTokens.some((t) => matchesToken(t, term)) ||
      categoryTokens.some((t) => matchesToken(t, term));

    if (!matched) {
      return 0;
    }
  }

  let score = 0;

  // Full phrase bonuses
  if (normalizedName.includes(normalizedQuery)) {
    score += 140;
  }
  if (primaryText.some((p) => p === normalizedQuery)) {
    score += 110;
  } else if (primaryText.some((p) => p.includes(normalizedQuery))) {
    score += 75;
  }
  if (secondaryText.some((s) => s === normalizedQuery)) {
    score += 45;
  }

  // Per-term weighted scoring
  for (const term of queryTerms) {
    const stemmedTerm = stemSearchToken(term);
    if (nameTokens.some((t) => t === term || stemSearchToken(t) === stemmedTerm)) {
      score += 90;
    } else if (nameTokens.some((t) => matchesToken(t, term))) {
      score += 60;
    }

    if (primaryTokens.some((t) => t === term || stemSearchToken(t) === stemmedTerm)) {
      score += 70;
    } else if (primaryTokens.some((t) => matchesToken(t, term))) {
      score += 45;
    }

    if (secondaryTokens.some((t) => t === term || stemSearchToken(t) === stemmedTerm)) {
      score += 30;
    } else if (secondaryTokens.some((t) => matchesToken(t, term))) {
      score += 15;
    }

    if (subtitleTokens.some((t) => matchesToken(t, term))) {
      score += 20;
    }

    if (categoryTokens.some((t) => matchesToken(t, term))) {
      score += 10;
    }
  }

  return score;
}

export function getBundleAsProduct(): ProductItem {
  return {
    id: SPECIAL_BUNDLE_OFFER.id,
    name: SPECIAL_BUNDLE_OFFER.title,
    category: 'Living Room',
    subtitle: 'Living Room Bundle • Sofa + Table + Rug',
    description: SPECIAL_BUNDLE_OFFER.description,
    specs: [
      { label: 'Room', value: 'Living Room Set' },
      { label: 'Includes', value: 'L-Shaped Sofa + Table + Rug' },
      { label: 'Savings', value: 'KSh 18,500 Bundle Discount' },
      { label: 'Note', value: SPECIAL_BUNDLE_OFFER.noteText },
    ],
    priceKsh: SPECIAL_BUNDLE_OFFER.priceKsh,
    originalPriceKsh: SPECIAL_BUNDLE_OFFER.originalPriceKsh,
    rating: 4.9,
    badgeText: 'SAVE KSh 18,500',
    badgeVariant: 'discount',
    imageUrl: SPECIAL_BUNDLE_OFFER.imageUrl,
    imageAlt: SPECIAL_BUNDLE_OFFER.imageAlt,
  };
}

export function getAllSearchableProducts(): ProductItem[] {
  return [...BEST_SELLING_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, getBundleAsProduct()];
}

export function filterCatalogByQuery(query: string): ProductItem[] {
  const allItems = getAllSearchableProducts();
  const trimmed = query.trim();
  if (!trimmed) return allItems;

  return allItems
    .map((item, index) => ({
      item,
      index,
      score: scoreProductAgainstQuery(item, trimmed),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}
