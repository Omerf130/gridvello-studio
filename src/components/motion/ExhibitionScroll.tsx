'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import styles from './ExhibitionScroll.module.scss';
import Link from 'next/link';
import { featuredTemplate } from '@/data/templates';

const ScrollContext = createContext<MotionValue<number> | null>(null);
const RevealContext = createContext<MotionValue<number> | null>(null);

function useStaticMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function useExhibitionProgress() {
  const progress = useContext(ScrollContext);
  if (!progress) throw new Error('Exhibition motion requires its scroll stage.');
  return progress;
}

export function ExhibitionScroll({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const reduced = useStaticMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });
  const still = useMotionValue(0);
  const assembly = useTransform(scrollYProgress, [0, .7], [0, 1]);
  return (
    <RevealContext.Provider value={scrollYProgress}>
    <ScrollContext.Provider value={reduced ? still : assembly}>
      <div ref={container} className={styles.range}>
        <div className={styles.sticky}>{children}</div>
      </div>
    </ScrollContext.Provider>
    </RevealContext.Provider>
  );
}

export function ExhibitionTitle({ className }: { className: string }) {
  const progress = useExhibitionProgress();
  const opacity = useTransform(progress, [0, 1], [1, 0]);
  const scale = useTransform(progress, [0, 1], [1, .88]);
  const y = useTransform(progress, [0, 1], [0, -24]);
  return <motion.h1 className={className} aria-label="GRIDVELLO" style={{ opacity, scale, y, transformOrigin: 'left top' }}><span>GRID</span><span>VELLO</span></motion.h1>;
}

export function FeaturedReveal() {
  const progress = useContext(RevealContext);
  const reduced = useStaticMotion();
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  if (!progress) throw new Error('Featured reveal requires its scroll stage.');
  const opacity = useTransform(progress, [.7, .9], [0, 1]);
  const y = useTransform(progress, [.7, .9], [12, 0]);
  useMotionValueEvent(progress, 'change', (value) => {
    const next = value >= .78;
    if (next !== activeRef.current) { activeRef.current = next; setActive(next); }
  });
  const visible = reduced || active;
  if (!featuredTemplate) return null;
  return (
    <motion.section className={styles.reveal} aria-label="Featured exhibit" aria-hidden={!visible} inert={!visible}
      style={reduced ? { opacity: 1, y: 0 } : { opacity, y }}>
      <p className={styles.eyebrow}>{featuredTemplate.exhibit} <span>{featuredTemplate.platform}</span></p>
      <h2>{featuredTemplate.category}</h2>
      <p className={styles.description}>{featuredTemplate.description}</p>
      <Link href="/templates">Explore template <span aria-hidden="true">→</span></Link>
    </motion.section>
  );
}

export function HeroIntro({ children }: { children: ReactNode }) {
  const progress = useContext(RevealContext);
  const reduced = useStaticMotion();
  const [hidden, setHidden] = useState(false);
  const hiddenRef = useRef(false);
  if (!progress) throw new Error('Hero intro requires its scroll stage.');
  const opacity = useTransform(progress, [.62, .75], [1, 0]);
  useMotionValueEvent(progress, 'change', (value) => {
    const next = value >= .75;
    if (next !== hiddenRef.current) { hiddenRef.current = next; setHidden(next); }
  });
  return <motion.div style={reduced ? undefined : { opacity }} inert={!reduced && hidden} aria-hidden={!reduced && hidden}>{children}</motion.div>;
}
