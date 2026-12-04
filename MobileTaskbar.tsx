import { Home, MessageCircle, Search, ShoppingBag, Sofa } from 'lucide-react';
import { WHATSAPP_NUMBER_LOCAL, buildWhatsAppUrl } from '../data/homepageData';

interface MobileTaskbarProps {
  activeTab: string;
  cartCount: number;
  onGoHome: () => void;
  onGoShop: () => void;
  onFocusSearch: () => void;
  onOpenCart: () => void;
}

export function MobileTaskbar({
  activeTab,
  cartCount,
  onGoHome,
  onGoShop,
  onFocusSearch,
  onOpenCart,
}: MobileTaskbarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Fortune Furniture, I would like to inquire about your furniture.'
  );

  const isHome = activeTab === 'Home';
  const isShop =
    activeTab === 'Shop' ||
    activeTab === 'Living Room' ||
    activeTab === 'Bedroom' ||
    activeTab === 'Dining';
  const isSearch = activeTab === 'Search';

  return (
    <nav
      aria-label="Mobile Taskbar"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-xl border-t border-light-outline-variant/40 shadow-[0_-8px_24px_rgba(11,28,48,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
        <a
          href="#home"
          onClick={onGoHome}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            isHome
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={isHome ? 2.4 : 2} aria-hidden="true" />
          <span className="font-label text-[10px] leading-none font-semibold">
            Home
          </span>
        </a>

        <a
          href="#bestsellers"
          onClick={onGoShop}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            isShop
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <Sofa className="w-5 h-5" strokeWidth={isShop ? 2.4 : 2} aria-hidden="true" />
          <span className="font-label text-[10px] leading-none font-semibold">
            Shop
          </span>
        </a>

        <button
          type="button"
          onClick={onFocusSearch}
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors ${
            isSearch
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <Search
            className="w-5 h-5"
            strokeWidth={isSearch ? 2.4 : 2}
            aria-hidden="true"
          />
          <span className="font-label text-[10px] leading-none font-semibold">
            Search
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart (${cartCount} items)`}
          className="relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] text-light-on-surface-variant hover:text-light-primary transition-colors"
        >
          <span className="relative inline-flex">
            <ShoppingBag className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-[10px] tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </span>
          <span className="font-label text-[10px] leading-none font-semibold">
            Cart
          </span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
          className="flex flex-col items-center justify-center gap-0.5 min-h-[48px] text-[#128C7E] hover:text-[#25D366] transition-colors"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
          <span className="font-label text-[10px] leading-none font-semibold">
            WhatsApp
          </span>
        </a>
      </div>
    </nav>
  );
}
