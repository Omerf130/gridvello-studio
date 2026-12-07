import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import { publishedTemplateBySlug, templates } from '@/data/templates';
import styles from './page.module.scss';

type Props = { params: Promise<{ slug: string }> };

function externalUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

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

  const preview = template.previewAssets?.[0];
  const demo = externalUrl(template.demoUrl);
  const checkout = externalUrl(template.gumroadUrl);
  const price = template.price
    ? new Intl.NumberFormat('en', { style: 'currency', currency: template.price.currency }).format(template.price.amount)
    : null;

  return (
    <>
      <main className={styles.page}>
        <Link className={styles.back} href="/templates">← All templates</Link>
        <div className={styles.heading}>
          <p>{template.exhibit} <span>{template.platform}</span></p>
          <h1>{template.name ?? template.category}</h1>
          <p>{template.category}</p>
        </div>
        <div className={styles.layout}>
          <div className={styles.preview}>
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview.src} alt={preview.alt} />
            ) : <p>Preview unavailable</p>}
          </div>
          <div className={styles.info}>
            <p className={styles.label}>ABOUT THIS TEMPLATE</p>
            <p className={styles.description}>{template.extendedDescription ?? template.description}</p>
            {price && <p className={styles.price}>{price}</p>}
            <div className={styles.actions}>
              {demo && <a href={demo}>Live preview <span aria-hidden="true">↗</span></a>}
              {checkout && <a href={checkout}>Purchase template <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
