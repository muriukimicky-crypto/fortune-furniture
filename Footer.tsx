import { MessageCircle } from 'lucide-react';
import {
  BRAND_INFO,
  CONTACT_INFO,
  FOOTER_LINK_GROUPS,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
} from '../data/homepageData';

interface FooterProps {
  onSelectCategory: (categoryName: string) => void;
  onSocialNotice: (platform: string) => void;
}

export function Footer({ onSelectCategory, onSocialNotice }: FooterProps) {
  const generalInquiryUrl = buildWhatsAppUrl(
    'Hello Fortune Furniture, I would like to make an inquiry about your furniture.'
  );

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-light-surface-container-lowest bg-light-surface-container-lowest/70 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-24 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand & Tagline */}
          <div className="flex flex-col gap-3.5 sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-aurora-blue via-aurora-purple to-aurora-pink text-light-on-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chair
                </span>
              </span>
              <span className="font-display text-title-lg text-light-on-surface">
                {BRAND_INFO.name}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {BRAND_INFO.tagline}. Modern, welcoming furniture crafted for Kenyan homes and offices.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSocialNotice('Instagram')}
                aria-label="Instagram (link pending verification)"
                title="Instagram link coming soon — message us on WhatsApp"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSocialNotice('Facebook')}
                aria-label="Facebook (link pending verification)"
                title="Facebook link coming soon — message us on WhatsApp"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  public
                </span>
              </button>
              <a
                href={generalInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp Inquiry (${WHATSAPP_NUMBER_LOCAL})`}
                title={`Chat on WhatsApp (${WHATSAPP_NUMBER_LOCAL})`}
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#25D366] text-white hover:bg-[#1EB956] transition-colors duration-state-change shadow-sm"
              >
                <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link Groups: compact 2-column layout on mobile, columns 2 & 3 on desktop */}
          <div className="grid grid-cols-2 sm:contents gap-6">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-2.5 sm:gap-3">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-1 sm:gap-2 font-body text-body-sm sm:text-body-md text-light-on-surface-variant">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={() => {
                          if (link.categoryFilter) {
                            onSelectCategory(link.categoryFilter);
                          }
                        }}
                        className="inline-block py-1 sm:py-0 hover:text-light-primary transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-light-on-surface">
              Visit &amp; Contact
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface-variant">
              <li className="flex items-start gap-2">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="tabular-nums hover:text-light-primary transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle
                  className="w-4 h-4 text-[#128C7E] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={generalInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-lg text-[#128C7E] hover:underline tabular-nums"
                >
                  {CONTACT_INFO.whatsappLabel}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span className="break-all">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
            <a
              href={generalInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:self-start min-h-[44px] sm:min-h-0 px-5 py-2.5 sm:px-4 sm:py-2 rounded-full bg-[#25D366] text-white font-label text-label-lg sm:text-label-sm shadow-sm hover:bg-[#1EB956] transition-colors duration-state-change"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-light-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left font-body text-body-sm text-light-on-surface-variant">
          <p>{CONTACT_INFO.copyright}</p>
          <p>{CONTACT_INFO.mpesaFooterNote}</p>
        </div>
      </div>
    </footer>
  );
}
