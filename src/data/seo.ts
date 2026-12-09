import type { Metadata } from 'next';
import { siteUrl } from '@/data/site';

const defaultOgImage = siteUrl ? new URL('/opengraph-image', siteUrl).toString() : '/opengraph-image';

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: siteUrl ? new URL(path, siteUrl).toString() : path,
      title,
      description,
      images: [{ url: defaultOgImage, width: 1200, height: 630, alt: 'Gridvello Studio — Framer templates for ambitious brands' }],
    },
  };
}
