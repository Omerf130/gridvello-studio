import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { publishedTemplateBySlug, templates, type Template } from '@/data/templates';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Templates | Gridvello Studio',
  description: 'Distinctive websites. Designed for Framer.',
};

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

function Exhibit({ template, provisional = false }: { template: Template; provisional?: boolean }) {
  const preview = template.previewAssets?.[0];
  const demo = safeExternalUrl(template.demoUrl);
  const checkout = safeExternalUrl(template.gumroadUrl);
  const price = template.price
    ? new Intl.NumberFormat('en', { style: 'currency', currency: template.price.currency }).format(template.price.amount)
    : null;

  return (
    <article className={styles.exhibit}>
      <div className={styles.preview}>
        {preview ? (
          // Preview assets may be local or hosted by a future product provider.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview.src} alt={preview.alt} />
        ) : provisional ? (
          <div className={styles.study} aria-hidden="true">
            <div className={styles.studyTop}><strong>atelier.</strong><span>WORK &nbsp; STUDIO &nbsp; CONTACT</span></div>
            <p>Spaces for<br /><em>new ideas.</em></p>
            <div className={styles.studyGrid}><i /><i /><i /></div>
          </div>
        ) : <p className={styles.unavailable}>Preview unavailable</p>}
        {provisional && <span className={styles.studyLabel}>ABSTRACT VISUAL STUDY</span>}
      </div>
      <div className={styles.info}>
        <p className={styles.meta}>{template.exhibit} <span>{template.platform}</span></p>
        <h2>{template.name ?? template.category}</h2>
        {template.name && <p className={styles.category}>{template.category}</p>}
        <p className={styles.description}>{template.description}</p>
        {provisional ? <p className={styles.status}>IN DEVELOPMENT</p> : (
          <>
            {price && <p className={styles.price}>{price}</p>}
            <div className={styles.actions}>
              {template.slug && publishedTemplateBySlug(template.slug) === template && <Link href={`/templates/${template.slug}`}>View template <span aria-hidden="true">→</span></Link>}
              {demo && <a href={demo}>Live preview <span aria-hidden="true">↗</span></a>}
              {checkout && <a href={checkout}>Purchase template <span aria-hidden="true">↗</span></a>}
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function TemplatesPage() {
  const published = templates.filter((template) => template.status === 'published');
  const featured = templates.find((template) => template.featured && template.status === 'in-development');
  const visible = [...published].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <>
      <main className={styles.page}>
        <header className={styles.intro}>
          <p className={styles.meta}>THE TEMPLATE INDEX</p>
          <div><h1>Templates.</h1><p>Distinctive websites. Designed for Framer.</p></div>
        </header>
        {visible.length === 0 && <p className={styles.notice}>The collection is in development. Published templates will appear here.</p>}
        <div className={styles.list}>
          {visible.map((template) => <Exhibit key={template.id} template={template} />)}
          {visible.length === 0 && featured && <Exhibit template={featured} provisional />}
        </div>
      </main>
      <Footer />
    </>
  );
}
