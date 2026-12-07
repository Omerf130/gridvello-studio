import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Gallery from '@/components/product/Gallery';
import type { Template } from '@/data/templates';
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
  const price = template.price
    ? new Intl.NumberFormat('en', { style: 'currency', currency: template.price.currency }).format(template.price.amount)
    : null;
  const documentation = template.documentation?.filter((item) => /^\/(?!\/)/.test(item.href) || externalUrl(item.href)) ?? [];

  return (
    <>
      <main className={styles.page}>
        <nav aria-label="Breadcrumb"><Link className={styles.back} href="/templates">← All templates</Link></nav>
        {preview && <p className={styles.previewNotice}>DEVELOPMENT PREVIEW / TEST LAYOUT</p>}
        <div className={styles.heading}>
          <p>{template.exhibit} <span>{template.platform}</span></p>
          <h1>{template.name ?? template.category}</h1>
          <p>{template.category}</p>
        </div>
        <div className={styles.layout}>
          <Gallery assets={template.previewAssets ?? []} />
          <div className={styles.info}>
            <p className={styles.label}>ABOUT THIS TEMPLATE</p>
            <p className={styles.description}>{template.description}</p>
            {price && <p className={styles.price}>{price}</p>}
            {(demo || checkout) && <div className={styles.actions}>
              {demo && <a href={demo}>Live preview <span aria-hidden="true">↗</span></a>}
              {checkout && <a href={checkout}>Purchase template <span aria-hidden="true">↗</span></a>}
            </div>}
          </div>
        </div>
        {(template.extendedDescription || template.includedPages?.length || template.features?.length || documentation.length || template.license) && (
          <div className={styles.details}>
            {template.extendedDescription && <section><h2>Overview</h2><p>{template.extendedDescription}</p></section>}
            {!!template.includedPages?.length && <section><h2>Included pages</h2><ul>{template.includedPages.map((item) => <li key={item}>{item}</li>)}</ul></section>}
            {!!template.features?.length && <section><h2>Features</h2><ul>{template.features.map((item) => <li key={item}>{item}</li>)}</ul></section>}
            {!!documentation.length && <section><h2>Documentation</h2><ul>{documentation.map((item) => <li key={item.href}><a href={item.href}>{item.title}</a></li>)}</ul></section>}
            {template.license && <section><h2>License</h2><p>{template.license}</p></section>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
