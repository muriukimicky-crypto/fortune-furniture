import { VALUE_PROPOSITIONS } from '../data/homepageData';

export function WhyFortuneSection() {
  return (
    <section id="why-fortune" className="flex flex-col gap-5 sm:gap-8 scroll-mt-24">
      <div className="flex flex-col gap-1 sm:gap-2 text-center max-w-2xl mx-auto">
        <span className="font-label text-label-sm sm:text-label-lg text-light-secondary">
          THE FORTUNE PROMISE
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
          Why Choose Fortune Furniture
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
        {VALUE_PROPOSITIONS.map((item) => (
          <div
            key={item.title}
            className="h-full rounded-md bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-surface-container-lowest p-3.5 sm:p-6 shadow-md sm:shadow-lg flex flex-col gap-2 sm:gap-3"
          >
            <span
              className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0 ${item.iconContainerClass}`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-headline-md" aria-hidden="true">
                {item.icon}
              </span>
            </span>
            <h3 className="font-title text-[15px] sm:text-title-lg font-bold text-light-on-surface leading-snug">
              {item.title}
            </h3>
            <p className="font-body text-[12px] leading-relaxed sm:text-body-md text-light-on-surface-variant">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
