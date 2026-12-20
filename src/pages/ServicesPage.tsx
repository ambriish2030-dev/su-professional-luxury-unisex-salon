import { ArrowRight, Info, MessageCircle } from 'lucide-react';
import { ContactCtaBand } from '../components/ContactCtaBand';
import { EditorialButton } from '../components/EditorialButton';
import { RevealBlock } from '../components/RevealBlock';
import { SectionHeading } from '../components/SectionHeading';
import { SALON_INFO, SERVICE_CATEGORIES } from '../data/salonData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta({
    title: 'Services | S&U Professional Luxury Unisex Salon, Sanjauli, Shimla',
    description:
      'Explore hair services, skin and facial care, bridal and party makeup, nail care, men’s grooming, and associated permanent makeup enquiries at S&U in Sanjauli, Shimla.',
  });

  return (
    <>
      {/* Editorial Header */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <SectionHeading
            as="h1"
            eyebrow="Service Menu"
            title="Hair, skin, bridal, nail & unisex grooming"
            description="Every appointment begins with a short consultation to align techniques, timing, and pricing with your preferences. Contact the salon directly for current service rates."
          />

          {/* Quick Category Navigation */}
          <nav
            aria-label="Service categories"
            className="mt-8 flex flex-wrap gap-2.5 border-t border-warm-border pt-6"
          >
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-warm-border bg-white px-4 py-2 font-sans text-[15px] font-medium text-espresso transition-colors hover:border-champagne hover:bg-espresso hover:text-ivory"
              >
                <span className="text-champagne-ink">{category.number}</span>
                <span>{category.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Service Categories */}
      <div className="divide-y divide-warm-border bg-ivory">
        {SERVICE_CATEGORIES.map((category, index) => {
          const isAssociatedOnly = category.id === 'permanent-makeup-associated';
          const sectionBg = isAssociatedOnly
            ? 'bg-white'
            : index % 2 === 1
              ? 'bg-white'
              : 'bg-ivory';

          return (
            <section
              key={category.id}
              id={category.id}
              className={`scroll-mt-24 ${sectionBg}`}
            >
              <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
                <RevealBlock>
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                      <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne-ink">
                        {category.number} · {category.subtitle}
                      </p>
                      <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.14] text-espresso sm:text-[38px]">
                        {category.title}
                      </h2>
                      <p className="mt-4 font-sans text-[16px] leading-[1.7] text-charcoal/90 md:text-[18px]">
                        {category.summary}
                      </p>
                    </div>

                    <EditorialButton
                      to={`/contact?service=${encodeURIComponent(category.enquiryLabel)}`}
                      variant="secondary"
                      className="shrink-0 self-start lg:self-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire About {category.title}</span>
                    </EditorialButton>
                  </div>

                  {/* Category Imagery */}
                  {category.images.length > 0 && (
                    <div
                      className={`mt-10 grid grid-cols-1 gap-6 ${
                        category.images.length === 1
                          ? 'max-w-2xl'
                          : category.images.length === 2
                            ? 'md:grid-cols-2'
                            : 'md:grid-cols-3'
                      }`}
                    >
                      {category.images.map((img) => (
                        <figure
                          key={img.src}
                          className="overflow-hidden rounded-sm border border-warm-border bg-white"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-warm-border/30">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <figcaption className="border-t border-warm-border px-4 py-3 font-sans text-[14px] text-charcoal/80">
                            {img.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {/* Offerings Grid */}
                  <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {category.offerings.map((offering) => (
                      <div
                        key={offering.name}
                        className={`flex flex-col justify-between rounded-sm border p-6 ${
                          isAssociatedOnly
                            ? 'border-rose/40 bg-ivory'
                            : sectionBg === 'bg-white'
                              ? 'border-warm-border bg-ivory'
                              : 'border-warm-border bg-white'
                        }`}
                      >
                        <div>
                          <h3 className="font-serif text-[22px] font-medium text-espresso sm:text-[24px]">
                            {offering.name}
                          </h3>
                          <p className="mt-2.5 font-sans text-[16px] leading-[1.68] text-charcoal/85">
                            {offering.description}
                          </p>
                        </div>
                        {offering.availabilityNote && (
                          <p className="mt-4 border-t border-warm-border pt-3 font-sans text-[14px] font-medium leading-[1.55] text-champagne-ink">
                            {offering.availabilityNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Associated Clinic & Availability Clarification */}
                  {category.associatedNote && (
                    <div className="mt-8 flex items-start gap-3.5 rounded-sm border border-rose/45 bg-rose/10 p-6">
                      <Info
                        className="mt-1 h-5 w-5 shrink-0 text-espresso"
                        aria-hidden="true"
                      />
                      <p className="font-sans text-[16px] leading-[1.68] text-espresso">
                        {category.associatedNote}
                      </p>
                    </div>
                  )}
                </RevealBlock>
              </div>
            </section>
          );
        })}
      </div>

      {/* Pricing Transparency Notice */}
      <section className="border-t border-warm-border bg-espresso text-ivory">
        <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-16 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne">
                Consultation &amp; Pricing
              </p>
              <h2 className="mt-2 font-serif text-[28px] font-medium text-ivory sm:text-[34px]">
                Contact the salon for current service pricing
              </h2>
              <p className="mt-3 font-sans text-[16px] leading-[1.7] text-ivory/85">
                Service charges vary based on hair length, skin requirements, product selection, and
                occasion styling scope. Reach us directly by phone at{' '}
                <a
                  href={SALON_INFO.contact.primaryPhoneHref}
                  className="text-champagne underline underline-offset-4 hover:text-ivory"
                >
                  {SALON_INFO.contact.primaryPhoneDisplay}
                </a>{' '}
                or submit an enquiry to confirm current rates.
              </p>
            </div>
            <EditorialButton to="/contact" variant="champagne" className="shrink-0">
              <span>Request Pricing &amp; Availability</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EditorialButton>
          </div>
        </div>
      </section>

      <ContactCtaBand tone="light" />
    </>
  );
}
