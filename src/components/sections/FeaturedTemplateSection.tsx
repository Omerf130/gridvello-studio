import Image from 'next/image';
import Link from 'next/link';
import ExternalArrow from '@/components/ui/ExternalArrow';
import { featuredTemplate, getTemplatePricing, templatePurchaseIsAvailable } from '@/data/templates';
import styles from './FeaturedTemplateSection.module.scss';

function safeExternalUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export default function FeaturedTemplateSection() {
  if (!featuredTemplate || featuredTemplate.status !== 'published') return null;
  const preview = featuredTemplate.previewAssets?.[0];
  const demo = safeExternalUrl(featuredTemplate.demoUrl);
  const checkout = templatePurchaseIsAvailable(featuredTemplate) ? safeExternalUrl(featuredTemplate.gumroadUrl) : undefined;
  const pricing = getTemplatePricing(featuredTemplate);

  return <section className={styles.section} aria-labelledby="featured-template-title">
    <header className={styles.header}>
      <p>FEATURED TEMPLATE <span>{featuredTemplate.exhibit}</span></p>
      <span>{featuredTemplate.platform}</span>
    </header>
    <div className={styles.layout}>
      {preview && <figure className={styles.preview}>
        <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(max-width: 40rem) calc(100vw - 2rem), (max-width: 64rem) 58vw, 62vw" quality={90} />
        <figcaption>{preview.caption}</figcaption>
      </figure>}
      <div className={styles.info}>
        <p className={styles.category}>{featuredTemplate.byline ?? featuredTemplate.category}</p>
        <h2 id="featured-template-title">{featuredTemplate.name ?? featuredTemplate.category}</h2>
        {featuredTemplate.marketingMessage && <p className={styles.description}>{featuredTemplate.marketingMessage}</p>}
        <p className={styles.description}>{featuredTemplate.description}</p>
        {pricing.currentPrice && <div className={styles.pricing}>
          {pricing.priceLabel && <p className={styles.offer}>{pricing.priceLabel}</p>}
          <p className={styles.currentPrice}>{pricing.currentPrice}</p>
          {pricing.plannedRegularPrice && <p className={styles.regularPrice}><span>Planned regular price:</span> {pricing.plannedRegularPrice}</p>}
          {pricing.paymentTerm && <p className={styles.paymentTerm}>{pricing.paymentTerm}</p>}
        </div>}
        <div className={styles.actions}>
          <Link href={featuredTemplate.slug ? `/templates/${featuredTemplate.slug}` : '/templates'}>View template <span aria-hidden="true">→</span></Link>
          {checkout && pricing.currentPrice
            ? <a className={styles.purchase} href={checkout} target="_blank" rel="noopener noreferrer" data-analytics-event="purchase_click" data-template-slug={featuredTemplate.slug ?? ''} data-analytics-placement="homepage_featured">Buy template — {pricing.currentPrice.replace(/\.00$/, '')}</a>
            : null}
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label="Live preview (opens in a new tab)" data-analytics-event="demo_click" data-template-slug={featuredTemplate.slug ?? ''} data-analytics-placement="homepage_featured">Live preview <ExternalArrow /></a>}
        </div>
      </div>
    </div>
  </section>;
}
