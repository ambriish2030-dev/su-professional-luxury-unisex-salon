import { ArrowRight, GraduationCap, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { ContactCtaBand } from '../components/ContactCtaBand';
import { EditorialButton } from '../components/EditorialButton';
import { RevealBlock } from '../components/RevealBlock';
import { SectionHeading } from '../components/SectionHeading';
import { IMAGES, SALON_INFO } from '../data/salonData';
import { usePageMeta } from '../hooks/usePageMeta';

const PHILOSOPHY_POINTS = [
  {
    icon: Users,
    title: 'Welcoming Unisex Experience',
    description:
      'Every service menu and station is structured to serve both men and women comfortably, from precision grooming to bridal preparation.',
  },
  {
    icon: Sparkles,
    title: 'Considered Aesthetic Balance',
    description:
      'Whether a guest prefers subtle everyday maintenance or celebratory styling, looks are adapted to individual features and comfort.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean, Respectful Standards',
    description:
      'Emphasis on tidy workstations, sanitised tools, and unhurried personal attention throughout each visit.',
  },
];

export function AboutPage() {
  usePageMeta({
    title: 'About | S&U Professional Luxury Unisex Salon, Sanjauli, Shimla',
    description:
      'Learn about S&U Professional Luxury Unisex Salon in Sanjauli, Shimla, Owner & Managing Director Tanuja Ghedta, our philosophy, and the associated Makeup & Hair Academy.',
  });

  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <SectionHeading
            as="h1"
            eyebrow="About S&U"
            title="Modern unisex salon care rooted in Sanjauli, Shimla"
            description="S&U Professional Luxury Unisex Salon brings together hair, skincare, bridal artistry, nail care, and grooming with an emphasis on calm professionalism and accessible local care."
          />
        </div>
      </section>

      {/* Salon Background & Interior Visual */}
      <section className="border-b border-warm-border bg-white">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <RevealBlock>
            <div className="overflow-hidden rounded-sm border border-warm-border bg-ivory">
              <img
                src={IMAGES.salonInterior}
                alt="Illustrative architectural view of a contemporary ivory and espresso luxury salon interior"
                loading="eager"
                className="aspect-[16/9] w-full object-cover object-center"
              />
              <div className="border-t border-warm-border bg-ivory/70 px-5 py-3">
                <p className="font-sans text-[14px] text-charcoal/80">
                  Illustrative interior concept reflecting a serene ivory and deep espresso salon aesthetic.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Salon Background"
                  title="Serving Sanjauli and the wider Shimla community"
                />
              </div>

              <div className="space-y-5 font-sans text-[16px] leading-[1.72] text-charcoal/90 md:text-[18px] lg:col-span-7">
                <p>
                  Operating in Sanjauli at {SALON_INFO.address.line1}, {SALON_INFO.address.line2},{' '}
                  {SALON_INFO.name} provides a versatile menu covering haircuts, hair colouring and
                  restorative treatments, facials and skincare, bridal and occasion makeup, nail
                  artistry, and men&rsquo;s grooming.
                </p>
                <p>
                  Alongside the Sanjauli salon, S&amp;U is associated with a broader Shimla beauty
                  presence, including another branch in {SALON_INFO.associatedBranchesAndVentures.otherBranch}{' '}
                  and a professional training academy. Operational hours, address details, and
                  booking enquiries on this website focus on the Sanjauli branch; visitors are
                  always welcome to confirm branch-specific availability directly by phone.
                </p>
                <div className="flex items-start gap-3 rounded-sm border border-warm-border bg-ivory p-5 text-[15px] leading-[1.65]">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-ink" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-espresso">Sanjauli Salon Address</span>
                    <span className="text-charcoal/85">{SALON_INFO.address.full}</span>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Owner & Leadership */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne-ink">
                  Leadership
                </p>
                <h2 className="mt-3 font-serif text-[32px] font-medium leading-[1.15] text-espresso sm:text-[38px]">
                  {SALON_INFO.owner.name}
                </h2>
                <p className="mt-1.5 font-sans text-[16px] font-medium text-champagne-ink">
                  {SALON_INFO.owner.role}
                </p>
                <p className="mt-5 font-sans text-[16px] leading-[1.72] text-charcoal/90 md:text-[18px]">
                  As Owner and Managing Director of {SALON_INFO.name}, {SALON_INFO.owner.name}{' '}
                  oversees the salon&rsquo;s service direction across hair, beauty, makeup, and
                  unisex grooming, as well as the connected{' '}
                  {SALON_INFO.associatedBranchesAndVentures.academyName}.
                </p>
                <p className="mt-4 font-sans text-[16px] leading-[1.72] text-charcoal/90 md:text-[18px]">
                  The emphasis across day-to-day appointments is practical and personal: listening
                  carefully to what each visitor wants to achieve, offering honest guidance on hair
                  and skin care, and maintaining a warm, respectful atmosphere for every client.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-sm border border-warm-border bg-white">
                  <img
                    src={IMAGES.professionalExpertise}
                    alt="Illustrative editorial close-up showing careful hands styling dark wavy hair with a salon comb"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                  <div className="border-t border-warm-border px-5 py-3">
                    <p className="font-sans text-[14px] text-charcoal/80">
                      Illustrative editorial photograph highlighting attentive salon craftsmanship.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Salon Philosophy & Customer Experience */}
      <section className="border-b border-warm-border bg-white">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <RevealBlock>
            <SectionHeading
              eyebrow="Philosophy & Experience"
              title="How every appointment is approached"
              description="Great salon work starts long before scissors or brushes are picked up — with attentive listening and realistic recommendations."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PHILOSOPHY_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-sm border border-warm-border bg-ivory p-7"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-champagne/40 bg-white text-champagne-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-[23px] font-medium text-espresso">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[16px] leading-[1.68] text-charcoal/85">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Associated Academy */}
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Related Venture</span>
                </p>
                <h2 className="mt-3 font-serif text-[30px] font-medium leading-[1.15] text-ivory sm:text-[36px] md:text-[42px]">
                  {SALON_INFO.associatedBranchesAndVentures.academyName}
                </h2>
                <p className="mt-4 font-sans text-[16px] leading-[1.7] text-ivory/85 md:text-[18px]">
                  Connected with the salon is the{' '}
                  {SALON_INFO.associatedBranchesAndVentures.academyName}, created for aspiring
                  beauty, hair, and makeup learners looking to build foundational industry skills.
                </p>
                <p className="mt-4 font-sans text-[16px] leading-[1.7] text-ivory/80">
                  For current batch schedules, curriculum scope, fees, and admissions information,
                  please reach out to the salon team directly so accurate up-to-date details can be
                  shared.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <EditorialButton
                  to="/contact?service=Makeup%20%26%20Hair%20Academy%20Enquiry"
                  variant="champagne"
                >
                  <span>Enquire About the Academy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </EditorialButton>
                <EditorialButton to="/services" variant="outline-light">
                  <span>Explore Salon Services</span>
                </EditorialButton>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <ContactCtaBand tone="light" />
    </>
  );
}
