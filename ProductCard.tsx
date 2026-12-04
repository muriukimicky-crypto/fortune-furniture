import { MessageCircle, ShoppingBag } from 'lucide-react';
import {
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  formatKsh,
} from '../data/homepageData';
import type { CartItem, ProductBadgeVariant, ProductItem } from '../types/store';
import { FurnitureVisual } from './FurnitureVisual';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: ProductItem;
  displayRating?: number;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onSelectProduct?: (product: ProductItem) => void;
}

function getBadgeClasses(variant?: ProductBadgeVariant): string {
  switch (variant) {
    case 'discount':
      return 'bg-discount-bg text-on-discount-bg';
    case 'bestseller':
      return 'bg-light-secondary text-light-on-secondary';
    case 'new':
    default:
      return 'bg-light-primary text-light-on-primary';
  }
}

export function ProductCard({
  product,
  displayRating,
  onAddToCart,
  onSelectProduct,
}: ProductCardProps) {
  const inquiryHref = buildWhatsAppUrl(
    `Hello Fortune Furniture, I would like to inquire about "${product.name}" (${formatKsh(
      product.priceKsh
    )}).`
  );
  const effectiveRating = displayRating ?? product.rating;

  return (
    <article className="h-full rounded-md bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest p-2.5 sm:p-4 shadow-md sm:shadow-lg hover:-translate-y-1 transition-transform duration-card-hover ease-card-hover flex flex-col justify-between gap-2.5 sm:gap-4 group">
      <button
        type="button"
        onClick={() => onSelectProduct?.(product)}
        aria-label={`View details and rate ${product.name}`}
        className="flex flex-col gap-2 sm:gap-3 text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT cursor-pointer"
      >
        <span className="relative block w-full overflow-hidden rounded-DEFAULT h-32 sm:h-48 lg:h-52 bg-light-surface-container-low">
          {product.imageUrl ? (
            <ResilientImage
              src={product.imageUrl}
              alt={product.imageAlt}
              fallbackTitle={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <FurnitureVisual
              illustrationId={product.illustrationId ?? 'mvule-coffee-table'}
              title={product.imageAlt}
            />
          )}
          {product.badgeText && (
            <span
              className={`absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-label text-[10px] sm:text-label-sm ${getBadgeClasses(
                product.badgeVariant
              )}`}
            >
              {product.badgeText}
            </span>
          )}
        </span>
        <span className="flex flex-col gap-0.5 sm:gap-1 w-full">
          <span className="font-title text-[13px] sm:text-title-md font-bold sm:font-semibold text-light-on-surface line-clamp-1 sm:line-clamp-none group-hover:text-light-primary transition-colors">
            {product.name}
          </span>
          <span className="font-body text-[11px] sm:text-body-sm text-light-on-surface-variant truncate">
            {product.subtitle}
          </span>
        </span>
        <span className="flex items-center justify-between gap-1.5 sm:gap-2 w-full">
          <span className="flex items-baseline gap-1.5 sm:gap-2 min-w-0">
            <span className="font-title text-[14px] sm:text-title-lg font-bold text-light-primary tabular-nums truncate">
              {formatKsh(product.priceKsh)}
            </span>
            {product.originalPriceKsh !== undefined && (
              <span className="hidden sm:inline font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                {formatKsh(product.originalPriceKsh)}
              </span>
            )}
          </span>
          <span className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <span
              className="material-symbols-outlined material-symbols-filled text-star-gold text-[14px] sm:text-label-lg"
              aria-hidden="true"
            >
              star
            </span>
            <span className="font-label text-[11px] sm:text-label-sm text-light-on-surface tabular-nums">
              {effectiveRating.toFixed(1)}
            </span>
          </span>
        </span>
      </button>
      <footer className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={() =>
            onAddToCart({
              id: product.id,
              name: product.name,
              subtitle: product.subtitle,
              priceKsh: product.priceKsh,
              imageUrl: product.imageUrl,
              illustrationId: product.illustrationId,
              imageAlt: product.imageAlt,
            })
          }
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 flex-1 min-h-[38px] sm:min-h-[44px] px-2.5 sm:px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-[12px] sm:text-label-lg whitespace-nowrap hover:bg-light-primary-container active:scale-[0.98] transition-all duration-state-change"
        >
          <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
          <span>
            Add<span className="hidden sm:inline"> to Cart</span>
          </span>
        </button>
        <a
          href={inquiryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inquire about ${product.name} on WhatsApp`}
          title={`Inquire on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-[#128C7E] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-colors duration-state-change shrink-0"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
