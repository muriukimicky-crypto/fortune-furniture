import { MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, RefObject, useEffect, useMemo, useRef, useState } from 'react';
import {
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  filterCatalogByQuery,
  formatKsh,
} from '../data/homepageData';
import type { CartItem, ProductItem } from '../types/store';
import { FurnitureVisual } from './FurnitureVisual';
import { ResilientImage } from './ResilientImage';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onSelectProduct: (product: ProductItem) => void;
  onJumpToCatalog: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function SearchBar({
  query,
  onQueryChange,
  onAddToCart,
  onSelectProduct,
  onJumpToCatalog,
  inputRef,
}: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = query.trim();
  const matches = useMemo(() => filterCatalogByQuery(query), [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsOpen(false);
    onJumpToCatalog();
  };

  const handleAddProduct = (product: ProductItem) => {
    onAddToCart({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      priceKsh: product.priceKsh,
      imageUrl: product.imageUrl,
      illustrationId: product.illustrationId,
      imageAlt: product.imageAlt,
    });
  };

  return (
    <section
      id="search-catalog"
      aria-label="Search Furniture"
      className="relative z-30 flex justify-end scroll-mt-24"
    >
      <div ref={containerRef} className="relative w-52 sm:w-64">
        <form onSubmit={handleSubmit} role="search">
          <label htmlFor="storefront-search-input" className="sr-only">
            Search furniture
          </label>
          <div className="h-9 flex items-center gap-2 px-3 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest shadow-sm hover:shadow-md focus-within:bg-light-surface-container-lowest focus-within:border-light-primary/60 focus-within:ring-2 focus-within:ring-light-primary/15 transition-all">
            <Search
              className="w-3.5 h-3.5 text-light-primary shrink-0"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="storefront-search-input"
              type="search"
              value={query}
              onFocus={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setIsOpen(false);
                  inputRef.current?.blur();
                }
              }}
              onChange={(e) => {
                onQueryChange(e.target.value);
                setIsOpen(true);
              }}
              placeholder="Search furniture..."
              autoComplete="off"
              className="w-full min-w-0 bg-transparent border-0 p-0 font-body text-[12px] sm:text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:outline-none focus:ring-0"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="w-5 h-5 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        {/* Live Instant Search Dropdown */}
        <AnimatePresence>
          {isOpen && trimmedQuery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-[min(21rem,calc(100vw-1.5rem))] z-50 rounded-xl bg-light-surface-container-lowest/98 backdrop-blur-2xl border border-light-outline-variant/50 shadow-2xl overflow-hidden"
            >
              <div className="px-3.5 py-2 border-b border-light-outline-variant/40 flex items-center justify-between gap-2 bg-light-surface-container-low/60">
                <span className="font-label text-[11px] text-light-on-surface-variant truncate">
                  {matches.length} {matches.length === 1 ? 'result' : 'results'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  {matches.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onJumpToCatalog();
                      }}
                      className="font-label text-[11px] text-light-primary hover:underline"
                    >
                      View all
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close search results"
                    className="w-6 h-6 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {matches.length === 0 ? (
                <div className="p-4 text-center flex flex-col items-center gap-2.5">
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    No match for &ldquo;{trimmedQuery}&rdquo;.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onQueryChange('');
                        inputRef.current?.focus();
                      }}
                      className="px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-[11px] hover:bg-light-surface-container-high"
                    >
                      Clear
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Fortune Furniture, I am looking for "${trimmedQuery}". Could you help me?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#25D366] text-white font-label text-[11px] hover:bg-[#1EB956]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp ({WHATSAPP_NUMBER_LOCAL})</span>
                    </a>
                  </div>
                </div>
              ) : (
                <ul className="max-h-72 overflow-y-auto divide-y divide-light-outline-variant/30">
                  {matches.map((product) => (
                    <li
                      key={product.id}
                      className="p-2.5 flex items-center justify-between gap-2.5 hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onSelectProduct(product);
                        }}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                      >
                        <span className="block w-11 h-11 rounded-DEFAULT overflow-hidden bg-light-surface-container shrink-0">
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
                        </span>
                        <span className="flex flex-col min-w-0">
                          <span className="font-title text-[13px] text-light-on-surface truncate">
                            {product.name}
                          </span>
                          <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                            {product.category} •{' '}
                            <span className="text-light-primary font-semibold tabular-nums">
                              {formatKsh(product.priceKsh)}
                            </span>
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddProduct(product)}
                        aria-label={`Add ${product.name} to cart`}
                        className="min-h-[32px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] hover:bg-light-primary-container shrink-0"
                      >
                        <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
