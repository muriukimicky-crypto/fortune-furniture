import { SPECIAL_BUNDLE_OFFER, formatKsh, getBundleAsProduct } from '../data/homepageData';
import type { CartItem, ProductItem } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SpecialOfferSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function SpecialOfferSection({
  onAddToCart,
  onSelectProduct,
}: SpecialOfferSectionProps) {
  const bundleProduct = getBundleAsProduct();

  return (
    <section id="special-offers" className="scroll-mt-24">
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-aurora-blue/20 via-aurora-purple/20 to-aurora-pink/20 backdrop-blur-xl border border-light-surface-container-lowest shadow-2xl p-4 sm:p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-3.5 sm:gap-5">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-discount-bg text-on-discount-bg font-label text-[11px] sm:text-label-sm">
              {SPECIAL_BUNDLE_OFFER.badgeText}
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              <button
                type="button"
                onClick={() => onSelectProduct(bundleProduct)}
                className="text-left hover:text-light-primary transition-colors"
              >
                {SPECIAL_BUNDLE_OFFER.title}
              </button>
            </h2>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {SPECIAL_BUNDLE_OFFER.description}
            </p>
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="font-headline text-[24px] sm:text-headline-lg text-light-primary tabular-nums">
                {formatKsh(SPECIAL_BUNDLE_OFFER.priceKsh)}
              </span>
              <span className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant line-through tabular-nums">
                {formatKsh(SPECIAL_BUNDLE_OFFER.originalPriceKsh)}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  onAddToCart({
                    id: SPECIAL_BUNDLE_OFFER.id,
                    name: SPECIAL_BUNDLE_OFFER.title,
                    subtitle: 'Living Room Bundle • Sofa + Table + Rug',
                    priceKsh: SPECIAL_BUNDLE_OFFER.priceKsh,
                    imageUrl: SPECIAL_BUNDLE_OFFER.imageUrl,
                    imageAlt: SPECIAL_BUNDLE_OFFER.imageAlt,
                  })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span>{SPECIAL_BUNDLE_OFFER.ctaText}</span>
              </button>
              <span className="font-label text-body-sm sm:text-label-lg text-light-on-surface-variant text-center sm:text-left">
                {SPECIAL_BUNDLE_OFFER.noteText}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <button
              type="button"
              onClick={() => onSelectProduct(bundleProduct)}
              aria-label={`View details for ${SPECIAL_BUNDLE_OFFER.title}`}
              className="block w-full rounded-lg overflow-hidden border border-light-surface-container-lowest shadow-xl h-52 sm:h-64 md:h-80 cursor-pointer group"
            >
              <ResilientImage
                src={SPECIAL_BUNDLE_OFFER.imageUrl}
                alt={SPECIAL_BUNDLE_OFFER.imageAlt}
                fallbackTitle={SPECIAL_BUNDLE_OFFER.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
