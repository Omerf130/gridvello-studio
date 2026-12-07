'use client';

import { createContext, useContext, useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import styles from './ExhibitionScroll.module.scss';

const ScrollContext = createContext<MotionValue<number> | null>(null);

export function useExhibitionProgress() {
  const progress = useContext(ScrollContext);
  if (!progress) throw new Error('Exhibition motion requires its scroll stage.');
  return progress;
}

export function ExhibitionScroll({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });
  const still = useMotionValue(0);
  return (
    <ScrollContext.Provider value={reduced ? still : scrollYProgress}>
      <div ref={container} className={styles.range}>
        <div className={styles.sticky}>{children}</div>
      </div>
    </ScrollContext.Provider>
  );
}

export function ExhibitionTitle({ className }: { className: string }) {
  const progress = useExhibitionProgress();
  const opacity = useTransform(progress, [0, 1], [1, .28]);
  const scale = useTransform(progress, [0, 1], [1, .88]);
  const y = useTransform(progress, [0, 1], [0, -24]);
  return <motion.h1 className={className} aria-label="GRIDVELLO" style={{ opacity, scale, y, transformOrigin: 'left top' }}><span>GRID</span><span>VELLO</span></motion.h1>;
}
