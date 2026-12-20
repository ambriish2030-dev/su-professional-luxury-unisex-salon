import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SALON_INFO } from '../data/salonData';
import { EditorialButton } from './EditorialButton';
import { RevealBlock } from './RevealBlock';

interface ContactCtaBandProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  tone?: 'dark' | 'light';
}

export function ContactCtaBand({
  eyebrow = 'Appointments & Service Enquiries',
  heading = 'Plan your visit to our Sanjauli salon',
  description = 'Speak with the salon directly to confirm service availability, consultation timings, and current pricing for hair, skincare, bridal makeup, nails, or grooming.',
  tone = 'dark',
}: ContactCtaBandProps) {
  const isDark = tone === 'dark';
  const whatsappUrl = buildWhatsAppUrl(
    'Hello S&U Professional Luxury Unisex Salon, I would like to enquire about an appointment.'
  );

  return (
    <section
      className={
        isDark
          ? 'border-b border-ivory/10 bg-espresso text-ivory'
          : 'border-t border-warm-border bg-white text-espresso'
      }
    >
      <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <RevealBlock>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p
                className={`font-sans text-[14px] font-medium tracking-[0.14em] uppercase ${
                  isDark ? 'text-champagne' : 'text-champagne-ink'
                }`}
              >
                {eyebrow}
              </p>
              <h2
                className={`mt-3 font-serif text-[30px] font-medium leading-[1.15] sm:text-[36px] md:text-[42px] ${
                  isDark ? 'text-ivory' : 'text-espresso'
                }`}
              >
                {heading}
              </h2>
              <p
                className={`mt-4 font-sans text-[16px] leading-[1.7] md:text-[18px] ${
                  isDark ? 'text-ivory/85' : 'text-charcoal/90'
                }`}
              >
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
              <EditorialButton
                to="/contact"
                variant={isDark ? 'champagne' : 'primary'}
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EditorialButton>

              <EditorialButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant={isDark ? 'outline-light' : 'secondary'}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </EditorialButton>

              <EditorialButton
                href={SALON_INFO.contact.primaryPhoneHref}
                variant={isDark ? 'outline-light' : 'secondary'}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{SALON_INFO.contact.primaryPhoneDisplay}</span>
              </EditorialButton>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
