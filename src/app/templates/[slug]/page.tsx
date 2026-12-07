import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductPresentation from '@/components/product/ProductPresentation';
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
  return {
    title: `${template.name ?? template.category} | Gridvello Studio`,
    description: template.description,
  };
}

export default async function TemplatePage({ params }: Props) {
  const template = publishedTemplateBySlug((await params).slug);
  if (!template) notFound();

  return <ProductPresentation template={template} />;
}
