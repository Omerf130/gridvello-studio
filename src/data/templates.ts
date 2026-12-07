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
  status: 'in-development' | 'published' | 'unlisted';
  featured: boolean;
  price?: { amount: number; currency: string };
  demoUrl?: string;
  gumroadUrl?: string;
  previewAssets?: { src: string; alt: string }[];
  accentColor?: string;
};

export const templates: Template[] = [
  {
    id: 'exhibit-001',
    slug: null,
    exhibit: 'EXHIBIT 001',
    name: null,
    category: 'Creative Studio',
    platform: 'Framer Template',
    description: 'A creative studio template in development. Visuals shown are abstract studies.',
    status: 'in-development',
    featured: true,
  },
];

export const featuredTemplate = templates.find((template) => template.featured);

export function publishedTemplateBySlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  return templates.find((template) => template.status === 'published' && template.slug === slug);
}
