import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CircleAlert,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { EditorialButton } from '../components/EditorialButton';
import { RevealBlock } from '../components/RevealBlock';
import { SectionHeading } from '../components/SectionHeading';
import { buildWhatsAppUrl, SALON_INFO, SERVICE_CATEGORIES } from '../data/salonData';
import { usePageMeta } from '../hooks/usePageMeta';

/* ---------- Form configuration ---------- */

const ACADEMY_ENQUIRY_LABEL = 'Makeup & Hair Academy Enquiry';
const GENERAL_ENQUIRY_LABEL = 'General Enquiry / Not Sure Yet';

// Option values match the ?service= links used on the Home, Services and About pages.
const SERVICE_OPTIONS: string[] = [
  ...SERVICE_CATEGORIES.map((category) => category.enquiryLabel),
  ACADEMY_ENQUIRY_LABEL,
  GENERAL_ENQUIRY_LABEL,
];

interface FormValues {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
}

type FieldName = 'name' | 'phone' | 'service' | 'date';
type FormErrors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: FormValues = { name: '', phone: '', service: '', date: '', message: '' };
const FIELD_ORDER: FieldName[] = ['name', 'phone', 'service', 'date'];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ---------- Helpers ---------- */

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** Today's date in the visitor's local time zone, formatted for <input type="date">. */
function todayLocalIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function formatIsoDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/**
 * Accepts Indian mobile numbers (10 digits starting 6-9, with optional +91 / 91 / 0 prefix)
 * and plausible international numbers written with a leading "+".
 * Returns a tidy display number, or null when the input is not a sensible phone number.
 */
function normalisePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) return null;

  const hasPlus = trimmed.startsWith('+');
  let digits = trimmed.replace(/\D/g, '');

  if (hasPlus && !digits.startsWith('91')) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : null;
}

function validate(values: FormValues, todayIso: string): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (values.phone.trim() === '') {
    errors.phone = 'Please enter your phone number.';
  } else if (normalisePhone(values.phone) === null) {
    errors.phone = 'Please enter a valid phone number, for example 98765 43210.';
  }

  if (values.service === '') {
    errors.service = 'Please choose the service you are interested in.';
  }

  if (values.date !== '' && values.date < todayIso) {
    errors.date = 'Please choose today’s date or a later date.';
  }

  return errors;
}

function buildEnquiryMessage(values: FormValues): string {
  const phone = normalisePhone(values.phone) ?? values.phone.trim();
  const lines = [
    `Hello ${SALON_INFO.name},`,
    '',
    'I would like to make an enquiry.',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${phone}`,
    `Service of interest: ${values.service}`,
  ];

  if (values.date) lines.push(`Preferred date: ${formatIsoDate(values.date)}`);
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);

  lines.push('', 'Thank you.');
  return lines.join('\n');
}

const FIELD_BASE =
  'mt-2 block w-full rounded-sm border bg-white px-4 py-3 font-sans text-[16px] text-espresso placeholder:text-charcoal/50 transition-colors focus:border-champagne';

function fieldClass(hasError: boolean): string {
  return `${FIELD_BASE} ${hasError ? 'border-red-700' : 'border-warm-border hover:border-taupe'}`;
}

/* ---------- Page ---------- */

export function ContactPage() {
  usePageMeta({
    title: 'Contact | S&U Professional Luxury Unisex Salon, Sanjauli, Shimla',
    description:
      'Contact S&U Professional Luxury Unisex Salon in Sanjauli, Shimla. Call, email, or prepare a WhatsApp enquiry for hair, skin, bridal makeup, nail, and grooming services. Address and opening hours included.',
  });

  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') ?? '';
  const hasValidRequestedService = SERVICE_OPTIONS.includes(requestedService);

  const [values, setValues] = useState<FormValues>({
    ...EMPTY_VALUES,
    service: hasValidRequestedService ? requestedService : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  const todayIso = useMemo(() => todayLocalIso(), []);

  // Pre-select the service when arriving from a "?service=" link.
  useEffect(() => {
    if (hasValidRequestedService) {
      setValues((current) => ({ ...current, service: requestedService }));
    }
  }, [hasValidRequestedService, requestedService]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello S&U Professional Luxury Unisex Salon, I would like to enquire about an appointment or service.',
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (name in errors) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
    if (whatsAppUrl) setWhatsAppUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values, todayIso);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }

    const url = buildWhatsAppUrl(buildEnquiryMessage(values));
    setWhatsAppUrl(url);

    // Opened directly from the submit gesture so browsers do not treat it as a blocked pop-up.
    const opened = window.open(url, '_blank');
    if (opened) {
      opened.opener = null;
    } else {
      window.location.assign(url);
    }
  };

  return (
    <>
      {/* Intro + quick actions */}
      <section className="border-b border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Speak with S&U about your visit"
            description="Call, email, or prepare a WhatsApp message to ask about services, availability, and current pricing. The salon confirms appointments and rates directly."
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <EditorialButton href={SALON_INFO.contact.primaryPhoneHref} variant="primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {SALON_INFO.contact.primaryPhoneDisplay}</span>
            </EditorialButton>
            <EditorialButton
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </EditorialButton>
            <EditorialButton href={SALON_INFO.contact.emailHref} variant="secondary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email the Salon</span>
            </EditorialButton>
          </div>
        </div>
      </section>

      {/* Form + details */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-14 lg:px-12">
          {/* Enquiry form */}
          <div className="lg:col-span-7">
            <RevealBlock>
              <p className="font-sans text-[14px] font-medium tracking-[0.14em] uppercase text-champagne-ink">
                Enquiry Form
              </p>
              <h2 className="mt-2 font-serif text-[30px] font-medium leading-[1.15] text-espresso sm:text-[36px]">
                Prepare a WhatsApp enquiry
              </h2>
              <p className="mt-3 max-w-2xl font-sans text-[16px] leading-[1.7] text-charcoal/90 md:text-[18px]">
                Fill in your details and we will prepare a WhatsApp message for you. Nothing is sent or booked
                until you press Send in WhatsApp yourself.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Service enquiry form"
                className="mt-8 rounded-sm border border-warm-border bg-ivory p-5 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className="font-sans text-[16px] font-medium text-espresso">
                      Name <span className="font-normal text-charcoal/70">(required)</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className={fieldClass(Boolean(errors.name))}
                    />
                    {errors.name && <FieldError id="enquiry-name-error" message={errors.name} />}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="font-sans text-[16px] font-medium text-espresso"
                    >
                      Phone number <span className="font-normal text-charcoal/70">(required)</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      value={values.phone}
                      onChange={handleChange}
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className={fieldClass(Boolean(errors.phone))}
                    />
                    {errors.phone && <FieldError id="enquiry-phone-error" message={errors.phone} />}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="font-sans text-[16px] font-medium text-espresso"
                    >
                      Service of interest <span className="font-normal text-charcoal/70">(required)</span>
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      aria-invalid={errors.service ? true : undefined}
                      aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
                      className={fieldClass(Boolean(errors.service))}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && <FieldError id="enquiry-service-error" message={errors.service} />}
                  </div>

                  <div>
                    <label htmlFor="enquiry-date" className="font-sans text-[16px] font-medium text-espresso">
                      Preferred date <span className="font-normal text-charcoal/70">(optional)</span>
                    </label>
                    <input
                      id="enquiry-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      value={values.date}
                      onChange={handleChange}
                      aria-invalid={errors.date ? true : undefined}
                      aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
                      className={fieldClass(Boolean(errors.date))}
                    />
                    {errors.date && <FieldError id="enquiry-date-error" message={errors.date} />}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-message"
                      className="font-sans text-[16px] font-medium text-espresso"
                    >
                      Message <span className="font-normal text-charcoal/70">(optional)</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      maxLength={600}
                      placeholder="Tell us briefly what you have in mind."
                      value={values.message}
                      onChange={handleChange}
                      className={fieldClass(false)}
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-4">
                  <EditorialButton type="submit" variant="primary" className="w-full sm:w-auto sm:self-start">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Message</span>
                  </EditorialButton>
                  <p className="font-sans text-[14px] leading-[1.6] text-charcoal/80">
                    Opens WhatsApp with your details filled in. You press Send to submit the enquiry; the
                    salon confirms availability and pricing directly.
                  </p>
                </div>

                {whatsAppUrl && (
                  <div
                    role="status"
                    className="mt-6 rounded-sm border border-champagne/60 bg-white p-4 font-sans text-[15px] leading-[1.65] text-espresso"
                  >
                    <p>
                      WhatsApp should now be open with your message ready. Your enquiry has{' '}
                      <strong className="font-semibold">not been sent yet</strong> — please press Send in
                      WhatsApp to submit it.
                    </p>
                    <p className="mt-2">
                      Nothing opened?{' '}
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-champagne-ink underline underline-offset-4 hover:text-espresso"
                      >
                        Open WhatsApp with this message
                      </a>
                      , or call{' '}
                      <a
                        href={SALON_INFO.contact.primaryPhoneHref}
                        className="font-medium text-champagne-ink underline underline-offset-4 hover:text-espresso"
                      >
                        {SALON_INFO.contact.primaryPhoneDisplay}
                      </a>{' '}
                      or email{' '}
                      <a
                        href={SALON_INFO.contact.emailHref}
                        className="break-all font-medium text-champagne-ink underline underline-offset-4 hover:text-espresso"
                      >
                        {SALON_INFO.contact.email}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </RevealBlock>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <RevealBlock>
              <h2 className="font-serif text-[28px] font-medium leading-[1.15] text-espresso sm:text-[32px]">
                Salon details
              </h2>

              <ul className="mt-6 space-y-5 font-sans text-[16px] leading-[1.65] text-charcoal/90">
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-champagne-ink" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-espresso">Phone</p>
                    <p>
                      <a
                        href={SALON_INFO.contact.primaryPhoneHref}
                        className="underline-offset-4 hover:text-champagne-ink hover:underline"
                      >
                        {SALON_INFO.contact.primaryPhoneDisplay}
                      </a>{' '}
                      <span className="text-charcoal/70">(primary)</span>
                    </p>
                    <p>
                      <a
                        href={SALON_INFO.contact.secondaryPhoneHref}
                        className="underline-offset-4 hover:text-champagne-ink hover:underline"
                      >
                        {SALON_INFO.contact.secondaryPhoneDisplay}
                      </a>{' '}
                      <span className="text-charcoal/70">(secondary)</span>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-champagne-ink" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-espresso">Email</p>
                    <a
                      href={SALON_INFO.contact.emailHref}
                      className="break-all underline-offset-4 hover:text-champagne-ink hover:underline"
                    >
                      {SALON_INFO.contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-ink" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-espresso">Address</p>
                    <address className="not-italic">
                      {SALON_INFO.address.line1}
                      <br />
                      {SALON_INFO.address.line2}
                      <br />
                      {SALON_INFO.address.cityStatePin}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Instagram className="mt-1 h-5 w-5 shrink-0 text-champagne-ink" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-espresso">Instagram</p>
                    <a
                      href={SALON_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:text-champagne-ink hover:underline"
                    >
                      {SALON_INFO.contact.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-10 rounded-sm border border-warm-border bg-ivory p-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-champagne-ink" aria-hidden="true" />
                  <h3 className="font-serif text-[24px] font-medium text-espresso">Opening hours</h3>
                </div>
                <dl className="mt-4 font-sans text-[16px] text-charcoal/90">
                  {SALON_INFO.openingHours.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-baseline justify-between gap-4 border-b border-warm-border py-2.5 last:border-b-0"
                    >
                      <dt className="font-medium text-espresso">{row.day}</dt>
                      <dd className="text-right">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 font-sans text-[14px] leading-[1.6] text-charcoal/75">
                  Please confirm hours directly with the salon before travelling, especially around festive
                  holidays.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-warm-border bg-ivory">
        <div className="mx-auto max-w-editorial px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <RevealBlock>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Find Us"
                title="Visit us in Sanjauli, Shimla"
                description={SALON_INFO.address.full}
              />
              <EditorialButton
                href={SALON_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="shrink-0 self-start md:self-auto"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </EditorialButton>
            </div>

            <div className="mt-8 overflow-hidden rounded-sm border border-warm-border bg-white">
              <iframe
                title="Map showing the S&U Professional Luxury Unisex Salon location in Sanjauli, Shimla"
                src={SALON_INFO.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[340px] w-full border-0 md:h-[440px]"
              />
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}

/* ---------- Small presentational helper ---------- */

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 font-sans text-[15px] leading-[1.5] text-red-800">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
