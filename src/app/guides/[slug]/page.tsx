import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import { guideArticles, guides, publishedGuideBySlug, type GuideBlock } from '@/data/guides';
import GuideToc from './GuideToc';
import styles from './page.module.scss';
import { pageMetadata } from '@/data/seo';

type Props = { params: Promise<{ slug: string }> };

function articleFor(slug: string) {
  const guide = publishedGuideBySlug(slug);
  if (!guide) return undefined;
  const article = guideArticles.find((entry) => entry.guideId === guide.id);
  return article ? { guide, article } : undefined;
}

export function generateStaticParams() {
  return guides.flatMap((guide) => articleFor(guide.slug) ? [{ slug: guide.slug }] : []);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = articleFor((await params).slug);
  if (!result) return { robots: { index: false, follow: false } };
  const title = `${result.guide.title} | Gridvello Guides`;
  return pageMetadata({ title, description: result.guide.description, path: `/guides/${result.guide.slug}` });
}

function ContentBlock({ block, sectionNumber }: { block: GuideBlock; sectionNumber?: number }) {
  switch (block.type) {
    case 'heading': return block.level === 3 ? <h3 id={block.id}>{block.text}</h3> : <h2 id={block.id}><span className={styles.sectionNumber}>{String(sectionNumber).padStart(2, '0')} — </span>{block.text}</h2>;
    case 'paragraph': {
      let cursor = 0;
      const linked: ReactNode[] = [];
      for (const link of block.links ?? []) {
        const position = block.text.indexOf(link.text, cursor);
        if (position < 0) continue;
        linked.push(block.text.slice(cursor, position), <a key={`${position}-${link.href}`} href={link.href}>{link.text}</a>);
        cursor = position + link.text.length;
      }
      linked.push(block.text.slice(cursor));
      return <p>{linked}</p>;
    }
    case 'ordered-list': return <ol>{block.items.map((item, index) => <li key={`${index}-${typeof item === 'string' ? item : item.text}`}>{typeof item === 'string' ? item : <a href={item.href}>{item.text}</a>}</li>)}</ol>;
    case 'unordered-list': return <ul>{block.items.map((item, index) => <li key={`${index}-${typeof item === 'string' ? item : item.text}`}>{typeof item === 'string' ? item : <a href={item.href}>{item.text}</a>}</li>)}</ul>;
    case 'link': return <p><a href={block.href}>{block.text}</a></p>;
    case 'note': return <aside className={styles.note}><span>NOTE</span><p>{block.text}</p></aside>;
    case 'tip': return <aside className={styles.note}><span>TIP</span><p>{block.text}</p></aside>;
    case 'image': return <figure><Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 48rem) calc(100vw - 2rem), 46rem" loading="lazy" quality={95} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
  }
}

export default async function GuideArticlePage({ params }: Props) {
  const result = articleFor((await params).slug);
  if (!result) notFound();
  const { guide, article } = result;
  const headings = article.blocks.filter((block): block is Extract<GuideBlock, { type: 'heading' }> => block.type === 'heading' && block.level !== 3);
  const related = (article.relatedGuideIds ?? []).flatMap((id) => {
    const entry = guides.find((item) => item.id === id && item.status === 'published' && articleFor(item.slug));
    return entry ? [entry] : [];
  });
  const orderedGuides = guides.filter((entry) => entry.type === 'general').sort((a, b) => a.order - b.order);
  const currentPosition = orderedGuides.findIndex((entry) => entry.id === guide.id);
  const nextGuide = orderedGuides[currentPosition + 1];
  const nextIsPublished = nextGuide ? publishedGuideBySlug(nextGuide.slug) : undefined;
  let sectionNumber = 0;
  const renderedBlocks = article.blocks.map((block, index) => {
    const currentSectionNumber = block.type === 'heading' && block.level !== 3 ? ++sectionNumber : undefined;
    return <ContentBlock key={`${block.type}-${index}`} block={block} sectionNumber={currentSectionNumber} />;
  });

  return <>
    <main className={styles.page}>
      <Link href="/guides" className={styles.back}>← <span>Back to Guides</span></Link>
      <header className={styles.header}>
        <p className={styles.label}>{guide.type === 'general' ? 'GENERAL GUIDE' : 'TEMPLATE DOCUMENTATION'} <span>/ {String(guide.order).padStart(2, '0')}</span></p>
        <h1>{guide.title}</h1>
        <p className={styles.intro}>{article.introduction}</p>
        {guide.readingTimeMinutes && <p className={styles.reading}>{guide.readingTimeMinutes} MIN READ</p>}
      </header>
      <div className={styles.body}>
        <GuideToc sections={headings.map(({ id, text }) => ({ id, text }))} />
        <article className={styles.content}>
          {renderedBlocks}
          {related.length > 0 && <section className={styles.related} aria-labelledby="related-guides"><p className={styles.label}>CONTINUE READING</p><h2 id="related-guides">Related guides</h2><ul>{related.map((entry) => <li key={entry.id}><Link href={`/guides/${entry.slug}`}>{entry.title} <span>→</span></Link></li>)}</ul></section>}
          <nav className={styles.nextGuide} aria-label="Guide navigation">
            <p className={styles.label}>{nextIsPublished ? 'NEXT GUIDE' : 'GUIDE LIBRARY'}</p>
            <Link href={nextIsPublished ? `/guides/${nextIsPublished.slug}` : '/guides'}>
              <span>{nextIsPublished ? nextIsPublished.title : 'Explore all guides'}</span><span aria-hidden="true">→</span>
            </Link>
          </nav>
        </article>
      </div>
    </main>
    <Footer />
  </>;
}
