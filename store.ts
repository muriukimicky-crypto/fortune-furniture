import type { FurnitureIllustrationId } from '../components/FurnitureVisual';

export type NavIconKey =
  | 'home'
  | 'shop'
  | 'living-room'
  | 'bedroom'
  | 'dining'
  | 'about'
  | 'contact';

export interface NavLinkItem {
  label: string;
  href: string;
  iconKey: NavIconKey;
  categoryFilter?: string;
  isActive?: boolean;
}

export interface TrustStat {
  value: string;
  label: string;
  accentClass: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  startingPriceKsh: number;
  itemCount: number;
}

export type ProductBadgeVariant = 'discount' | 'bestseller' | 'new';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description?: string;
  specs?: ProductSpec[];
  priceKsh: number;
  originalPriceKsh?: number;
  rating: number;
  badgeText?: string;
  badgeVariant?: ProductBadgeVariant;
  imageUrl?: string;
  illustrationId?: FurnitureIllustrationId;
  imageAlt: string;
}

export interface ProductRatingEntry {
  id: string;
  productId: string;
  stars: number;
  reviewerName?: string;
  comment?: string;
  createdAt: string;
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  priceKsh: number;
  quantity: number;
  imageUrl?: string;
  illustrationId?: FurnitureIllustrationId;
  imageAlt: string;
}

export interface BundleOffer {
  id: string;
  badgeText: string;
  title: string;
  description: string;
  priceKsh: number;
  originalPriceKsh: number;
  ctaText: string;
  noteText: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ValueProp {
  icon: string;
  title: string;
  description: string;
  iconContainerClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  badge: string;
  rating: number;
}

export interface FooterLinkGroup {
  title: string;
  links: Array<{ label: string; href: string; categoryFilter?: string }>;
}
