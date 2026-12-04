import {
  BEST_SELLING_PRODUCTS,
  BRAND_INFO,
  HERO_CONTENT,
  HERO_TRUST_STATS,
  formatKsh,
} from '../data/homepageData';
import type { CartItem, ProductItem } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function HeroSection({ onAddToCart, onSelectProduct }: HeroSectionProps) {
  const featuredSofa = BEST_SELLING_PRODUCTS[0];

  return (
    <section id="home" className="relative scroll-mt-24">
      {/* MOBILE / COMPACT HERO (< lg): Takes minimal vertical space so shoppers see products right away */}
      <div className="lg:hidden flex flex-col gap-2.5">
        <div className="relative rounded-xl overflow-hidden shadow-xl border border-light-surface-container-lowest">
          <div className="relative h-48 sm:h-60 w-full">
            <ResilientImage
              src={HERO_CONTENT.heroImageUrl}
              alt={HERO_CONTENT.heroImageAlt}
              fallbackTitle="Fortune Furniture Living Collection"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
            />

            <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-discount-bg text-on-discount-bg font-label text-[10px] font-semibold shadow-sm">
                {HERO_CONTENT.seasonalOfferTitle}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white font-label text-[10px]">
                {BRAND_INFO.deliveryCities}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-display text-[22px] leading-tight sm:text-[28px] font-bold text-white drop-shadow-sm">
                  {HERO_CONTENT.headline}
                </h1>
                <p className="font-body text-[12px] sm:text-body-sm text-white/90 mt-0.5 line-clamp-1">
                  {BRAND_INFO.tagline} • {HERO_CONTENT.deliveryBenefitTitle}
                </p>
              </div>
              <a
                href="#bestsellers"
                className="shrink-0 inline-flex items-center gap-1 min-h-[38px] px-3.5 py-2 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-[12px] font-bold shadow-md active:scale-95 transition-transform"
              >
                <span>Shop</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Slim Featured Sofa Quick-Add Strip */}
        <div className="rounded-lg bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest px-3 py-2 shadow-sm flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectProduct(featuredSofa)}
            className="flex items-center gap-2 min-w-0 text-left hover:opacity-80 transition-opacity"
          >
            <span className="px-2 py-0.5 rounded-full bg-discount-bg text-on-discount-bg font-label text-[10px] shrink-0">
              {HERO_CONTENT.featuredProduct.discountLabel}
            </span>
            <span className="font-title text-[13px] font-semibold text-light-on-surface truncate">
              {HERO_CONTENT.featuredProduct.name}
            </span>
          </button>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-title text-[13px] font-bold text-light-primary tabular-nums">
              {formatKsh(HERO_CONTENT.featuredProduct.priceKsh)}
            </span>
            <button
              type="button"
              onClick={() =>
                onAddToCart({
                  id: featuredSofa.id,
                  name: featuredSofa.name,
                  subtitle: featuredSofa.subtitle,
                  priceKsh: featuredSofa.priceKsh,
                  imageUrl: featuredSofa.imageUrl,
                  illustrationId: featuredSofa.illustrationId,
                  imageAlt: featuredSofa.imageAlt,
                })
              }
              className="min-h-[34px] px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] hover:bg-light-primary-container transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP / LAPTOP HERO (lg+) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-center pt-2">
        {/* Left Column: Oversized Editorial Copy & CTAs */}
        <div className="lg:col-span-5 flex flex-col gap-5 z-10">
          <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-surface-container-lowest shadow-sm max-w-full">
            <span className="w-2 h-2 rounded-full bg-aurora-cyan shrink-0" />
            <span className="font-label text-label-sm text-light-on-surface truncate">
              {BRAND_INFO.deliveryCities}
            </span>
          </div>

          <h1 className="font-display text-display-lg xl:text-display-xl text-light-on-surface text-balance">
            {HERO_CONTENT.headline}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#bestsellers"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shadow-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-light-surface-container-lowest/80 backdrop-blur-md border border-light-outline-variant text-light-on-surface font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </a>
          </div>

          {/* Trust Micro-Strip */}
          <div className="grid grid-cols-3 gap-4 pt-2 items-stretch">
            {HERO_TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="h-full rounded-md bg-light-surface-container-lowest/70 backdrop-blur-md border border-light-surface-container-lowest p-3 flex flex-col justify-center"
              >
                <p
                  className={`font-title text-title-lg font-bold ${stat.accentClass} tabular-nums whitespace-nowrap`}
                >
                  {stat.value}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Living Room Visual + Floating Translucent Glass Cards */}
        <div className="lg:col-span-7 relative">
          {/* Glowing Accent Aura Behind Hero Photo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-xl bg-gradient-to-tr from-aurora-cyan/30 via-aurora-purple/25 to-aurora-pink/30 blur-2xl -z-10"
          />

          <div className="relative rounded-xl overflow-hidden bg-light-surface-container-lowest/60 backdrop-blur-xl border border-light-surface-container-lowest p-2.5 shadow-2xl">
            <div className="relative w-full h-[430px] xl:h-[470px] overflow-hidden rounded-lg">
              <ResilientImage
                src={HERO_CONTENT.heroImageUrl}
                alt={HERO_CONTENT.heroImageAlt}
                fallbackTitle="Fortune Furniture Living Collection"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Card 1 (Top Left): Promotional Offer */}
            <div className="flex absolute top-6 left-6 max-w-xs rounded-md bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-surface-container-lowest p-4 shadow-xl items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-aurora-pink to-aurora-purple text-light-on-primary shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  local_offer
                </span>
              </span>
              <div>
                <p className="font-label text-label-sm text-light-tertiary">
                  {HERO_CONTENT.seasonalOfferLabel}
                </p>
                <p className="font-title text-title-md text-light-on-surface">
                  {HERO_CONTENT.seasonalOfferTitle}
                </p>
              </div>
            </div>

            {/* Floating Card 2 (Bottom Left): Customer Benefit */}
            <div className="flex absolute bottom-6 left-6 rounded-md bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-surface-container-lowest px-4 py-3 shadow-xl items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  local_shipping
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  {HERO_CONTENT.deliveryBenefitTitle}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {HERO_CONTENT.deliveryBenefitSubtitle}
                </p>
              </div>
            </div>

            {/* Floating Card 3 (Bottom Right): Featured Product */}
            <div className="absolute bottom-6 right-6 w-64 rounded-md bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest p-4 shadow-xl flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-discount-bg text-on-discount-bg font-label text-label-sm">
                  {HERO_CONTENT.featuredProduct.discountLabel}
                </span>
                <div className="flex items-center gap-1">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-star-gold text-label-lg"
                    aria-hidden="true"
                  >
                    star
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                    {HERO_CONTENT.featuredProduct.rating.toFixed(1)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectProduct(featuredSofa)}
                className="font-title text-title-md text-light-on-surface text-left hover:text-light-primary transition-colors"
              >
                {HERO_CONTENT.featuredProduct.name}
              </button>
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-lg text-light-primary tabular-nums">
                  {formatKsh(HERO_CONTENT.featuredProduct.priceKsh)}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      id: featuredSofa.id,
                      name: featuredSofa.name,
                      subtitle: featuredSofa.subtitle,
                      priceKsh: featuredSofa.priceKsh,
                      imageUrl: featuredSofa.imageUrl,
                      illustrationId: featuredSofa.illustrationId,
                      imageAlt: featuredSofa.imageAlt,
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
