import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductPresentation from '@/components/product/ProductPresentation';
import { siteUrl } from '@/data/site';
import { publishedTemplateBySlug, templates } from '@/data/templates';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return templates.flatMap((template) =>
    template.slug && publishedTemplateBySlug(template.slug) === template ? [{ slug: template.slug }] : [],
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const template = publishedTemplateBySlug((await params).slug);
  if (!template) return {};
  const image = template.previewAssets?.[0];
  return {
    title: `${template.name ?? template.category} — Framer Template | Gridvello Studio`,
    description: template.description,
    ...(siteUrl ? {
      alternates: { canonical: `/templates/${template.slug}` },
      openGraph: {
        type: 'website',
        url: `/templates/${template.slug}`,
        title: `${template.name ?? template.category} — Framer Template | Gridvello Studio`,
        description: template.description,
        ...(image ? { images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } : {}),
      },
    } : {}),
  };
}

export default async function TemplatePage({ params }: Props) {
  const template = publishedTemplateBySlug((await params).slug);
  if (!template) notFound();

  return <ProductPresentation template={template} />;
}
