'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './CollectionMotion.module.scss';

export default function CollectionMotion({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
      if (entry.isIntersecting) element.dataset.entered = 'true';
    }, { threshold: 0 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={container} className={styles.container}>{children}</div>;
}
