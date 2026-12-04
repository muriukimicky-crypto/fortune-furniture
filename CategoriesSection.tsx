import { CATEGORIES, formatKsh } from '../data/homepageData';
import { ResilientImage } from './ResilientImage';

interface CategoriesSectionProps {
  onSelectCategory: (categoryName: string) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section id="categories" className="flex flex-col gap-3 sm:gap-6 scroll-mt-24">
      <div className="flex items-end justify-between gap-2 sm:gap-4">
        <div className="flex flex-col gap-0.5 sm:gap-2">
          <span className="font-label text-[11px] sm:text-label-lg text-light-secondary">
            CURATED SPACES
          </span>
          <h2 className="font-headline text-[22px] leading-tight sm:text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Shop by Category
          </h2>
        </div>
        <p className="hidden md:block font-body text-body-md text-light-on-surface-variant max-w-md">
          Thoughtfully proportioned pieces for apartments, family homes, and workspaces across Kenya.
        </p>
        <span className="sm:hidden font-label text-[11px] text-light-on-surface-variant shrink-0">
          Swipe →
        </span>
      </div>

      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 -mx-3 px-3 sm:mx-0 sm:px-0 no-scrollbar items-stretch">
        {CATEGORIES.map((category) => (
          <a
            key={category.id}
            href={category.href}
            onClick={() => onSelectCategory(category.name)}
            className="w-36 sm:w-auto shrink-0 h-full rounded-md bg-light-surface-container-lowest/85 backdrop-blur-xl border border-light-surface-container-lowest p-2 sm:p-4 shadow-md sm:shadow-lg hover:-translate-y-1 transition-transform duration-card-hover ease-card-hover flex flex-col justify-between gap-2 sm:gap-4"
          >
            <div className="overflow-hidden rounded-DEFAULT h-20 sm:h-40 bg-light-surface-container-low">
              <ResilientImage
                src={category.imageUrl}
                alt={category.imageAlt}
                fallbackTitle={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <header className="flex items-center justify-between gap-1.5 sm:gap-2">
              <div className="min-w-0">
                <h3 className="font-title text-[13px] sm:text-title-lg font-bold text-light-on-surface truncate">
                  {category.name}
                </h3>
                <p className="font-body text-[10px] sm:text-body-sm text-light-on-surface-variant tabular-nums truncate">
                  From {formatKsh(category.startingPriceKsh)}
                  <span className="hidden sm:inline"> • {category.itemCount} items</span>
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-primary shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </header>
          </a>
        ))}
      </div>
    </section>
  );
}
