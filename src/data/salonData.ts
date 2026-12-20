export interface OpeningHourRow {
  day: string;
  hours: string;
  note?: string;
}

export interface ServiceOffering {
  name: string;
  description: string;
  availabilityNote?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  offerings: ServiceOffering[];
  enquiryLabel: string;
  associatedNote?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category:
    | 'Hair Styling'
    | 'Hair Colour'
    | 'Bridal Makeup'
    | 'Party Makeup'
    | 'Nail Art'
    | "Men's Grooming"
    | 'Beauty & Skincare'
    | 'Professional Expertise'
    | 'Salon Interior';
  filterGroup:
    | 'All'
    | 'Hair & Colour'
    | 'Bridal & Makeup'
    | 'Skin & Nails'
    | "Men's Grooming"
    | 'Salon & Expertise';
  aspect: '16/9' | '4/3';
  alt: string;
  caption: string;
  focalPoint?: string;
}

export const SALON_INFO = {
  shortMark: 'S&U',
  name: 'S&U Professional Luxury Unisex Salon',
  tagline: 'Hair, Beauty, Bridal Makeup & Unisex Grooming',
  cityLabel: 'Sanjauli, Shimla',
  owner: {
    name: 'Tanuja Ghedta',
    role: 'Owner & Managing Director',
  },
  address: {
    line1: 'Kusum Kapoor Building, Parking Nest',
    line2: 'Opposite New Commercial Tantia, Sanjauli',
    cityStatePin: 'Shimla, Himachal Pradesh 171006, India',
    full: 'Kusum Kapoor Building, Parking Nest, opposite New Commercial Tantia, Sanjauli, Shimla, Himachal Pradesh 171006, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kusum+Kapoor+Building+Parking+Nest+opposite+New+Commercial+Tantia+Sanjauli+Shimla+Himachal+Pradesh+171006',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Parking+Nest+Sanjauli+Shimla+Himachal+Pradesh+171006&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    primaryPhoneDisplay: '+91 62300 14000',
    primaryPhoneHref: 'tel:+916230014000',
    primaryWhatsappDigits: '916230014000',
    secondaryPhoneDisplay: '+91 82197 43865',
    secondaryPhoneHref: 'tel:+918219743865',
    email: 'ghedtat@gmail.com',
    emailHref: 'mailto:ghedtat@gmail.com',
    instagramHandle: '@snu_professional_',
    instagramUrl: 'https://www.instagram.com/snu_professional_/',
  },
  openingHours: [
    { day: 'Monday', hours: '10:30 AM – 8:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM – 5:00 PM', note: 'Early hours' },
    { day: 'Wednesday', hours: '10:30 AM – 8:00 PM' },
    { day: 'Thursday', hours: '10:30 AM – 8:00 PM' },
    { day: 'Friday', hours: '10:30 AM – 8:00 PM' },
    { day: 'Saturday', hours: '10:30 AM – 8:00 PM' },
    { day: 'Sunday', hours: '10:30 AM – 8:00 PM' },
  ] as OpeningHourRow[],
  associatedBranchesAndVentures: {
    otherBranch: 'B.C.S., New Shimla',
    academyName: 'S&U Professional Makeup & Hair Academy',
    clinicName: 'Cosmo5 Clinic',
  },
  portfolioDisclosure:
    'Independent portfolio concept prepared by AMENTRA. Not commissioned, endorsed, or officially launched by S&U Professional Luxury Unisex Salon. Contact details and hours should be confirmed directly with the salon.',
  illustrativeNote:
    'Visuals displayed across this site are illustrative editorial imagery representing the service categories and aesthetic direction rather than verified photographs of S&U premises, staff, or clients.',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SALON_INFO.contact.primaryWhatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  hero: '/images/hero/su-hero-beauty-editorial.webp',
  hairStyling: '/images/hair/su-hair-styling.webp',
  hairColouring: '/images/hair/su-hair-colouring.webp',
  skinFacial: '/images/skin/su-skin-facial-treatment.webp',
  bridalMakeup: '/images/bridal/su-bridal-makeup.webp',
  partyMakeup: '/images/bridal/su-party-makeup.webp',
  nailArt: '/images/nails/su-nail-art.webp',
  mensHaircut: '/images/transformations/su-mens-haircut.webp',
  hairTransformation: '/images/transformations/su-hair-transformation.webp',
  salonInterior: '/images/interior/su-salon-interior.webp',
  professionalExpertise: '/images/expertise/su-professional-expertise.webp',
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair-services',
    slug: 'hair-services',
    number: '01',
    title: 'Hair Services',
    subtitle: 'Cut, colour, texture & restorative care',
    summary:
      'From everyday structured haircuts and effortless blow-dries to dimensional colour, keratin care, and nourishing hair spa rituals tailored to your hair texture.',
    images: [
      {
        src: IMAGES.hairStyling,
        alt: 'Illustrative editorial photograph of a hairstylist carefully sectioning and styling dark shoulder-length hair in a refined salon',
        caption: 'Precision haircuts and salon blow-dry styling',
      },
      {
        src: IMAGES.hairColouring,
        alt: 'Illustrative editorial photograph showcasing warm chocolate brown and caramel balayage tones on wavy hair',
        caption: 'Blended colour, highlights, and dimensional balayage',
      },
      {
        src: IMAGES.hairTransformation,
        alt: 'Illustrative editorial photograph of a layered women’s haircut with soft face-framing finish and healthy gloss',
        caption: 'Layered restyling and smooth finished movement',
      },
    ],
    offerings: [
      {
        name: 'Haircuts & Styling',
        description:
          'Tailored cuts, shaping, and finish styling designed around natural growth patterns and daily maintenance preferences.',
      },
      {
        name: 'Blow-Dry & Occasion Styling',
        description:
          'Smooth blow-dries, soft waves, and event-ready hair finishing for formal gatherings and everyday polish.',
      },
      {
        name: 'Hair Colouring & Highlights',
        description:
          'Global colour, root touch-ups, dimensional highlights, and modern balayage techniques following consultation.',
      },
      {
        name: 'Hair Treatments & Hair Spa',
        description:
          'Conditioning rituals and scalp-focused hair spa sessions aimed at hydration, manageability, and softness.',
      },
      {
        name: 'Keratin & Smoothening Services',
        description:
          'Texture-refining smoothing treatments tailored after assessing hair condition and past colour history.',
      },
      {
        name: 'Hair Extensions & Custom Styling',
        description:
          'Additional volume and length styling options available upon advance consultation and suitability check.',
        availabilityNote: 'Available where offered — please confirm prior to visiting.',
      },
    ],
    enquiryLabel: 'Hair Services',
  },
  {
    id: 'skin-and-beauty',
    slug: 'skin-and-beauty',
    number: '02',
    title: 'Skin & Beauty',
    subtitle: 'Facials, D-Tan & gentle grooming',
    summary:
      'Calm, hygienic skincare and essential beauty treatments designed to refresh tired skin, maintain clean brow definition, and support regular personal care.',
    images: [
      {
        src: IMAGES.skinFacial,
        alt: 'Illustrative editorial photograph of a beauty therapist performing a calm facial skincare treatment in a neutral treatment room',
        caption: 'Relaxing facials and clean beauty care',
      },
    ],
    offerings: [
      {
        name: 'Facial Services',
        description:
          'Cleansing, exfoliating, and hydrating facial treatments selected according to individual skin comfort and goals.',
      },
      {
        name: 'D-Tan & Skincare',
        description:
          'Gentle surface brightening and restorative care to address sun exposure and maintain an even complexion feel.',
      },
      {
        name: 'Threading',
        description:
          'Clean brow shaping and precision facial threading for balanced, natural framing.',
      },
      {
        name: 'Face Waxing',
        description:
          'Carefully performed facial waxing using hygienic technique and soothing post-care.',
      },
    ],
    enquiryLabel: 'Skin & Beauty',
  },
  {
    id: 'makeup-and-bridal',
    slug: 'makeup-and-bridal',
    number: '03',
    title: 'Makeup & Bridal',
    subtitle: 'Bridal artistry, party looks & draping',
    summary:
      'Thoughtfully composed bridal and occasion makeup tailored to lighting, attire, and personal comfort — paired with traditional hairstyling and saree or dupatta draping.',
    images: [
      {
        src: IMAGES.bridalMakeup,
        alt: 'Illustrative editorial portrait of an Indian bride wearing traditional crimson and champagne bridal attire with refined bridal makeup',
        caption: 'Traditional bridal makeup and jewellery-ready styling',
      },
      {
        src: IMAGES.partyMakeup,
        alt: 'Illustrative editorial portrait showing soft-glam party makeup with natural skin finish and soft rose lip colour',
        caption: 'Soft-glam party makeup for receptions and celebrations',
      },
    ],
    offerings: [
      {
        name: 'Bridal Makeup',
        description:
          'Custom bridal looks designed to complement your outfit, jewellery, and ceremony schedule with skin-first preparation.',
      },
      {
        name: 'HD & Airbrush Makeup Options',
        description:
          'Lightweight, camera-friendly finish techniques discussed during pre-event consultation.',
        availabilityNote: 'Technique availability can be confirmed during enquiry.',
      },
      {
        name: 'Party & Occasion Makeup',
        description:
          'Refined soft-glam or evening looks for wedding guests, engagements, festive events, and formal evenings.',
      },
      {
        name: 'Bridal Hairstyling',
        description:
          'Structured buns, floral-ready updos, and soft waves shaped to stay secure beneath veils or dupattas.',
      },
      {
        name: 'Saree & Dupatta Draping',
        description:
          'Crisp, comfortable pleating and pinning for bridal lehengas, sarees, and ceremonial ensembles.',
      },
    ],
    enquiryLabel: 'Makeup & Bridal',
  },
  {
    id: 'nail-services',
    slug: 'nail-services',
    number: '04',
    title: 'Nail Services',
    subtitle: 'Manicure, pedicure & subtle nail artistry',
    summary:
      'Clean nail shaping, hand and foot care, and understated or expressive nail art designed to finish your everyday or occasion look.',
    images: [
      {
        src: IMAGES.nailArt,
        alt: 'Illustrative editorial close-up of manicured hands featuring nude blush and subtle champagne nail art details',
        caption: 'Precision manicure and subtle champagne nail artistry',
      },
    ],
    offerings: [
      {
        name: 'Manicure & Pedicure',
        description:
          'Cuticle care, nail shaping, exfoliation, and relaxing hand and foot grooming.',
      },
      {
        name: 'Nail Art',
        description:
          'Minimal neutral accents, French tips, shimmer touches, and bespoke event designs.',
      },
      {
        name: 'Nail Extensions',
        description:
          'Length and shape enhancements offered subject to technician schedule and preferred finish.',
        availabilityNote: 'Offered where available — please confirm in advance.',
      },
    ],
    enquiryLabel: 'Nail Services',
  },
  {
    id: 'mens-grooming',
    slug: 'mens-grooming',
    number: '05',
    title: "Men's Grooming",
    subtitle: 'Tailored cuts, beard architecture & care',
    summary:
      'Dedicated unisex grooming tailored for men seeking sharp, balanced haircuts, clean beard lines, traditional shaving, and natural-looking colour care.',
    images: [
      {
        src: IMAGES.mensHaircut,
        alt: 'Illustrative editorial portrait of a man with a textured modern haircut and neatly shaped beard in a calm contemporary salon',
        caption: 'Structured men’s cuts and tailored beard grooming',
      },
    ],
    offerings: [
      {
        name: "Men's Haircut & Styling",
        description:
          'Classic scissor cuts, textured fades, and executive trims styled for effortless daily upkeep.',
      },
      {
        name: 'Beard Grooming & Shaping',
        description:
          'Balanced trimming, cheek and neckline definition, and conditioning finish.',
      },
      {
        name: 'Shaving',
        description:
          'Comfortable close shave service with skin-soothing preparation and post-shave care.',
      },
      {
        name: 'Beard & Hair Colouring',
        description:
          'Natural-toned coverage and subtle blending where available upon consultation.',
        availabilityNote: 'Offered where available — please enquire for colour options.',
      },
    ],
    enquiryLabel: "Men's Grooming",
  },
  {
    id: 'permanent-makeup-associated',
    slug: 'permanent-makeup',
    number: '06',
    title: 'Permanent Makeup & Associated Offerings',
    subtitle: 'Associated with Cosmo5 Clinic — separate enquiry required',
    summary:
      'Permanent makeup and advanced skin procedures are referenced alongside S&U’s broader network and Cosmo5 Clinic. Availability at the Sanjauli salon varies and requires direct confirmation.',
    images: [],
    offerings: [
      {
        name: 'Eyebrow Microblading & Shading',
        description:
          'Semi-permanent brow definition techniques coordinated through associated specialist consultation.',
        availabilityNote: 'Requires advance confirmation of location and specialist schedule.',
      },
      {
        name: 'Lip Blush & Neutralisation',
        description:
          'Tonal balancing and subtle semi-permanent lip tinting discussed in dedicated consultation.',
        availabilityNote: 'Associated offering — confirm availability with the salon.',
      },
      {
        name: 'Permanent Eyeliner & Lash Lifts',
        description:
          'Eye-enhancing semi-permanent definition and natural lash lifting procedures.',
        availabilityNote: 'Associated offering — confirm availability with the salon.',
      },
      {
        name: 'Advanced Skin Treatments (Cosmo5 Clinic)',
        description:
          'Specialised aesthetic skincare treatments associated with Cosmo5 Clinic rather than standard walk-in Sanjauli salon services.',
        availabilityNote: 'Separate enquiry required to verify venue, consultation, and suitability.',
      },
    ],
    enquiryLabel: 'Permanent Makeup / Clinic Enquiry',
    associatedNote:
      'Important notice: Not all permanent makeup or clinic-linked procedures are performed directly at the Sanjauli salon counter. Please enquire before visiting to confirm branch availability, specialist dates, and consultation requirements.',
  },
];

export const HOME_FEATURED_SERVICES = [
  {
    title: 'Hair Styling & Colouring',
    description:
      'Precision haircuts, dimensional balayage, restorative hair spa care, and keratin smoothening.',
    image: IMAGES.hairStyling,
    alt: 'Illustrative photograph of a hairstylist working on glossy shoulder-length dark hair',
    to: '/services#hair-services',
  },
  {
    title: 'Skin & Facial Services',
    description:
      'Calming facials, D-Tan skincare, threading, and gentle facial grooming in a clean environment.',
    image: IMAGES.skinFacial,
    alt: 'Illustrative photograph of a relaxing beauty facial treatment',
    to: '/services#skin-and-beauty',
  },
  {
    title: 'Bridal & Party Makeup',
    description:
      'Thoughtfully composed bridal, reception, and occasion makeup with hairstyling and saree draping.',
    image: IMAGES.bridalMakeup,
    alt: 'Illustrative bridal makeup portrait in crimson and muted champagne attire',
    to: '/services#makeup-and-bridal',
  },
  {
    title: 'Nail Care & Nail Art',
    description:
      'Clean manicure and pedicure grooming paired with refined neutral or statement nail art.',
    image: IMAGES.nailArt,
    alt: 'Illustrative close-up of manicured hands with nude blush and champagne nail art',
    to: '/services#nail-services',
  },
  {
    title: "Men's Grooming",
    description:
      'Tailored haircuts, structured beard shaping, and comfortable shaving for modern unisex grooming.',
    image: IMAGES.mensHaircut,
    alt: 'Illustrative portrait of a man with a crisp modern haircut and groomed beard',
    to: '/services#mens-grooming',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'True Unisex Hospitality',
    description:
      'Designed to welcome both men and women comfortably — from sharp haircuts and beard care to bridal artistry and restorative skincare.',
  },
  {
    number: '02',
    title: 'Hair, Beauty & Nail Care Under One Roof',
    description:
      'Coordinate haircuts, colour, facials, manicures, and occasion makeup in one calm, streamlined visit.',
  },
  {
    number: '03',
    title: 'Consultation-First Approach',
    description:
      'Every service begins with listening closely to hair texture, skin comfort, and event expectations before recommending treatments.',
  },
  {
    number: '04',
    title: 'Accessible Sanjauli Location',
    description:
      'Conveniently situated at Kusum Kapoor Building, Parking Nest, opposite New Commercial Tantia in Sanjauli, Shimla.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bridal-editorial',
    src: IMAGES.bridalMakeup,
    title: 'Traditional Bridal Portrait',
    category: 'Bridal Makeup',
    filterGroup: 'Bridal & Makeup',
    aspect: '4/3',
    focalPoint: 'object-top',
    alt: 'Illustrative bridal makeup portrait featuring natural skin finish, defined eyes, and traditional attire',
    caption: 'Balanced bridal artistry paired with traditional attire and jewellery.',
  },
  {
    id: 'party-soft-glam',
    src: IMAGES.partyMakeup,
    title: 'Soft-Glam Occasion Look',
    category: 'Party Makeup',
    filterGroup: 'Bridal & Makeup',
    aspect: '4/3',
    focalPoint: 'object-top',
    alt: 'Illustrative party makeup look with soft rose lips and luminous natural skin',
    caption: 'Understated evening glamour suited to receptions and festive gatherings.',
  },
  {
    id: 'hair-colour-balayage',
    src: IMAGES.hairColouring,
    title: 'Chocolate & Caramel Balayage',
    category: 'Hair Colour',
    filterGroup: 'Hair & Colour',
    aspect: '4/3',
    focalPoint: 'object-center',
    alt: 'Illustrative hair colour photograph showing chocolate brown hair with blended caramel highlights',
    caption: 'Warm tonal dimension designed for natural movement and soft grow-out.',
  },
  {
    id: 'hair-styling-session',
    src: IMAGES.hairStyling,
    title: 'Precision Hair Styling',
    category: 'Hair Styling',
    filterGroup: 'Hair & Colour',
    aspect: '4/3',
    focalPoint: 'object-top',
    alt: 'Illustrative salon photograph of a stylist shaping glossy shoulder-length waves',
    caption: 'Detailed sectioning and texture control for smooth, natural-looking movement.',
  },
  {
    id: 'hair-layered-blowout',
    src: IMAGES.hairTransformation,
    title: 'Layered Silhouette & Gloss',
    category: 'Hair Styling',
    filterGroup: 'Hair & Colour',
    aspect: '4/3',
    focalPoint: 'object-top',
    alt: 'Illustrative photograph of healthy layered dark hair finished with a soft blowout',
    caption: 'Face-framing layers finished for volume, bounce, and natural shine.',
  },
  {
    id: 'mens-grooming-cut',
    src: IMAGES.mensHaircut,
    title: "Structured Men's Cut & Beard",
    category: "Men's Grooming",
    filterGroup: "Men's Grooming",
    aspect: '4/3',
    focalPoint: 'object-top',
    alt: 'Illustrative men’s grooming portrait showing a textured fade haircut and neat beard',
    caption: 'Clean fade proportions paired with sharp, natural beard contours.',
  },
  {
    id: 'skin-facial-care',
    src: IMAGES.skinFacial,
    title: 'Restorative Facial Care',
    category: 'Beauty & Skincare',
    filterGroup: 'Skin & Nails',
    aspect: '4/3',
    focalPoint: 'object-center',
    alt: 'Illustrative skincare photograph of a calming facial treatment session',
    caption: 'Calm, hygienic skincare rituals focused on comfort and refreshed radiance.',
  },
  {
    id: 'nail-art-champagne',
    src: IMAGES.nailArt,
    title: 'Blush & Champagne Manicure',
    category: 'Nail Art',
    filterGroup: 'Skin & Nails',
    aspect: '4/3',
    focalPoint: 'object-center',
    alt: 'Illustrative manicure close-up featuring sheer blush and champagne nail detailing',
    caption: 'Refined oval shaping with delicate nude blush and metallic champagne accents.',
  },
  {
    id: 'professional-expertise',
    src: IMAGES.professionalExpertise,
    title: 'Attentive Craftsmanship',
    category: 'Professional Expertise',
    filterGroup: 'Salon & Expertise',
    aspect: '4/3',
    focalPoint: 'object-center',
    alt: 'Illustrative close-up of a hairstylist’s hands working gently with a comb during hair styling',
    caption: 'Measured technique and unhurried attention during every chair consultation.',
  },
  {
    id: 'salon-interior-concept',
    src: IMAGES.salonInterior,
    title: 'Contemporary Salon Space',
    category: 'Salon Interior',
    filterGroup: 'Salon & Expertise',
    aspect: '16/9',
    focalPoint: 'object-center',
    alt: 'Illustrative architectural photograph of a modern ivory and espresso salon interior',
    caption: 'Warm ivory tones, arched mirrors, and deep espresso seating for a calm visit.',
  },
  {
    id: 'beauty-editorial-hero',
    src: IMAGES.hero,
    title: 'Modern Editorial Beauty',
    category: 'Party Makeup',
    filterGroup: 'Bridal & Makeup',
    aspect: '16/9',
    focalPoint: 'object-top',
    alt: 'Illustrative beauty editorial portrait in warm studio lighting against a dark espresso backdrop',
    caption: 'Refined makeup and natural hair texture framed in warm editorial lighting.',
  },
];
