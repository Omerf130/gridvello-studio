'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.scss';

type Section = { id: string; text: string };

export default function GuideToc({ sections }: { sections: Section[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id)).filter((heading): heading is HTMLElement => Boolean(heading));
    if (!headings.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const next = [...visible].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0] as HTMLElement | undefined;
      if (next) setActiveId((current) => current === next.id ? current : next.id);
    }, { rootMargin: '-96px 0px -68% 0px', threshold: 0 });
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [sections]);

  return <nav className={styles.toc} aria-label="On this page">
    <p className={styles.label}>ON THIS PAGE</p>
    <ol>{sections.map((section, index) => <li key={section.id} className={activeId === section.id ? styles.activeToc : undefined}>
      <a href={`#${section.id}`} aria-current={activeId === section.id ? 'location' : undefined}>
        <span>{String(index + 1).padStart(2, '0')}</span>{section.text}
      </a>
    </li>)}</ol>
  </nav>;
}
