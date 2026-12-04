import { MessageCircle, ShoppingBag } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileTaskbar } from './components/MobileTaskbar';
import { Navbar } from './components/Navbar';
import { NewsletterSection } from './components/NewsletterSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchBar } from './components/SearchBar';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyFortuneSection } from './components/WhyFortuneSection';
import {
  BEST_SELLING_PRODUCTS,
  NEW_ARRIVAL_PRODUCTS,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  filterCatalogByQuery,
  formatKsh,
} from './data/homepageData';
import type {
  CartItem,
  NavLinkItem,
  ProductItem,
  ProductRatingEntry,
} from './types/store';

const CART_STORAGE_KEY = 'fortune_furniture_cart_v1';
const RATINGS_STORAGE_KEY = 'fortune_furniture_ratings_v1';
const WISHLIST_STORAGE_KEY = 'fortune_furniture_wishlist_v1';
const CATEGORY_FILTERS = ['All', 'Living Room', 'Bedroom', 'Dining', 'Home Office'] as const;

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.length > 0 &&
    typeof candidate.subtitle === 'string' &&
    typeof candidate.imageAlt === 'string' &&
    typeof candidate.priceKsh === 'number' &&
    Number.isFinite(candidate.priceKsh) &&
    candidate.priceKsh >= 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0
  );
}

function isValidRatingEntry(value: unknown): value is ProductRatingEntry {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.productId === 'string' &&
    typeof candidate.stars === 'number' &&
    Number.isInteger(candidate.stars) &&
    candidate.stars >= 1 &&
    candidate.stars <= 5 &&
    typeof candidate.createdAt === 'string'
  );
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

function loadStoredRatings(): ProductRatingEntry[] {
  try {
    const raw = window.localStorage.getItem(RATINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidRatingEntry);
  } catch {
    return [];
  }
}

function loadStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && id.length > 0);
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);
  const [productRatings, setProductRatings] =
    useState<ProductRatingEntry[]>(loadStoredRatings);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<{
    message: string;
    showCartAction: boolean;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        RATINGS_STORAGE_KEY,
        JSON.stringify(productRatings)
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [productRatings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [wishlistIds]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string, showCartAction = true) => {
    setToast({ message, showCartAction });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const handleAddToCart = (
    newItem: Omit<CartItem, 'quantity'>,
    quantityToAdd = 1
  ) => {
    const safeQuantity = Math.max(1, Math.floor(quantityToAdd));
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + safeQuantity }
            : item
        );
      }
      return [...prev, { ...newItem, quantity: safeQuantity }];
    });
    showToast(
      safeQuantity > 1
        ? `${safeQuantity} × ${newItem.name} added to cart`
        : `${newItem.name} added to cart`,
      true
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(
        exists ? 'Removed from saved furniture' : 'Saved to your favorites',
        false
      );
      return next;
    });
  };

  const handleSubmitRating = (entry: {
    productId: string;
    stars: number;
    reviewerName?: string;
    comment?: string;
  }) => {
    const newEntry: ProductRatingEntry = {
      id: `${entry.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productId: entry.productId,
      stars: entry.stars,
      reviewerName: entry.reviewerName,
      comment: entry.comment,
      createdAt: new Date().toISOString(),
    };
    setProductRatings((prev) => [newEntry, ...prev]);
    showToast(`Thank you! Rated ${entry.stars}/5 stars`, false);
  };

  const getEffectiveRating = (product: ProductItem): number => {
    const itemRatings = productRatings.filter((r) => r.productId === product.id);
    if (itemRatings.length === 0) return product.rating;
    const sum = product.rating + itemRatings.reduce((acc, r) => acc + r.stars, 0);
    return Number((sum / (1 + itemRatings.length)).toFixed(1));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectNav = (link: NavLinkItem) => {
    setActiveNav(link.label);
    if (link.categoryFilter) {
      setSearchQuery('');
      setSelectedCategory(link.categoryFilter);
    }
  };

  const handleSelectCategory = (categoryName: string) => {
    setSearchQuery('');
    setSelectedCategory(categoryName);
    setActiveNav(
      categoryName === 'Living Room' ||
        categoryName === 'Bedroom' ||
        categoryName === 'Dining'
        ? categoryName
        : 'Shop'
    );
  };

  const handleFocusSearch = () => {
    setActiveNav('Search');
    const target = document.getElementById('search-catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 220);
  };

  const handleJumpToCatalog = () => {
    setActiveNav('Shop');
    const shopEl = document.getElementById('bestsellers');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalCartValueKsh = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.priceKsh * item.quantity, 0),
    [cartItems]
  );

  const hasSearchQuery = searchQuery.trim().length > 0;

  const displayedProducts = useMemo(() => {
    if (hasSearchQuery) {
      const searched = filterCatalogByQuery(searchQuery);
      if (selectedCategory === 'All') return searched;
      return searched.filter((p) => p.category === selectedCategory);
    }
    if (selectedCategory === 'All') {
      return BEST_SELLING_PRODUCTS;
    }
    const allProducts = [...BEST_SELLING_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS];
    return allProducts.filter((p) => p.category === selectedCategory);
  }, [hasSearchQuery, searchQuery, selectedCategory]);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Fortune Furniture, I would like to inquire about your furniture.'
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        {/* Luminous Aurora Gradient Atmosphere (Blue, Purple, Pink, Cyan) */}
        <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-24 w-72 h-72 sm:w-96 sm:h-96 md:w-[620px] md:h-[620px] rounded-full bg-aurora-blue/25 blur-3xl" />
          <div className="absolute top-20 right-0 w-72 h-72 sm:w-96 sm:h-96 md:w-[580px] md:h-[580px] rounded-full bg-aurora-purple/25 blur-3xl" />
          <div className="absolute top-[38%] -left-20 w-64 h-64 sm:w-80 sm:h-80 md:w-[520px] md:h-[520px] rounded-full bg-aurora-cyan/25 blur-3xl" />
          <div className="absolute top-[52%] right-10 w-72 h-72 sm:w-96 sm:h-96 md:w-[560px] md:h-[560px] rounded-full bg-aurora-pink/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 sm:w-96 sm:h-96 md:w-[600px] md:h-[600px] rounded-full bg-aurora-purple/20 blur-3xl" />
        </div>

        <Navbar
          cartCount={totalCartCount}
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenCart={() => setIsCartOpen(true)}
          onAccountClick={() =>
            showToast('No sign-in needed — add items directly to your cart!', false)
          }
        />

        <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-8 pt-2.5 sm:pt-4 pb-10 sm:pb-16 flex flex-col gap-5 sm:gap-10 md:gap-14">
          {/* Compact right-aligned Search Bar for both phone and laptop */}
          <SearchBar
            query={searchQuery}
            onQueryChange={(val) => {
              setSearchQuery(val);
              if (val.trim().length > 0 && selectedCategory !== 'All') {
                setSelectedCategory('All');
              }
            }}
            onAddToCart={(item) => handleAddToCart(item, 1)}
            onSelectProduct={(product) => setSelectedProduct(product)}
            onJumpToCatalog={handleJumpToCatalog}
            inputRef={searchInputRef}
          />

          <HeroSection
            onAddToCart={(item) => handleAddToCart(item, 1)}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />

          <CategoriesSection onSelectCategory={handleSelectCategory} />

          {/* BEST-SELLING & SEARCHABLE FURNITURE CATALOG */}
          <section id="bestsellers" className="flex flex-col gap-3.5 sm:gap-6 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
              <div className="flex flex-col gap-0.5 sm:gap-2">
                <span className="font-label text-[11px] sm:text-label-lg text-light-primary">
                  {hasSearchQuery ? 'SEARCH RESULTS' : 'CUSTOMER FAVORITES'}
                </span>
                <h2 className="font-headline text-[22px] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  {hasSearchQuery
                    ? `Results for "${searchQuery.trim()}" (${displayedProducts.length})`
                    : selectedCategory === 'All'
                    ? 'Best-Selling Furniture'
                    : `${selectedCategory} Collection`}
                </h2>
              </div>
              <div className="flex items-center gap-3 self-start md:self-auto">
                {hasSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="font-label text-label-sm text-light-tertiary hover:underline"
                  >
                    Clear search
                  </button>
                )}
                <a
                  href="#special-offers"
                  className="font-label text-label-sm sm:text-label-lg text-light-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>See seasonal deals</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>

            {/* Interactive Room Category Filter Pills (single swipeable row on mobile) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
              {CATEGORY_FILTERS.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] sm:min-h-[40px] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-label text-[12px] sm:text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container-lowest/80 border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container-lowest'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {displayedProducts.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest p-6 sm:p-8 text-center flex flex-col items-center gap-3 shadow-md">
                <p className="font-title text-title-md sm:text-title-lg text-light-on-surface">
                  No furniture matched your search.
                </p>
                <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant max-w-md">
                  Try another keyword like Sofa, Bed, Dining, Coffee Table, or ask our team on WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="min-h-[42px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container"
                  >
                    Show All Furniture
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Fortune Furniture, I am looking for "${searchQuery.trim()}". Can you assist?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#25D366] text-white font-label text-label-sm hover:bg-[#1EB956]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp ({WHATSAPP_NUMBER_LOCAL})</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 items-stretch">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    displayRating={getEffectiveRating(product)}
                    onAddToCart={(item) => handleAddToCart(item, 1)}
                    onSelectProduct={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            )}
          </section>

          <SpecialOfferSection
            onAddToCart={(item) => handleAddToCart(item, 1)}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />

          {/* NEW ARRIVALS */}
          <section id="new-arrivals" className="flex flex-col gap-4 sm:gap-6 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
              <div className="flex flex-col gap-0.5 sm:gap-2">
                <span className="font-label text-[11px] sm:text-label-lg text-light-tertiary">
                  JUST LANDED
                </span>
                <h2 className="font-headline text-[22px] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  New Arrivals
                </h2>
              </div>
              <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant max-w-md">
                Fresh silhouettes crafted for warm Kenyan evenings and bright sunlit mornings.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 items-stretch">
              {NEW_ARRIVAL_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  displayRating={getEffectiveRating(product)}
                  onAddToCart={(item) => handleAddToCart(item, 1)}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          </section>

          <WhyFortuneSection />

          <TestimonialsSection />

          <NewsletterSection />
        </main>

        <Footer
          onSelectCategory={handleSelectCategory}
          onSocialNotice={(platform) =>
            showToast(
              `${platform} link not connected yet — reach us on WhatsApp ${WHATSAPP_NUMBER_LOCAL}`,
              false
            )
          }
        />

        {/* Phone & Tablet Bottom Taskbar (lg:hidden) */}
        <MobileTaskbar
          activeTab={activeNav}
          cartCount={totalCartCount}
          onGoHome={() => setActiveNav('Home')}
          onGoShop={() => {
            setActiveNav('Shop');
            setSelectedCategory('All');
          }}
          onFocusSearch={handleFocusSearch}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Laptop/Desktop Floating Cart Button (hidden lg:inline-flex) */}
        <AnimatePresence>
          {totalCartCount > 0 && !isCartOpen && !selectedProduct && (
            <motion.button
              type="button"
              initial={{ scale: 0.8, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 16 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping cart with ${totalCartCount} items`}
              className="hidden lg:inline-flex fixed bottom-6 left-6 z-40 min-h-[46px] max-w-xs items-center gap-3 rounded-full bg-light-primary text-light-on-primary px-5 py-3 shadow-2xl border border-white/20"
            >
              <span className="relative inline-flex shrink-0">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-[11px] tabular-nums">
                  {totalCartCount}
                </span>
              </span>
              <span className="font-label text-label-lg tabular-nums truncate">
                Cart • {formatKsh(totalCartValueKsh)}
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Laptop/Desktop Floating Direct WhatsApp Inquiry Button */}
        {!selectedProduct && (
          <motion.a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            aria-label={`Inquire on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
            className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-white px-5 py-3 shadow-2xl hover:bg-[#1EB956] transition-colors duration-state-change"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg">WhatsApp Inquiry</span>
          </motion.a>
        )}

        {/* Interactive Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              id="cart-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-6 z-[70] sm:max-w-md rounded-full bg-light-inverse-surface text-light-inverse-on-surface pl-4 pr-3 py-2.5 shadow-2xl flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="material-symbols-outlined text-aurora-cyan shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span id="cart-toast-text" className="font-label text-[13px] sm:text-label-lg truncate">
                  {toast.message}
                </span>
              </div>
              {toast.showCartAction && (
                <button
                  type="button"
                  onClick={() => {
                    setToast(null);
                    setIsCartOpen(true);
                  }}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-light-inverse-primary text-light-on-background font-label text-label-sm hover:opacity-90 transition-opacity shrink-0"
                >
                  View Cart
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Detail & Rating Menu */}
        <ProductDetailModal
          product={selectedProduct}
          ratings={productRatings}
          isWishlisted={
            selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
          }
          onClose={() => setSelectedProduct(null)}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onSubmitRating={handleSubmitRating}
        />

        {/* Slide-over Guest Shopping Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
