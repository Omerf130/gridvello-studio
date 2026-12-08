export type ProductPrice = { amount: number; currency: string };

export type Template = {
  id: string;
  slug: string | null;
  exhibit: string;
  name: string | null;
  category: string;
  platform: string;
  description: string;
  extendedDescription?: string;
  includedPages?: string[];
  features?: string[];
  documentation?: { title: string; href: string }[];
  license?: string;
  refundPolicy?: string;
  salesTerms?: string;
  status: 'in-development' | 'published' | 'unlisted';
  featured: boolean;
  price?: ProductPrice;
  launchPrice?: ProductPrice;
  regularPrice?: ProductPrice;
  demoUrl?: string;
  gumroadUrl?: string;
  previewAssets?: { src: string; alt: string; caption: string; width: number; height: number }[];
  accentColor?: string;
};

export const templates: Template[] = [
  {
    id: 'ofraim',
    slug: 'ofraim',
    exhibit: 'EXHIBIT 001',
    name: 'OFRAIM',
    category: 'Creative Studio & Agency',
    platform: 'Framer',
    description: 'A bold editorial Framer template for creative studios, independent designers, and modern agencies.',
    extendedDescription: 'OFRAIM combines expressive typography, confident layouts, and a distinctive visual identity with a flexible Framer foundation. Designed for creative professionals who want to showcase their work, communicate their expertise, and build a memorable online presence without starting from scratch.',
    includedPages: ['Home', 'Work', 'Project Details — Dynamic CMS', 'About', 'Contact', 'Custom 404'],
    features: [
      'Responsive layouts',
      'CMS-powered project portfolio',
      'Reusable components',
      'Customizable typography and colors',
      'Editorial design system',
      'Project inquiry form layout',
      'No coding required for standard customization',
      "Access to Gridvello's general Framer guides",
    ],
    documentation: [
      { title: 'Getting started with Framer guides', href: '/guides' },
      { title: 'Contact Gridvello support', href: '/support' },
    ],
    status: 'published',
    featured: true,
    launchPrice: { amount: 49, currency: 'USD' },
    regularPrice: { amount: 69, currency: 'USD' },
    demoUrl: 'https://ofraim.framer.website/',
    gumroadUrl: 'https://gridvellostudio.gumroad.com/l/ofraim?wanted=true',
    previewAssets: [
      { src: '/images/templates/ofraim/ofraim-homepage.webp', alt: 'OFRAIM homepage layout with a bold studio headline and orange-accented editorial imagery.', caption: 'Home — an editorial introduction for a creative studio.', width: 1672, height: 941 },
      { src: '/images/templates/ofraim/ofraim-work.webp', alt: 'OFRAIM selected work page with an asymmetric grid of creative project imagery.', caption: 'Work — a visual index of selected projects.', width: 1536, height: 1024 },
      { src: '/images/templates/ofraim/ofraim-project-details.webp', alt: 'OFRAIM project detail layout presenting the MONO visual identity project.', caption: 'Project details — a case study layout for a featured project.', width: 1536, height: 1024 },
      { src: '/images/templates/ofraim/ofraim-services-process.webp', alt: 'Dark interface composition with numbered studio process steps and restrained orange details.', caption: 'Process section — numbered editorial steps within a studio interface.', width: 1199, height: 1312 },
      { src: '/images/templates/ofraim/ofraim-about.webp', alt: 'OFRAIM about page with a studio introduction and warm editorial image.', caption: 'About — a studio introduction and point of view.', width: 1672, height: 941 },
      { src: '/images/templates/ofraim/ofraim-contact.webp', alt: 'OFRAIM contact page with a dark project inquiry form layout.', caption: 'Contact — a project inquiry form layout.', width: 1672, height: 941 },
    ],
  },
];

export const featuredTemplate = templates.find((template) => template.featured);

export function publishedTemplateBySlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  return templates.find((template) => template.status === 'published' && template.slug === slug);
}

export function formatTemplatePrice(price?: ProductPrice) {
  if (!price) return null;
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: price.currency }).format(price.amount);
  } catch {
    return null;
  }
}

export function getTemplatePricing(template: Template) {
  const launch = template.launchPrice;
  const regular = launch ? template.regularPrice ?? template.price : undefined;
  const currentPrice = formatTemplatePrice(launch ?? template.price ?? template.regularPrice);
  let savings: string | null = null;

  if (launch && regular && launch.currency === regular.currency && regular.amount > launch.amount) {
    try {
      savings = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: launch.currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(regular.amount - launch.amount);
    } catch {
      savings = null;
    }
  }

  return {
    currentPrice,
    offerLabel: launch ? `LAUNCH OFFER${savings ? ` — SAVE ${savings}` : ''}` : null,
    futureRegularPrice: savings ? formatTemplatePrice(regular) : null,
  };
}

export function templatePurchaseIsAvailable(template: Template) {
  return template.status === 'published'
    && Boolean(template.gumroadUrl && template.launchPrice && template.license?.trim() && template.refundPolicy?.trim() && template.salesTerms?.trim());
}
