'use client';

import { Children, useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import styles from './ExhibitionScene.module.scss';
import { useExhibitionProgress } from './ExhibitionScroll';

function Layer({ children, index, x, y, reduced }: {
  children: ReactNode;
  index: number;
  x: ReturnType<typeof useMotionValue<number>>;
  y: ReturnType<typeof useMotionValue<number>>;
  reduced: boolean;
}) {
  const progress = useExhibitionProgress();
  const depth = [0, 5, 9, 14, 18, 0][index] ?? 0;
  const scrollX = useTransform(progress, [0, 1], [0, [0, 25, -15, -55, 55, 0][index] ?? 0]);
  const scrollY = useTransform(progress, [0, 1], [0, [0, 25, 5, 10, -25, 0][index] ?? 0]);
  const scrollScale = useTransform(progress, [0, 1], [1, index === 2 ? .96 : 1]);
  const moveX = useTransform(x, [-1, 1], [-depth, depth]);
  const moveY = useTransform(y, [-1, 1], [-depth * .6, depth * .6]);
  const rotateX = useTransform(y, [-1, 1], [depth * .12, -depth * .12]);
  const rotateY = useTransform(x, [-1, 1], [-depth * .12, depth * .12]);

  return (
    <motion.div className={styles.layer} style={{ x: scrollX, y: scrollY, scale: scrollScale, zIndex: index === 1 ? 0 : 2 }}>
    <motion.div className={styles.layer} style={{ x: moveX, y: moveY, rotateX, rotateY }}>
      <motion.div
        className={styles.layer}
        initial={false}
        animate={reduced || depth === 0 ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 7 + index * 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
    </motion.div>
  );
}

export default function ExhibitionScene({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() ?? false;
  const [pointerEnabled, setPointerEnabled] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 20 });
  const y = useSpring(rawY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setPointerEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!pointerEnabled || reduced) {
      rawX.set(0);
      rawY.set(0);
      return;
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      rawX.set((event.clientX / window.innerWidth - .5) * 2);
      rawY.set((event.clientY / window.innerHeight - .5) * 2);
    };
    const reset = () => { rawX.set(0); rawY.set(0); };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      reset();
    };
  }, [pointerEnabled, reduced, rawX, rawY]);

  return (
    <>
      {Children.toArray(children).map((child, index) => (
        <Layer key={index} index={index} x={x} y={y} reduced={reduced} >{child}</Layer>
      ))}
    </>
  );
}
