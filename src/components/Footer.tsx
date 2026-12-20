import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SALON_INFO } from '../data/salonData';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello S&U Professional Luxury Unisex Salon, I would like to enquire about your services.'
  );

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-[32px] font-medium tracking-[0.06em] text-ivory">
                {SALON_INFO.shortMark}
              </span>
              <span className="mt-1 block font-sans text-[15px] font-medium text-champagne">
                {SALON_INFO.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm font-sans text-[15px] leading-[1.7] text-ivory/80">
              Modern unisex hair, skin, bridal makeup, nail care, and grooming services in Sanjauli, Shimla.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={SALON_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-ivory/25 px-4 py-2 font-sans text-[15px] text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                <Instagram className="h-4 w-4 text-champagne" aria-hidden="true" />
                <span>{SALON_INFO.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-[22px] font-medium text-ivory">Pages</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-1 font-sans text-[15px] text-ivory/80 transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-[22px] font-medium text-ivory">Visit &amp; Contact</h2>
            <ul className="mt-4 space-y-3 font-sans text-[15px] leading-[1.65] text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <a
                  href={SALON_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  {SALON_INFO.address.full}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <a
                  href={SALON_INFO.contact.primaryPhoneHref}
                  className="transition-colors hover:text-champagne"
                >
                  {SALON_INFO.contact.primaryPhoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <a
                  href={SALON_INFO.contact.secondaryPhoneHref}
                  className="transition-colors hover:text-champagne"
                >
                  {SALON_INFO.contact.secondaryPhoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <a
                  href={SALON_INFO.contact.emailHref}
                  className="break-all transition-colors hover:text-champagne"
                >
                  {SALON_INFO.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-[22px] font-medium text-ivory">Opening Hours</h2>
            <dl className="mt-4 space-y-2 font-sans text-[15px] text-ivory/85">
              <div className="flex justify-between gap-4 border-b border-ivory/10 pb-2">
                <dt>Mon, Wed – Sun</dt>
                <dd className="text-right text-ivory">10:30 AM – 8:00 PM</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-ivory/10 pb-2">
                <dt>Tuesday</dt>
                <dd className="text-right text-champagne">9:00 AM – 5:00 PM</dd>
              </div>
            </dl>
            <p className="mt-3 font-sans text-[14px] leading-[1.6] text-ivory/70">
              Please confirm hours directly with the salon prior to travel or festive holidays.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/15 pt-7">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="font-sans text-[14px] text-ivory/80">
              {SALON_INFO.name} — {SALON_INFO.cityLabel}
            </p>
            <p className="max-w-2xl font-sans text-[14px] leading-[1.6] text-ivory/70 md:text-right">
              {SALON_INFO.portfolioDisclosure}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
