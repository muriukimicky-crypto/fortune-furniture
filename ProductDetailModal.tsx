import {
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  formatKsh,
  getAllSearchableProducts,
} from '../data/homepageData';
import type { CartItem, ProductItem, ProductRatingEntry } from '../types/store';
import { FurnitureVisual } from './FurnitureVisual';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  ratings: ProductRatingEntry[];
  isWishlisted: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onSubmitRating: (entry: {
    productId: string;
    stars: number;
    reviewerName?: string;
    comment?: string;
  }) => void;
}

const STAR_LABELS: Record<number, string> = {
  1: 'Needs improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very good',
  5: 'Loved it!',
};

export function ProductDetailModal({
  product,
  ratings,
  isWishlisted,
  onClose,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onSubmitRating,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedStars, setSelectedStars] = useState(0);
  const [hoveredStars, setHoveredStars] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [comment, setComment] = useState('');
  const [ratingSavedNotice, setRatingSavedNotice] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setQuantity(1);
    setSelectedStars(0);
    setHoveredStars(0);
    setReviewerName('');
    setComment('');
    setRatingSavedNotice(false);
    scrollAreaRef.current?.scrollTo({ top: 0 });
    mobileScrollRef.current?.scrollTo({ top: 0 });
  }, [product?.id]);

  const isOpen = Boolean(product);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const productRatings = useMemo(() => {
    if (!product) return [];
    return ratings.filter((r) => r.productId === product.id);
  }, [product, ratings]);

  const effectiveRating = useMemo(() => {
    if (!product) return 0;
    if (productRatings.length === 0) return product.rating;
    const sum =
      product.rating + productRatings.reduce((acc, r) => acc + r.stars, 0);
    return Number((sum / (1 + productRatings.length)).toFixed(1));
  }, [product, productRatings]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const all = getAllSearchableProducts().filter((p) => p.id !== product.id);
    const sameCategory = all.filter((p) => p.category === product.category);
    const others = all.filter((p) => p.category !== product.category);
    return [...sameCategory, ...others].slice(0, 3);
  }, [product]);

  const handleRatingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product || selectedStars < 1) return;

    onSubmitRating({
      productId: product.id,
      stars: selectedStars,
      reviewerName: reviewerName.trim() || undefined,
      comment: comment.trim() || undefined,
    });

    setSelectedStars(0);
    setHoveredStars(0);
    setReviewerName('');
    setComment('');
    setRatingSavedNotice(true);
  };

  const savingsKsh =
    product?.originalPriceKsh && product.originalPriceKsh > product.priceKsh
      ? product.originalPriceKsh - product.priceKsh
      : 0;

  const totalLineKsh = product ? product.priceKsh * quantity : 0;

  const whatsappInquiryUrl = product
    ? buildWhatsAppUrl(
        `Hello Fortune Furniture! I would like to ask about "${product.name}" (Qty: ${quantity}, ${formatKsh(
          totalLineKsh
        )}). Please share availability and delivery details.`
      )
    : '';

  const activeStarValue = hoveredStars || selectedStars;

  return (
    <AnimatePresence>
      {product && (
        <div
          key="product-detail-dialog"
          className="fixed inset-0 z-[60] flex items-end md:items-center justify-center md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-light-scrim/50 backdrop-blur-sm"
        />

        {/* Modal Container (Bottom Sheet on Phone, Split Showcase on Laptop) */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          className="relative z-10 w-full max-w-4xl max-h-[92dvh] md:max-h-[88vh] rounded-t-3xl md:rounded-xl bg-light-surface-container-lowest/98 backdrop-blur-2xl border border-light-surface-container-lowest shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Mobile Drag Handle */}
          <div className="md:hidden pt-2.5 pb-1 flex justify-center shrink-0">
            <span className="w-10 h-1.5 rounded-full bg-light-outline-variant/60" />
          </div>

          {/* Floating Close & Wishlist Controls */}
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from favorites`
                  : `Save ${product.name} to favorites`
              }
              className={`w-10 h-10 rounded-full inline-flex items-center justify-center border shadow-sm transition-colors ${
                isWishlisted
                  ? 'bg-discount-bg text-white border-discount-bg'
                  : 'bg-light-surface-container-lowest/90 text-light-on-surface border-light-outline-variant/60 hover:text-discount-bg'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product menu"
              className="w-10 h-10 rounded-full inline-flex items-center justify-center bg-light-surface-container-lowest/90 border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container shadow-sm transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main Split Content */}
          <div
            ref={mobileScrollRef}
            className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-y-auto md:overflow-hidden"
          >
            {/* Left Showcase Visual */}
            <div className="md:col-span-5 bg-light-surface-container-low/60 p-3 sm:p-5 flex flex-col justify-between gap-3 shrink-0 md:border-r md:border-light-outline-variant/30">
              <div className="relative rounded-xl overflow-hidden bg-light-surface-container h-52 sm:h-64 md:h-full md:min-h-[300px] shadow-inner">
                {product.imageUrl ? (
                  <ResilientImage
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FurnitureVisual
                    illustrationId={
                      product.illustrationId ?? 'mvule-coffee-table'
                    }
                    title={product.imageAlt}
                  />
                )}
                {product.badgeText && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-discount-bg text-on-discount-bg font-label text-label-sm shadow-sm">
                    {product.badgeText}
                  </span>
                )}
                {savingsKsh > 0 && (
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-md text-light-primary font-label text-label-sm shadow-sm tabular-nums">
                    Save {formatKsh(savingsKsh)}
                  </span>
                )}
              </div>

              <div className="hidden md:flex items-center justify-between gap-2 px-1 text-body-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-light-primary" aria-hidden="true" />
                  <span>Crafted for Kenyan Homes</span>
                </span>
                <span className="font-label text-label-sm text-light-secondary">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Right Scrollable Information, Specs, Rating & Related Pieces */}
            <div className="md:col-span-7 flex flex-col min-h-0 md:overflow-hidden">
              <div
                ref={scrollAreaRef}
                className="flex-1 md:overflow-y-auto p-4 sm:p-6 flex flex-col gap-5"
              >
                {/* Title, Rating & Pricing */}
                <div className="flex flex-col gap-2 md:pr-20">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-label text-label-sm text-light-secondary uppercase tracking-wide">
                      {product.category}
                    </span>
                    <span className="text-light-outline-variant" aria-hidden="true">
                      •
                    </span>
                    <div className="inline-flex items-center gap-1">
                      <Star
                        className="w-4 h-4 text-star-gold fill-star-gold"
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                        {effectiveRating.toFixed(1)}
                      </span>
                      {productRatings.length > 0 && (
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          ({productRatings.length} saved{' '}
                          {productRatings.length === 1 ? 'rating' : 'ratings'})
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="font-display text-[24px] leading-tight sm:text-headline-lg text-light-on-surface">
                    {product.name}
                  </h2>
                  <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                    {product.subtitle}
                  </p>

                  <div className="flex flex-wrap items-baseline gap-3 pt-1">
                    <span className="font-headline text-[26px] sm:text-headline-lg text-light-primary tabular-nums">
                      {formatKsh(product.priceKsh)}
                    </span>
                    {product.originalPriceKsh !== undefined && (
                      <span className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant line-through tabular-nums">
                        {formatKsh(product.originalPriceKsh)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                {product.description && (
                  <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                    {product.description}
                  </p>
                )}

                {/* Key Specifications Grid */}
                {product.specs && product.specs.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-DEFAULT bg-light-surface-container-low/80 border border-light-outline-variant/40 px-3 py-2.5"
                      >
                        <p className="font-label text-[11px] text-light-on-surface-variant">
                          {spec.label}
                        </p>
                        <p className="font-title text-[13px] sm:text-title-md text-light-on-surface truncate">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interactive Star Rating & Review Box */}
                <div className="rounded-xl bg-gradient-to-br from-light-surface-container-low via-light-surface-container-lowest to-aurora-purple/10 border border-light-outline-variant/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      Rate this Piece
                    </h3>
                    {activeStarValue > 0 && (
                      <span className="font-label text-label-sm text-light-primary">
                        {STAR_LABELS[activeStarValue]} ({activeStarValue}/5)
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleRatingSubmit} className="flex flex-col gap-3">
                    <div
                      className="flex items-center gap-1.5"
                      role="radiogroup"
                      aria-label={`Rate ${product.name} from 1 to 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const isFilled = starValue <= activeStarValue;
                        return (
                          <button
                            key={starValue}
                            type="button"
                            onClick={() => {
                              setSelectedStars(starValue);
                              setRatingSavedNotice(false);
                            }}
                            onMouseEnter={() => setHoveredStars(starValue)}
                            onMouseLeave={() => setHoveredStars(0)}
                            aria-label={`${starValue} ${
                              starValue === 1 ? 'star' : 'stars'
                            }`}
                            className="w-10 h-10 rounded-full inline-flex items-center justify-center hover:bg-star-gold/15 transition-colors"
                          >
                            <Star
                              className={`w-6 h-6 transition-transform ${
                                isFilled
                                  ? 'text-star-gold fill-star-gold scale-110'
                                  : 'text-light-outline-variant'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>

                    {selectedStars > 0 && (
                      <div className="flex flex-col gap-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={reviewerName}
                            onChange={(e) => setReviewerName(e.target.value)}
                            placeholder="Your name (optional)"
                            maxLength={50}
                            className="w-full min-h-[40px] px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant/60 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                          />
                          <input
                            type="text"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Short comment (optional)"
                            maxLength={180}
                            className="w-full min-h-[40px] px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant/60 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-body text-[11px] text-light-on-surface-variant">
                            Saved locally on this device — no sign-in needed.
                          </span>
                          <button
                            type="submit"
                            className="min-h-[38px] px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors shrink-0"
                          >
                            Submit Rating
                          </button>
                        </div>
                      </div>
                    )}

                    {ratingSavedNotice && (
                      <p className="font-label text-label-sm text-light-secondary">
                        Asante! Your rating has been saved.
                      </p>
                    )}
                  </form>

                  {/* Customer Submitted Notes */}
                  {productRatings.length > 0 && (
                    <div className="pt-2 border-t border-light-outline-variant/30 flex flex-col gap-2">
                      {productRatings.slice(0, 3).map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-DEFAULT bg-light-surface-container-lowest/80 px-3 py-2 flex flex-col gap-0.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-title text-[12px] text-light-on-surface">
                              {entry.reviewerName ?? 'Verified Visitor'}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-star-gold font-label text-[11px]">
                              <Star className="w-3 h-3 fill-star-gold" aria-hidden="true" />
                              {entry.stars}/5
                            </span>
                          </div>
                          {entry.comment && (
                            <p className="font-body text-[12px] text-light-on-surface-variant">
                              {entry.comment}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* You Might Also Like */}
                {relatedProducts.length > 0 && (
                  <div className="flex flex-col gap-2.5 pb-2">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      More Furniture You May Like
                    </h3>
                    <div className="grid grid-cols-3 gap-2.5">
                      {relatedProducts.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectProduct(rel)}
                          className="rounded-DEFAULT bg-light-surface-container-low/80 border border-light-outline-variant/40 p-2 text-left hover:border-light-primary/50 hover:bg-light-surface-container-low transition-colors flex flex-col gap-1.5"
                        >
                          <span className="block w-full h-16 sm:h-20 rounded-sm overflow-hidden bg-light-surface-container">
                            {rel.imageUrl ? (
                              <ResilientImage
                                src={rel.imageUrl}
                                alt={rel.imageAlt}
                                fallbackTitle={rel.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <FurnitureVisual
                                illustrationId={
                                  rel.illustrationId ?? 'mvule-coffee-table'
                                }
                                title={rel.imageAlt}
                              />
                            )}
                          </span>
                          <span className="block w-full font-title text-[11px] sm:text-[12px] text-light-on-surface truncate">
                            {rel.name}
                          </span>
                          <span className="block w-full font-label text-[11px] text-light-primary tabular-nums truncate">
                            {formatKsh(rel.priceKsh)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Purchase & WhatsApp Bar */}
              <div className="sticky bottom-0 z-10 md:static px-4 sm:px-6 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-light-outline-variant/40 bg-light-surface-container-lowest/95 backdrop-blur-md flex items-center gap-2 sm:gap-3 shrink-0">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-6 text-center font-label text-label-sm tabular-nums text-light-on-surface">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Add to Cart Primary CTA */}
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(
                      {
                        id: product.id,
                        name: product.name,
                        subtitle: product.subtitle,
                        priceKsh: product.priceKsh,
                        imageUrl: product.imageUrl,
                        illustrationId: product.illustrationId,
                        imageAlt: product.imageAlt,
                      },
                      quantity
                    );
                    onClose();
                  }}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] sm:text-label-lg shadow-lg hover:bg-light-primary-container active:scale-[0.99] transition-all truncate"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate tabular-nums">
                    Add • {formatKsh(totalLineKsh)}
                  </span>
                </button>

                {/* Direct WhatsApp Inquiry */}
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${product.name} on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
                  title={`Inquire on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
                  className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-[#25D366] text-white hover:bg-[#1EB956] shadow-md transition-colors shrink-0"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
