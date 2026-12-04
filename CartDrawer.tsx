import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import {
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  formatKsh,
} from '../data/homepageData';
import type { CartItem } from '../types/store';
import { FurnitureVisual } from './FurnitureVisual';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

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

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalKsh = items.reduce(
    (sum, item) => sum + item.priceKsh * item.quantity,
    0
  );

  const whatsappCartMessage =
    items.length > 0
      ? [
          'Hello Fortune Furniture! I would like to inquire about these items in my cart:',
          ...items.map(
            (item) =>
              `- ${item.name} x${item.quantity} (${formatKsh(
                item.priceKsh * item.quantity
              )})`
          ),
          `Estimated Subtotal: ${formatKsh(subtotalKsh)}`,
          'Please share availability and delivery details.',
        ].join('\n')
      : 'Hello Fortune Furniture, I would like to make an inquiry.';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-scrim/40 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-md h-[100dvh] bg-light-surface-container-lowest/95 backdrop-blur-2xl border-l border-light-surface-container-lowest shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-light-outline-variant/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary/10 text-light-primary shrink-0">
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-title text-title-lg text-light-on-surface leading-tight">
                    Your Cart
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {totalCount === 0
                      ? 'No sign-in required to add items'
                      : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} • Guest Cart`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Cart"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-3 sm:gap-4">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-12">
                  <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-surface-container text-light-primary">
                    <ShoppingBag className="w-8 h-8" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1 max-w-xs">
                    <p className="font-title text-title-lg text-light-on-surface">
                      Your cart is empty
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Tap Add to Cart on any furniture piece—no account or sign-in needed.
                    </p>
                  </div>
                  <a
                    href="#bestsellers"
                    onClick={onClose}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
                  >
                    Browse Furniture
                  </a>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-md bg-light-surface-container-low/80 border border-light-outline-variant/40 p-3 flex gap-3 items-center"
                  >
                    <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-DEFAULT overflow-hidden bg-light-surface-container shrink-0">
                      {item.imageUrl ? (
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FurnitureVisual
                          illustrationId={item.illustrationId ?? 'mvule-coffee-table'}
                          title={item.imageAlt}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-title text-[15px] sm:text-title-md text-light-on-surface truncate">
                            {item.name}
                          </h3>
                          <p className="font-body text-[12px] sm:text-body-sm text-light-on-surface-variant truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/30 transition-colors shrink-0 -mr-1 -mt-1"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="font-title text-[15px] sm:text-title-md text-light-primary tabular-nums">
                          {formatKsh(item.priceKsh * item.quantity)}
                        </span>

                        <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-6 text-center font-label text-label-sm tabular-nums text-light-on-surface">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 sm:w-7 sm:h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-5 border-t border-light-outline-variant/40 bg-light-surface-container-low/75 flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Subtotal
                  </span>
                  <span className="font-headline text-[24px] sm:text-headline-md text-light-primary tabular-nums">
                    {formatKsh(subtotalKsh)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(whatsappCartMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-3.5 rounded-full bg-[#25D366] text-white font-label text-label-lg shadow-lg hover:bg-[#1EB956] transition-colors duration-state-change"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Inquire via WhatsApp ({WHATSAPP_NUMBER_LOCAL})</span>
                </a>

                <div className="flex items-center justify-between gap-2 text-body-sm">
                  <span className="text-light-on-surface-variant">
                    Online checkout &amp; M-Pesa coming soon.
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="min-h-[36px] px-2 font-label text-label-sm text-light-tertiary hover:underline shrink-0"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
