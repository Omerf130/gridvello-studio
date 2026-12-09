import Link from 'next/link';
import styles from './PolicyPage.module.scss';
import { visiblePolicyLinks, type Policy } from '@/data/policies';

function renderPolicyText(text: string) {
  const availablePolicyLinks = visiblePolicyLinks();
  const licenseHref = availablePolicyLinks.find(({ href }) => href === '/license')?.href;
  const links = [
    { text: 'gridvellostudio@gmail.com', href: 'mailto:gridvellostudio@gmail.com' },
    { text: 'https://gumroad.com/privacy', href: 'https://gumroad.com/privacy', external: true },
    { text: 'Gumroad Privacy Policy', href: 'https://gumroad.com/privacy', external: true },
    { text: 'Gumroad Analytics Dashboard', href: 'https://gumroad.com/help/article/74-the-analytics-dashboard', external: true },
    { text: 'Analytics Dashboard documentation', href: 'https://gumroad.com/help/article/74-the-analytics-dashboard', external: true },
    { text: 'Customer Dashboard documentation', href: 'https://gumroad.com/help/article/268-customer-dashboard', external: true },
    { text: 'https://gumroad.com/help/article/51-what-is-gumroads-refund-policy', href: 'https://gumroad.com/help/article/51-what-is-gumroads-refund-policy', external: true },
    { text: 'Google Search Console', href: 'https://search.google.com/search-console/', external: true },
    { text: 'Vercel Privacy Notice', href: 'https://vercel.com/legal/privacy-notice', external: true },
    { text: 'Vercel Data Processing Addendum', href: 'https://vercel.com/legal/dpa', external: true },
    { text: 'Google Privacy Policy', href: 'https://policies.google.com/privacy', external: true },
    { text: 'Framer Data Processing Addendum', href: 'https://www.framer.com/legal/data-processing-addendum', external: true },
    ...availablePolicyLinks.map(({ label, href }) => ({ text: label, href })),
    ...(licenseHref ? [{ text: 'Standard Template License', href: licenseHref }] : []),
  ];
  const pattern = new RegExp(`(${links.map(({ text }) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text.split(pattern).map((part, index) => {
    const link = links.find(({ text: label }) => label === part);
    if (!link) return part;
    return <a key={index} href={link.href} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{part}</a>;
  });
}

export default function PolicyPage({ policy, draft = false }: { policy: Policy; draft?: boolean }) {
  const relatedLinks = visiblePolicyLinks().filter((item) => item.href !== `/${policy.slug}`);
  return <main className={styles.page}>
    <header className={styles.header}>
      <p className={styles.eyebrow}>GRIDVELLO STUDIO / POLICY</p>
      <h1>{policy.title}</h1>
      {draft && <p className={styles.draft}>DRAFT / INTERNAL REVIEW</p>}
    </header>
    <div className={styles.layout}>
      <nav className={styles.toc} aria-label="On this page">
        <details className={styles.mobileToc}>
          <summary>On this page</summary>
          <ol>{policy.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>)}</ol>
        </details>
        <div className={styles.desktopToc}>
          <p className={styles.eyebrow}>ON THIS PAGE</p>
          <ol>{policy.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>)}</ol>
        </div>
      </nav>
      <article className={styles.article}>
        {policy.sections.map((section) => <section id={section.id} key={section.id}>
          <h2>{section.heading}</h2>
          {section.blocks.map((block, index) => block.type === 'paragraph'
            ? <p key={index}>{renderPolicyText(block.text)}</p>
            : <ul key={index}>{block.items.map((item) => <li key={item}>{renderPolicyText(item)}</li>)}</ul>)}
        </section>)}
        {policy.closing && <p className={styles.closing}>{policy.closing}</p>}
        <nav className={styles.related} aria-label="Related policies">
          <p className={styles.eyebrow}>RELATED POLICIES</p>
          <ul>{relatedLinks.map((item) => <li key={item.href}><Link href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link></li>)}</ul>
        </nav>
      </article>
    </div>
  </main>;
}
