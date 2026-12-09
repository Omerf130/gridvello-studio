import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { guides, type Guide } from '@/data/guides';
import { templates } from '@/data/templates';
import styles from './page.module.scss';
import { pageMetadata } from '@/data/seo';

export const metadata: Metadata = pageMetadata({ title: 'Guides | Gridvello Studio', description: 'Everything you need to make it yours.', path: '/guides' });

export const revalidate = 3600;

function GuideRow({ guide, number }: { guide: Guide; number: number }) {
  const path = guide.status === 'published' && guide.articlePath && /^\/guides\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.articlePath)
    ? guide.articlePath
    : undefined;

  return (
    <li className={styles.row}>
      <span className={styles.number}>{String(number).padStart(2, '0')}</span>
      <div>
        <h3>{path ? <Link href={path}>{guide.title}</Link> : guide.title}</h3>
        <p>{guide.description}</p>
      </div>
      <span className={styles.status}>{path ? 'Published' : 'Planned'}</span>
    </li>
  );
}

export default function GuidesPage() {
  const general = guides.filter((guide) => guide.type === 'general').sort((a, b) => a.order - b.order);
  const publishedTemplateIds = new Set(templates.filter((template) => template.status === 'published').map((template) => template.id));
  const productGuides = guides.filter((guide) => guide.type === 'template-specific' && guide.templateId && publishedTemplateIds.has(guide.templateId)).sort((a, b) => a.order - b.order);

  return (
    <>
      <main className={styles.page}>
        <header className={styles.intro}>
          <p className={styles.label}>THE KNOWLEDGE INDEX</p>
          <h1>Guides<span>.</span></h1>
          <p className={styles.tagline}>Everything you need to make it yours.</p>
        </header>
        <section className={styles.section} aria-labelledby="general-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.label}>01 / THE ESSENTIALS</p>
            <h2 id="general-heading">General <em>guides.</em></h2>
            <p>Practical guidance for working with your Framer template.</p>
          </div>
          <div className={styles.index}>
            <div className={styles.indexLabel}><span>GUIDE INDEX</span><span>STATUS</span></div>
            <ol>{general.map((guide, index) => <GuideRow key={guide.id} guide={guide} number={index + 1} />)}</ol>
          </div>
        </section>
        <section className={styles.section} aria-labelledby="product-heading">
          <div className={styles.sectionIntro}>
            <p className={styles.label}>02 / PRODUCT DOCUMENTATION</p>
            <h2 id="product-heading">Template <em>guides.</em></h2>
            <p>Dedicated documentation for each Gridvello template.</p>
          </div>
          <div className={styles.index}>
            {productGuides.length ? (
              <ol>{productGuides.map((guide, index) => <GuideRow key={guide.id} guide={guide} number={index + 1} />)}</ol>
            ) : <p className={styles.empty}>Template documentation will become available alongside published templates.</p>}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
