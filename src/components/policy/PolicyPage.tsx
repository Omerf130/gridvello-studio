import Link from 'next/link';
import styles from './PolicyPage.module.scss';
import type { Policy } from '@/data/policies';

function renderPolicyText(text: string) {
  const links = [
    { text: 'gridvellostudio@gmail.com', href: 'mailto:gridvellostudio@gmail.com' },
    { text: 'https://gumroad.com/privacy', href: 'https://gumroad.com/privacy', external: true },
    { text: 'Standard Template License', href: '/license' },
    { text: 'Refund Policy', href: '/refund-policy' },
    { text: 'Support Policy', href: '/support-policy' },
    { text: 'Privacy Policy', href: '/privacy-policy' },
  ];
  const pattern = new RegExp(`(${links.map(({ text }) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text.split(pattern).map((part, index) => {
    const link = links.find(({ text: label }) => label === part);
    if (!link) return part;
    return <a key={index} href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>{part}</a>;
  });
}

export default function PolicyPage({ policy, draft = false }: { policy: Policy; draft?: boolean }) {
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
          <ul>{[
            { href: '/license', label: 'Template License' },
            { href: '/refund-policy', label: 'Refund Policy' },
            { href: '/support-policy', label: 'Support Policy' },
            { href: '/privacy-policy', label: 'Privacy Policy' },
            { href: '/terms-of-service', label: 'Terms of Service' },
          ].filter((item) => item.href !== `/${policy.slug}`).map((item) => <li key={item.href}><Link href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link></li>)}</ul>
        </nav>
      </article>
    </div>
  </main>;
}
