import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, SALON_INFO } from '../data/salonData';
import { EditorialButton } from './EditorialButton';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello S&U Professional Luxury Unisex Salon, I would like to enquire about an appointment or service.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-warm-border bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-editorial items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="group flex min-h-[44px] items-center gap-3 text-espresso"
          aria-label="S&U Professional Luxury Unisex Salon — Home"
        >
          <span className="font-serif text-[28px] font-semibold leading-none tracking-[0.06em] text-espresso sm:text-[31px]">
            {SALON_INFO.shortMark}
          </span>
          <span className="hidden h-7 w-[1px] bg-warm-border sm:block" aria-hidden="true" />
          <span className="hidden flex-col sm:flex">
            <span className="font-sans text-[14px] font-medium leading-tight text-espresso">
              Professional Luxury Unisex Salon
            </span>
            <span className="font-sans text-[14px] leading-tight text-champagne-ink">
              {SALON_INFO.cityLabel}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 font-sans text-[16px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-espresso after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-champagne'
                    : 'text-charcoal/80 hover:text-espresso'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <EditorialButton to="/contact" variant="primary" className="px-5 py-2.5 text-[15px]">
            Book Enquiry
          </EditorialButton>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm border border-espresso/20 px-3 text-[15px] font-medium text-espresso transition-colors hover:border-espresso/50 lg:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-warm-border bg-ivory px-5 pb-6 pt-4 shadow-sm sm:px-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-warm-border/70">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[50px] items-center justify-between py-2 font-sans text-[17px] font-medium ${
                    isActive ? 'text-espresso' : 'text-charcoal/80'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-champagne" aria-hidden="true" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <EditorialButton
              to="/contact"
              variant="primary"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Enquiry
            </EditorialButton>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <EditorialButton
                href={SALON_INFO.contact.primaryPhoneHref}
                variant="secondary"
                className="w-full"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {SALON_INFO.contact.primaryPhoneDisplay}</span>
              </EditorialButton>
              <EditorialButton
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </EditorialButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
