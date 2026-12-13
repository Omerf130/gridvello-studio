import type { Metadata } from 'next';
import Image from 'next/image';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import ExternalArrow from '@/components/ui/ExternalArrow';
import { getTemplatePricing, publishedTemplateBySlug, templatePurchaseIsAvailable, templates, type Template } from '@/data/templates';
import styles from './page.module.scss';
import { pageMetadata } from '@/data/seo';

export const metadata: Metadata = pageMetadata({ title: 'Templates | Gridvello Studio', description: 'Distinctive websites. Designed for Framer.', path: '/templates' });

export const revalidate = 3600;

function safeExternalUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function Exhibit({ template }: { template: Template }) {
  const preview = template.previewAssets?.[0];
  const demo = safeExternalUrl(template.demoUrl);
  const checkout = templatePurchaseIsAvailable(template) ? safeExternalUrl(template.gumroadUrl) : undefined;
  const pricing = getTemplatePricing(template);

  return (
    <article className={styles.exhibit}>
      <div className={styles.preview}>
        {preview ? (
          <Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 62vw, 65vw" quality={90} />
        ) : <p className={styles.unavailable}>Preview unavailable</p>}
      </div>
      <div className={styles.info}>
        <p className={styles.meta}>{template.exhibit} <span>{template.platform}</span></p>
        <h2>{template.name ?? template.category}</h2>
        {template.name && <p className={styles.category}>{template.category}</p>}
        <p className={styles.description}>{template.description}</p>
        {pricing.currentPrice && <div className={styles.price}>
          {pricing.priceLabel && <p className={styles.offer}>{pricing.priceLabel}</p>}
          <p className={styles.currentPrice}>{pricing.currentPrice}</p>
          {pricing.plannedRegularPrice && <p className={styles.regularPrice}><span>Planned regular price:</span> {pricing.plannedRegularPrice}</p>}
          {pricing.paymentTerm && <p className={styles.paymentTerm}>{pricing.paymentTerm}</p>}
        </div>}
        <div className={styles.actions}>
          {template.slug && publishedTemplateBySlug(template.slug) === template && <Link href={`/templates/${template.slug}`}>View template <span aria-hidden="true">→</span></Link>}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label="Live preview (opens in a new tab)" data-analytics-event="demo_click" data-template-slug={template.slug ?? ''} data-analytics-placement="templates_catalog">Live preview <ExternalArrow /></a>}
          {checkout && pricing.currentPrice && <a href={checkout} target="_blank" rel="noopener noreferrer" data-analytics-event="purchase_click" data-template-slug={template.slug ?? ''} data-analytics-placement="templates_catalog">Buy template — {pricing.currentPrice.replace(/\.00$/, '')}</a>}
        </div>
      </div>
    </article>
  );
}

export default function TemplatesPage() {
  const published = templates.filter((template) => template.status === 'published');
  const visible = [...published].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <>
      <main className={styles.page}>
        <header className={styles.intro}>
          <p className={styles.meta}>THE TEMPLATE INDEX</p>
          <div><h1>Templates.</h1><p>Distinctive websites. Designed for Framer.</p></div>
        </header>
        {visible.length === 0 && <p className={styles.notice}>The first collection is being prepared. Check back for the launch.</p>}
        <div className={styles.list}>
          {visible.map((template) => <Exhibit key={template.id} template={template} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}
