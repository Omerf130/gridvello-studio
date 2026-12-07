'use client';

import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './GridToggle.module.scss';

export default function GridToggle({ children }: { children: ReactNode }) {
  const [emphasized, setEmphasized] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <button
        className={styles.toggle}
        type="button"
        aria-pressed={emphasized}
        onClick={() => setEmphasized((current) => !current)}
      >
        Emphasize columns
      </button>
      <motion.div
        className={styles.overlay}
        initial={false}
        animate={{ opacity: emphasized ? 1 : 0.68 }}
        transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
