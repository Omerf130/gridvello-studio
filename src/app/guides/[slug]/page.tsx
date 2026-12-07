import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import { guideArticles, guides, publishedGuideBySlug, type GuideBlock } from '@/data/guides';
import styles from './page.module.scss';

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
  if (!result) return {};
  return { title: `${result.guide.title} | Gridvello Guides`, description: result.guide.description };
}

function ContentBlock({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case 'heading': return block.level === 3 ? <h3 id={block.id}>{block.text}</h3> : <h2 id={block.id}>{block.text}</h2>;
    case 'paragraph': return <p>{block.text}</p>;
    case 'ordered-list': return <ol>{block.items.map((item, index) => <li key={`${index}-${typeof item === 'string' ? item : item.text}`}>{typeof item === 'string' ? item : <a href={item.href}>{item.text}</a>}</li>)}</ol>;
    case 'unordered-list': return <ul>{block.items.map((item, index) => <li key={`${index}-${typeof item === 'string' ? item : item.text}`}>{typeof item === 'string' ? item : <a href={item.href}>{item.text}</a>}</li>)}</ul>;
    case 'link': return <p><Link href={block.href}>{block.text}</Link></p>;
    case 'note': return <aside className={styles.note}><span>NOTE</span><p>{block.text}</p></aside>;
    case 'tip': return <aside className={styles.note}><span>TIP</span><p>{block.text}</p></aside>;
    case 'image': return <figure><img src={block.src} alt={block.alt} />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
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
        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.label}>ON THIS PAGE</p>
          <ol>{headings.map((heading, index) => <li key={heading.id}><a href={`#${heading.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{heading.text}</a></li>)}</ol>
        </nav>
        <article className={styles.content}>
          {article.blocks.map((block, index) => <ContentBlock key={`${block.type}-${index}`} block={block} />)}
          {related.length > 0 && <section className={styles.related} aria-labelledby="related-guides"><p className={styles.label}>CONTINUE READING</p><h2 id="related-guides">Related guides</h2><ul>{related.map((entry) => <li key={entry.id}><Link href={`/guides/${entry.slug}`}>{entry.title} <span>→</span></Link></li>)}</ul></section>}
        </article>
      </div>
    </main>
    <Footer />
  </>;
}
