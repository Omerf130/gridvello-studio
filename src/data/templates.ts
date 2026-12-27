import { isCommerciallyReady } from '@/data/policies';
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
  byline?: string;
  marketingMessage?: string;
  marketplaceUrl?: string;
};

export const templates: Template[] = [
  {
    id: 'istelra',
    slug: 'istelra',
    exhibit: 'EXHIBIT 002',
    name: 'ISTELRA',
    byline: 'Architecture & Interiors Template',
    marketingMessage: 'Designed for spaces worth showcasing.',
    category: 'Architecture',
    platform: 'Framer',
    description: 'A refined Framer template for architecture and interior design studios, combining editorial design, immersive project galleries, and flexible CMS-powered content.',
    extendedDescription: 'ISTELRA is designed for architecture studios, interior designers, independent architects, and creative design practices seeking a refined digital presence. Its editorial layouts, immersive imagery, flexible content management, and reusable design system provide a customizable foundation for presenting projects and services.',
    includedPages: ['Homepage', 'Projects', 'Project Detail', 'Service Detail', 'Contact', 'Custom 404'],
    features: [
      '13 public content routes', '2 CMS collections', '6 project examples and 4 service examples',
      '9 reusable core components', '22 color styles and 36 text styles',
      '17 AI-generated architectural images, presented as illustrative design imagery',
      'Responsive desktop, tablet, and mobile layouts', 'Native Framer animations with reduced-motion support',
      'Native contact form', 'CMS-powered project and service pages', 'Project category filtering',
      'Reusable header and footer', 'Customizable branding, typography, and colors',
      'Getting Started documentation', 'Design System documentation',
      'Direct template-related support, subject to the existing support policy',
    ],
    documentation: [
      { title: 'Getting Started documentation', href: 'https://www.framer.com/marketplace/templates/istelra/' },
      { title: 'Design System documentation', href: 'https://www.framer.com/marketplace/templates/istelra/' },
      { title: 'Contact Gridvello support', href: '/support' },
    ],
    status: 'published',
    featured: true,
    launchPrice: { amount: 59, currency: 'USD' },
    regularPrice: { amount: 69, currency: 'USD' },
    demoUrl: 'https://appreciative-delivers-808301.framer.app/',
    marketplaceUrl: 'https://www.framer.com/marketplace/templates/istelra/',
    gumroadUrl: 'https://gridvellostudio.gumroad.com/l/istelra?wanted=true',
    accentColor: '#35423E',
    previewAssets: [
      { src: '/images/templates/istelra/istelra-cover.webp', alt: 'ISTELRA architecture and interiors Framer template cover, with an editorial project showcase and deep olive interface.', caption: 'Main Cover — a preview of the ISTELRA architecture and interiors template.', width: 1600, height: 1200 },
      { src: '/images/templates/istelra/istelra-overview.webp', alt: 'ISTELRA website overview preview showing project, service, and homepage layouts.', caption: 'Website Overview — selected layouts for presenting a design practice.', width: 1600, height: 1200 },
      { src: '/images/templates/istelra/istelra-responsive.webp', alt: 'ISTELRA responsive layout preview across desktop, tablet, and mobile screens.', caption: 'Fully Responsive — preview of layouts across device sizes.', width: 1600, height: 1200 },
      { src: '/images/templates/istelra/istelra-cms.webp', alt: 'ISTELRA CMS preview showing project and service content management screens.', caption: 'CMS & Content Management — a preview of project and service content.', width: 1600, height: 1200 },
      { src: '/images/templates/istelra/istelra-design-system.webp', alt: 'ISTELRA design system preview showing color styles, typography, and reusable components.', caption: 'Design System — a preview of the visual styles and components.', width: 1600, height: 1200 },
    ],
  },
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
    featured: false,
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
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: price.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price.amount);
  } catch {
    return null;
  }
}

export function getTemplatePricing(template: Template) {
  const introductory = template.launchPrice;
  const plannedRegular = introductory ? template.regularPrice ?? template.price : undefined;
  return {
    currentPrice: formatTemplatePrice(introductory ?? template.price ?? template.regularPrice),
    priceLabel: introductory ? 'INTRODUCTORY PRICE' : null,
    plannedRegularPrice: introductory ? formatTemplatePrice(plannedRegular) : null,
    paymentTerm: introductory ? 'One-time payment' : null,
  };
}

export function templatePurchaseIsAvailable(template: Template) {
  return isCommerciallyReady()
    && template.status === 'published'
    && Boolean(template.gumroadUrl && template.launchPrice);
}
