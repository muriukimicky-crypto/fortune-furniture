import { FormEvent, useState } from 'react';
import { NEWSLETTER_CONTENT } from '../data/homepageData';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section>
      <div className="rounded-xl bg-gradient-to-br from-aurora-cyan/20 via-aurora-purple/20 to-aurora-pink/25 backdrop-blur-xl border border-light-surface-container-lowest p-5 sm:p-8 md:p-12 shadow-xl">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-3.5 sm:gap-5">
          <span className="font-label text-label-sm sm:text-label-lg text-light-primary">
            {NEWSLETTER_CONTENT.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            {NEWSLETTER_CONTENT.headline}
          </h2>
          <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant max-w-lg text-pretty">
            {NEWSLETTER_CONTENT.description}
          </p>

          <form
            id="newsletter-form"
            onSubmit={handleSubmit}
            className="w-full max-w-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex-1 min-h-[48px] flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20">
              <span
                className="material-symbols-outlined text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={NEWSLETTER_CONTENT.placeholder}
                inputMode="email"
                className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
              />
            </div>
            <button
              type="submit"
              className="min-h-[48px] px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0"
            >
              {NEWSLETTER_CONTENT.buttonLabel}
            </button>
          </form>

          {submitted && (
            <p
              id="newsletter-feedback"
              className="font-label text-label-lg text-light-secondary"
            >
              {NEWSLETTER_CONTENT.demoFeedback}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
