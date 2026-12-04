import { TESTIMONIALS } from '../data/homepageData';

export function TestimonialsSection() {
  return (
    <section className="flex flex-col gap-5 sm:gap-8">
      <div className="flex items-end justify-between gap-2">
        <div className="flex flex-col gap-1 sm:gap-2">
          <span className="font-label text-label-sm sm:text-label-lg text-light-primary">
            LOVED ACROSS KENYA
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            What Our Customers Say
          </h2>
        </div>
        <span className="md:hidden font-label text-[11px] text-light-on-surface-variant shrink-0">
          Swipe →
        </span>
      </div>

      <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-3 px-3 md:mx-0 md:px-0 no-scrollbar items-stretch">
        {TESTIMONIALS.map((testimonial) => (
          <article
            key={testimonial.id}
            className="min-w-[84%] sm:min-w-[65%] md:min-w-0 snap-center h-auto md:h-full rounded-md bg-light-surface-container-lowest/80 backdrop-blur-xl border border-light-surface-container-lowest p-5 sm:p-6 shadow-md sm:shadow-lg flex flex-col justify-between gap-4 shrink-0"
          >
            <div className="flex flex-col gap-3">
              <div
                className="flex items-center gap-1 text-star-gold"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-symbols-filled text-title-md"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {testimonial.quote}
              </p>
            </div>
            <footer className="flex items-center justify-between pt-2 border-t border-light-outline-variant/40">
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  {testimonial.author}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {testimonial.location}
                </p>
              </div>
              <span className="font-label text-label-sm text-light-secondary shrink-0">
                {testimonial.badge}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
