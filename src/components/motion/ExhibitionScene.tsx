'use client';

import { Children, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import styles from './ExhibitionScene.module.scss';
import { useExhibitionProgress } from './ExhibitionScroll';

function Layer({ children, index, x, y, reduced, mobile }: {
  children: ReactNode;
  index: number;
  x: ReturnType<typeof useMotionValue<number>>;
  y: ReturnType<typeof useMotionValue<number>>;
  reduced: boolean;
  mobile: boolean;
}) {
  const progress = useExhibitionProgress();
  const depth = [0, 5, 9, 14, 18, 0][index] ?? 0;
  const scrollX = useTransform(progress, [0, 1], ['0vw', ['0vw', '0vw', '-14vw', '0vw', '48vw', '0vw'][index] ?? '0vw']);
  const scrollY = useTransform(progress, [0, 1], ['0vh', ['0vh', '0vh', '5vh', '0vh', '3vh', '0vh'][index] ?? '0vh']);
  const scrollScale = useTransform(progress, [0, 1], [1, index === 2 ? (mobile ? .9 : 1.12) : index === 4 ? .9 : 1]);
  const tilt = useTransform(progress, [0, 1], [1, 0]);
  const shadow = useTransform(progress, [0, 1], [.19, .07]);
  const opacity = useTransform(progress, [0, .8, 1], [1, index === 1 || index === 3 || index === 5 ? .35 : 1, index === 1 || index === 3 || index === 5 ? 0 : 1]);
  const moveX = useTransform(() => x.get() * depth * (1 - progress.get()));
  const moveY = useTransform(() => y.get() * depth * .6 * (1 - progress.get()));
  const rotateX = useTransform(() => -y.get() * depth * .12 * (1 - progress.get()));
  const rotateY = useTransform(() => x.get() * depth * .12 * (1 - progress.get()));
  const floating = useMotionValue(0);
  const floatY = useTransform(() => floating.get() * (1 - progress.get()));

  useEffect(() => {
    if (reduced || depth === 0) return;
    const controls = animate(floating, [0, -4, 0], { duration: 7 + index * 1.4, repeat: Infinity, ease: 'easeInOut' });
    return () => controls.stop();
  }, [floating, reduced, depth, index]);

  return (
    <motion.div className={styles.layer} style={{ x: scrollX, y: scrollY, scale: scrollScale, opacity, zIndex: index === 1 ? 0 : 2, "--assembly-tilt": tilt, "--assembly-shadow": shadow } as unknown as CSSProperties}>
    <motion.div className={styles.layer} style={{ x: moveX, y: moveY, rotateX, rotateY }}>
      <motion.div
        className={styles.layer}
        style={{ y: floatY }}
        animate={reduced || depth === 0 ? undefined : { opacity: 1 }}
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
  const [mobile, setMobile] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 20 });
  const y = useSpring(rawY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const mobileMedia = window.matchMedia('(max-width: 39.999rem)');
    const updateMobile = () => setMobile(mobileMedia.matches);
    updateMobile();
    mobileMedia.addEventListener('change', updateMobile);
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setPointerEnabled(media.matches);
    update();
    media.addEventListener('change', update);
    return () => { media.removeEventListener('change', update); mobileMedia.removeEventListener('change', updateMobile); };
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
        <Layer key={index} index={index} x={x} y={y} reduced={reduced} mobile={mobile} >{child}</Layer>
      ))}
    </>
  );
}
