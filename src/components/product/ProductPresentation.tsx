import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Gallery from '@/components/product/Gallery';
import ExternalArrow from '@/components/ui/ExternalArrow';
import PolicyPurchaseSummary from '@/components/policy/PolicyPurchaseSummary';
import { getTemplatePricing, templatePurchaseIsAvailable, type Template } from '@/data/templates';
import styles from './ProductPresentation.module.scss';

function externalUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export default function ProductPresentation({ template, preview = false }: { template: Template; preview?: boolean }) {
  const demo = externalUrl(template.demoUrl);
  const checkout = externalUrl(template.gumroadUrl);
  const pricing = getTemplatePricing(template);
  const purchaseEnabled = Boolean(checkout && pricing.currentPrice && templatePurchaseIsAvailable(template));
  const documentation = template.documentation?.filter((item) => /^\/(?!\/)/.test(item.href) || externalUrl(item.href)) ?? [];
  const gettingStarted = documentation.filter((item) => item.href === '/guides');
  const support = documentation.filter((item) => item.href === '/support');
  const otherDocumentation = documentation.filter((item) => item.href !== '/guides' && item.href !== '/support');

  return (
    <>
      <main className={styles.page}>
        <nav aria-label="Breadcrumb"><Link className={styles.back} href="/templates">← All templates</Link></nav>
        {preview && <p className={styles.previewNotice}>DEVELOPMENT PREVIEW / TEST LAYOUT</p>}
        <div className={styles.heading}>
          <p>{template.category} <span>{template.platform} TEMPLATE</span></p>
          <h1>{template.name ?? template.category}</h1>
          <p>{template.exhibit}</p>
        </div>
        <div className={styles.layout}>
          <Gallery assets={template.previewAssets ?? []} />
          <div className={styles.info}>
            <p className={styles.label}>ABOUT {template.name}</p>
            {template.byline && <p className={styles.byline}>{template.byline}</p>}
            {template.marketingMessage && <p className={styles.message}>{template.marketingMessage}</p>}
            <p className={styles.description}>{template.description}</p>
            {pricing.currentPrice && <div className={styles.priceBlock}>
              {pricing.priceLabel && <p className={styles.offer}>{pricing.priceLabel}</p>}
              <p className={styles.price}>{pricing.currentPrice}</p>
              {pricing.plannedRegularPrice && <p className={styles.regularPrice}><span>Planned regular price:</span> {pricing.plannedRegularPrice}</p>}
          {pricing.paymentTerm && <p className={styles.paymentTerm}>{pricing.paymentTerm}</p>}
            </div>}
            <div className={styles.actions}>
              {purchaseEnabled && checkout && pricing.currentPrice && <a className={styles.purchase} href={checkout} target="_blank" rel="noopener noreferrer" data-analytics-event="purchase_click" data-template-slug={template.slug ?? ''} data-analytics-placement="product_detail">Buy template — {pricing.currentPrice.replace(/\.00$/, '')}</a>}
              {!purchaseEnabled && pricing.currentPrice && <p className={styles.checkoutNotice}>Purchase link available at launch.</p>}
              {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label="Live preview (opens in a new tab)" data-analytics-event="demo_click" data-template-slug={template.slug ?? ''} data-analytics-placement="product_detail">Live preview <ExternalArrow /></a>}
              {externalUrl(template.marketplaceUrl) && <a href={externalUrl(template.marketplaceUrl)} target="_blank" rel="noopener noreferrer">Framer Marketplace <ExternalArrow /></a>}
            </div>
            <PolicyPurchaseSummary />
          </div>
        </div>
        {(template.extendedDescription || template.includedPages?.length || template.features?.length || documentation.length || template.license || template.refundPolicy || template.salesTerms) && (
          <div className={styles.details}>
            {template.extendedDescription && <section><h2>About {template.name ?? 'this template'}</h2><p>{template.extendedDescription}</p></section>}
            {!!template.includedPages?.length && <section><h2>What’s included</h2><ul>{template.includedPages.map((item) => <li key={item}>{item}</li>)}</ul></section>}
            {!!template.features?.length && <section><h2>Template features</h2><ul>{template.features.map((item) => <li key={item}>{item}</li>)}</ul></section>}
            {!!gettingStarted.length && <section><h2>Getting started</h2><ul>{gettingStarted.map((item) => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul></section>}
            {!!(support.length || otherDocumentation.length) && <section><h2>Documentation &amp; support</h2><ul>{[...otherDocumentation, ...support].map((item) => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul></section>}
            {template.license && <section><h2>License</h2><p>{template.license}</p></section>}
            {template.refundPolicy && <section><h2>Refund policy</h2><p>{template.refundPolicy}</p></section>}
            {template.salesTerms && <section><h2>Sales terms</h2><p>{template.salesTerms}</p></section>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
