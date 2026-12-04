import {
  BedDouble,
  Home,
  MessageCircle,
  ShoppingBag,
  Sofa,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BRAND_INFO, NAV_LINKS } from '../data/homepageData';
import type { NavIconKey, NavLinkItem } from '../types/store';

interface NavbarProps {
  cartCount: number;
  activeNav: string;
  onSelectNav: (link: NavLinkItem) => void;
  onOpenCart: () => void;
  onAccountClick: () => void;
}

function NavIcon({ iconKey, isActive }: { iconKey: NavIconKey; isActive: boolean }) {
  const baseClass = 'w-4 h-4 shrink-0';

  switch (iconKey) {
    case 'home':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ y: -2, scale: 1.15 }}
          animate={isActive ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <Home className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'shop':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ rotate: [-6, 6, 0], scale: 1.15 }}
          animate={isActive ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.35 }}
        >
          <ShoppingBag className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'living-room':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ y: -2, scale: 1.15 }}
          animate={isActive ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <Sofa className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'bedroom':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ y: -2, scale: 1.15 }}
          animate={isActive ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <BedDouble className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'dining':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ rotate: 12, scale: 1.15 }}
          animate={isActive ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <UtensilsCrossed className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'about':
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ rotate: 18, scale: 1.15 }}
          animate={isActive ? { rotate: [0, 12, 0] } : {}}
          transition={{ duration: 0.35 }}
        >
          <Sparkles className={baseClass} aria-hidden="true" />
        </motion.span>
      );
    case 'contact':
    default:
      return (
        <motion.span
          className="inline-flex"
          whileHover={{ scale: 1.18, rotate: -8 }}
          animate={isActive ? { scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          <MessageCircle className={baseClass} aria-hidden="true" />
        </motion.span>
      );
  }
}

export function Navbar({
  cartCount,
  activeNav,
  onSelectNav,
  onOpenCart,
  onAccountClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-2 sm:top-4 z-50 max-w-7xl mx-auto px-3 sm:px-4 md:px-8">
      <div className="rounded-full bg-light-surface-container-lowest/90 backdrop-blur-xl border border-light-surface-container-lowest shadow-lg px-3 sm:px-5 py-1.5 sm:py-2.5 flex items-center justify-between gap-2 xl:gap-4">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => {
            onSelectNav(NAV_LINKS[0]);
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-aurora-blue via-aurora-purple to-aurora-pink text-light-on-primary shadow-md group-hover:scale-105 transition-transform duration-state-change shrink-0">
            <span className="material-symbols-outlined text-[18px] sm:text-title-lg" aria-hidden="true">
              chair
            </span>
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-[14px] sm:text-title-lg text-light-on-surface tracking-tight leading-tight truncate">
              {BRAND_INFO.name}
            </span>
            <span className="font-label text-[10px] sm:text-label-sm text-light-on-surface-variant leading-tight truncate sm:inline lg:hidden xl:inline">
              {BRAND_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Animated Icons */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.label;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => onSelectNav(link)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className={`group inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full font-label text-body-sm xl:text-label-lg whitespace-nowrap transition-colors duration-state-change ${
                  isActive
                    ? 'bg-light-primary/10 text-light-primary'
                    : 'text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
                }`}
              >
                <NavIcon iconKey={link.iconKey} isActive={isActive} />
                <span>{link.label}</span>
              </motion.a>
            );
          })}
        </nav>

        {/* Actions: Real Cart Button, Guest Info, Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

          <motion.button
            id="cart-button"
            type="button"
            onClick={onOpenCart}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Shopping Cart (${cartCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container-lowest hover:border-light-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key="cart-badge"
                  id="cart-count"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-sm tabular-nums shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={onAccountClick}
            aria-label="Guest Shopping Info"
            title="Shop freely without signing in"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/80 border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person
            </span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/85 border border-light-outline-variant/60 text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-2 rounded-xl bg-light-surface-container-lowest/98 backdrop-blur-xl border border-light-surface-container-lowest shadow-xl p-4"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => {
                      onSelectNav(link);
                      setMobileMenuOpen(false);
                    }}
                    className={`group inline-flex items-center gap-2.5 font-label text-body-md font-semibold min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT transition-colors ${
                      isActive
                        ? 'text-light-primary bg-light-surface-container-low'
                        : 'text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <NavIcon iconKey={link.iconKey} isActive={isActive} />
                    <span className="truncate">{link.label}</span>
                  </a>
                );
              })}
            </nav>
            <div className="mt-3 pt-3 border-t border-light-outline-variant/40 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  onAccountClick();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-2 text-body-sm text-light-on-surface-variant hover:text-light-primary min-h-[40px] px-2"
              >
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  person
                </span>
                <span>Guest shopping (no sign-in needed)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
