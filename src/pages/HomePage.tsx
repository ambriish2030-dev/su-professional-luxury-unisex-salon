import { ArrowRight, Check, MapPin, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactCtaBand } from '../components/ContactCtaBand';
import { EditorialButton } from '../components/EditorialButton';
import { RevealBlock } from '../components/RevealBlock';
import { SectionHeading } from '../components/SectionHeading';
import {
  GALLERY_ITEMS,
  HOME_FEATURED_SERVICES,
  IMAGES,
  SALON_INFO,
  WHY_CHOOSE_PILLARS,
} from '../data/salonData';
import { usePageMeta } from '../hooks/usePageMeta';

const PREVIEW_IDS = [
  'hair-colour-balayage',
  'hair-layered-blowout',
  'nail-art-champagne',
  'salon-interior-concept',
];

export function HomePage() {
  usePageMeta({
    title: 'S&U Professional Luxury Unisex Salon | Sanjauli, Shimla',
    description:
      'S&U Professional Luxury Unisex Salon in Sanjauli, Shimla. Considered hair styling, colouring, facials, bridal and party makeup, nail art, and men’s grooming.',
  });

  const galleryPreview = GALLERY_ITEMS.filter((item) => PREVIEW_IDS.includes(item.id));

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div className="mx-auto max-w-editorial px-5 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-14 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-sans text-[14px] font-medium tracking-[0.16em] uppercase text-champagne">
                Sanjauli · Shimla · Unisex Salon
              </p>
              <h1 className="mt-4 font-serif text-[38px] font-medium leading-[1.1] text-ivory sm:text-[48px] md:text-[58px] lg:text-[64px]">
                Refined hair, skin &amp; bridal artistry in Sanjauli
              </h1>
              <p className="mt-6 max-w-xl font-sans text-[16px] leading-[1.7] text-ivory/85 sm:text-[17px] md:text-[18px]">
                S&amp;U Professional Luxury Unisex Salon welcomes women and men for consultation-led
                haircuts, hair colour, restorative facials, bridal and party makeup, nail care, and
                tailored grooming.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <EditorialButton to="/services" variant="champagne">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </EditorialButton>
                <EditorialButton to="/contact" variant="outline-light">
                  <span>Contact the Salon</span>
                </EditorialButton>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-ivory/15 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                  <div className="font-sans text-[14px] leading-[1.6] text-ivory/80 sm:text-[15px]">
                    <span className="block font-medium text-ivory">Sanjauli Location</span>
                    <span>Kusum Kapoor Building, Parking Nest</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                  <div className="font-sans text-[14px] leading-[1.6] text-ivory/80 sm:text-[15px]">
                    <span className="block font-medium text-ivory">Opening Hours</span>
                    <span>Mon, Wed–Sun: 10:30 AM – 8:00 PM · Tue: 9:00 AM – 5:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-sm border border-champagne/25 bg-charcoal">
                <img
                  src={IMAGES.hero}
                  alt="Illustrative beauty editorial portrait in warm studio lighting against a dark espresso backdrop"
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover object-top sm:aspect-[16/9] lg:aspect-[4/3]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salon Introduction */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Welcome to S&U"
                  title="Thoughtful beauty and grooming for everyday polish and milestone occasions"
                />
              </div>
              <div className="lg:col-span-7 lg:pt-2">
                <p className="font-sans text-[16px] leading-[1.72] text-charcoal/90 md:text-[18px]">
                  Situated in Sanjauli, Shimla, {SALON_INFO.name} brings together hair styling,
                  colour techniques, skincare rituals, nail artistry, bridal makeup, and men&rsquo;s
                  grooming within one calm, welcoming unisex space.
                </p>
                <p className="mt-5 font-sans text-[16px] leading-[1.72] text-charcoal/90 md:text-[18px]">
                  Led by Owner and Managing Director {SALON_INFO.owner.name}, the salon focuses on
                  clear consultations, careful hygiene, and services suited to each guest&rsquo;s
                  personal style — whether you are visiting for a routine trim or preparing for a
                  family celebration.
                </p>
                <div className="mt-7">
                  <Link
                    to="/about"
                    className="inline-flex min-h-[44px] items-center gap-2 border-b border-espresso/40 pb-1 font-sans text-[16px] font-medium text-espresso transition-colors hover:border-champagne hover:text-champagne-ink"
                  >
                    <span>Read about S&amp;U and our philosophy</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <RevealBlock>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Service Disciplines"
                title="Curated care across five core areas"
                description="Explore individual treatments and consultation options across hair, skincare, bridal makeup, nail care, and unisex grooming."
              />
              <EditorialButton to="/services" variant="secondary" className="shrink-0 self-start md:self-auto">
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EditorialButton>
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
            {HOME_FEATURED_SERVICES.map((service, index) => {
              const spanClass =
                index < 3
                  ? 'lg:col-span-2'
                  : index === 3
                    ? 'md:col-span-1 lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              const aspectClass = index < 3 ? 'aspect-[4/3]' : 'aspect-[4/3] lg:aspect-[16/10]';

              return (
                <RevealBlock key={service.title} className={spanClass}>
                  <Link
                    to={service.to}
                    className="group flex h-full flex-col overflow-hidden rounded-sm border border-warm-border bg-white transition-colors duration-200 hover:border-champagne"
                  >
                    <div className={`overflow-hidden bg-warm-border/30 ${aspectClass}`}>
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.03] motion-reduce:transform-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-serif text-[23px] font-medium text-espresso sm:text-[25px]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 font-sans text-[16px] leading-[1.68] text-charcoal/85">
                          {service.description}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 font-sans text-[15px] font-medium text-champagne-ink transition-colors group-hover:text-espresso">
                        <span>Explore category</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bridal & Makeup Highlight */}
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Bridal &amp; Occasion Makeup</span>
                </p>
                <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.15] text-ivory sm:text-[36px] md:text-[42px]">
                  Composed bridal looks &amp; evening artistry
                </h2>
                <p className="mt-5 font-sans text-[16px] leading-[1.7] text-ivory/85 md:text-[18px]">
                  Makeup is one of the central pillars of S&amp;U Professional Luxury Unisex Salon.
                  Whether preparing for a wedding ceremony, reception, or family celebration, looks
                  are planned around your outfit, jewellery, and lighting requirements.
                </p>

                <ul className="mt-6 space-y-3 font-sans text-[16px] text-ivory/90">
                  {[
                    'Bridal makeup, HD & airbrush options',
                    'Soft-glam party & occasion makeup',
                    'Structured bridal hairstyling',
                    'Saree & bridal dupatta draping',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-sans text-[15px] leading-[1.65] text-ivory/75">
                  Advance enquiries are recommended to confirm artist availability, consultation
                  dates, and tailored bridal scheduling.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <EditorialButton to="/services#makeup-and-bridal" variant="champagne">
                    <span>View Makeup Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </EditorialButton>
                  <EditorialButton
                    to="/contact?service=Makeup%20%26%20Bridal"
                    variant="outline-light"
                  >
                    <span>Enquire for Dates</span>
                  </EditorialButton>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                <div className="overflow-hidden rounded-sm border border-champagne/25 bg-charcoal">
                  <img
                    src={IMAGES.bridalMakeup}
                    alt="Illustrative portrait of an Indian bride with balanced bridal makeup and traditional jewellery"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <div className="border-t border-ivory/10 px-4 py-3">
                    <p className="font-sans text-[14px] text-ivory/85">Bridal Makeup Inspiration</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-sm border border-champagne/25 bg-charcoal sm:mt-8">
                  <img
                    src={IMAGES.partyMakeup}
                    alt="Illustrative portrait showing soft-glam party makeup with natural skin finish"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <div className="border-t border-ivory/10 px-4 py-3">
                    <p className="font-sans text-[14px] text-ivory/85">Party &amp; Occasion Styling</p>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Professional Expertise & Why Choose S&U */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-sm border border-warm-border bg-white">
                  <img
                    src={IMAGES.professionalExpertise}
                    alt="Illustrative close-up of a hairstylist's hands working with a comb during hair styling"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </div>
                <div className="mt-6">
                  <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne-ink">
                    Professional Expertise
                  </p>
                  <h2 className="mt-2 font-serif text-[28px] font-medium text-espresso sm:text-[34px]">
                    Unhurried precision at every chair
                  </h2>
                  <p className="mt-3 font-sans text-[16px] leading-[1.7] text-charcoal/90">
                    Every session focuses on attentive hair and skin assessment, clean technique,
                    and clear communication so you leave feeling comfortable and well-cared for.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Why Choose S&U"
                  title="Built around comfort, versatility, and local convenience"
                />

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {WHY_CHOOSE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="rounded-sm border border-warm-border bg-white p-6"
                    >
                      <span className="font-serif text-[24px] font-semibold text-champagne-ink">
                        {pillar.number}
                      </span>
                      <h3 className="mt-2 font-serif text-[22px] font-medium text-espresso">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-[16px] leading-[1.68] text-charcoal/85">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="bg-white">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <RevealBlock>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Selected Aesthetics"
                title="A glimpse into our editorial gallery"
                description="Explore visual studies across hair colouring, layered cuts, nail artistry, and contemporary salon spaces."
              />
              <EditorialButton to="/gallery" variant="secondary" className="shrink-0 self-start md:self-auto">
                <span>Open Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EditorialButton>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((item) => (
              <RevealBlock key={item.id}>
                <Link
                  to="/gallery"
                  className="group block overflow-hidden rounded-sm border border-warm-border bg-ivory transition-colors hover:border-champagne"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-warm-border/30">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${
                        item.focalPoint ?? 'object-center'
                      } transition-transform duration-500 ease-editorial group-hover:scale-[1.03] motion-reduce:transform-none`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-sans text-[14px] font-medium text-champagne-ink">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-[21px] font-medium text-espresso">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </RevealBlock>
            ))}
          </div>

          <p className="mt-6 font-sans text-[14px] leading-[1.6] text-charcoal/75">
            {SALON_INFO.illustrativeNote}
          </p>
        </div>
      </section>

      <ContactCtaBand tone="light" />
    </>
  );
}
