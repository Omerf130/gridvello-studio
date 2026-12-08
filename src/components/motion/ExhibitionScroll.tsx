'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import Image from 'next/image';
import styles from './ExhibitionScroll.module.scss';
import Link from 'next/link';
import ExternalArrow from '@/components/ui/ExternalArrow';
import { featuredTemplate, getTemplatePricing } from '@/data/templates';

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
  const primaryImage = featuredTemplate.previewAssets?.[0];
  const pricing = getTemplatePricing(featuredTemplate);
  const demo = featuredTemplate.demoUrl?.startsWith('https://') ? featuredTemplate.demoUrl : undefined;
  return (
    <motion.section className={styles.reveal} aria-label="Featured exhibit" aria-hidden={!visible} inert={!visible}
      style={reduced ? { opacity: 1, y: 0 } : { opacity, y }}>
      {primaryImage && <figure className={styles.revealVisual}>
        <Image src={primaryImage.src} alt={primaryImage.alt} width={primaryImage.width} height={primaryImage.height} sizes="(max-width: 640px) 44vw, 28vw" quality={90} />
      </figure>}
      <div className={styles.revealCopy}>
        <p className={styles.eyebrow}>{featuredTemplate.exhibit} <span>Framer Template</span></p>
        <h2>{featuredTemplate.name}</h2>
        <p className={styles.category}>{featuredTemplate.category}</p>
        <p className={styles.description}>{featuredTemplate.description}</p>
        {pricing.currentPrice && <div className={styles.revealPricing}>
          {pricing.offerLabel && <p className={styles.revealOffer}>{pricing.offerLabel}</p>}
          <p className={styles.revealPrice}>{pricing.currentPrice}</p>
          {pricing.futureRegularPrice && <p className={styles.revealRegular}><span>Future regular price:</span> <del>{pricing.futureRegularPrice}</del></p>}
        </div>}
        <div className={styles.revealActions}>
          <Link href={`/templates/${featuredTemplate.slug}`}>Explore OFRAIM <span aria-hidden="true">→</span></Link>
          {demo && <a href={demo} target="_blank" rel="noopener noreferrer" aria-label="Live preview (opens in a new tab)">Live preview <ExternalArrow /></a>}
        </div>
      </div>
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
