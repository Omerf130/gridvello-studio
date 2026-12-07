import { notFound } from 'next/navigation';
import ProductPresentation from '@/components/product/ProductPresentation';
import { featuredTemplate } from '@/data/templates';

export default function DevelopmentProductPreview() {
  if (process.env.NODE_ENV !== 'development' || !featuredTemplate) notFound();
  return <ProductPresentation template={featuredTemplate} preview />;
}
