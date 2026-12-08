import type { MetadataRoute } from 'next';
import { guides } from '@/data/guides';
import { siteUrl } from '@/data/site';
import { templates } from '@/data/templates';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = [
    '/',
    '/templates',
    '/guides',
    '/about',
    '/support',
    ...guides.filter((guide) => guide.status === 'published' && guide.articlePath).map((guide) => guide.articlePath!),
    ...templates.filter((template) => template.status === 'published' && template.slug).map((template) => `/templates/${template.slug}`),
  ];

  return [...new Set(paths)].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: 'monthly',
  }));
}
