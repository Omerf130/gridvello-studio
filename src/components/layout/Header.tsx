'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './Header.module.scss';

const links = [
  { href: '/templates', label: 'Templates' },
  { href: '/guides', label: 'Guides' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export default function Header({ appearance = 'light' }: { appearance?: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState(appearance);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = header.current?.getBoundingClientRect();
      if (!bounds) return;
      const line = bounds.top + bounds.height / 2;
      const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
      let next = appearance;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          next = section.dataset.headerTheme === 'dark' ? 'dark' : 'light';
        }
      });
      setTheme((current) => current === next ? current : next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pageshow', schedule);
      cancelAnimationFrame(frame);
    };
  }, [appearance, pathname]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      if (element.open) element.close();
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function closeMenu() {
    if (reduced) {
      setOpen(false);
      trigger.current?.focus();
    } else {
      setClosing(true);
    }
  }

  return (
    <header ref={header} className={styles.header} data-appearance={theme}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Gridvello Studio home">
          <span>gridvello.</span><small>STUDIO</small>
        </Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.slice(0, 3).map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>{link.label}</Link>
          ))}
        </nav>
        <Link className={styles.support} href="/support" aria-current={pathname === '/support' ? 'page' : undefined}>Support</Link>
        <button ref={trigger} className={styles.menuButton} type="button" aria-haspopup="dialog" aria-controls="mobile-menu" onClick={() => { setClosing(false); setOpen(true); }}>Menu <span aria-hidden="true">＋</span></button>
      </div>
      <dialog
        ref={dialog}
        id="mobile-menu"
        className={styles.dialog}
        aria-label="Mobile navigation"
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
      >
        <motion.div className={styles.menuInner} initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: open && !closing ? 1 : 0, y: open && !closing ? 0 : 16 }} onAnimationComplete={() => { if (closing) { setOpen(false); setClosing(false); trigger.current?.focus(); } }} transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <div className={styles.menuTop}>
            <span className={styles.menuBrand}>gridvello.<small>STUDIO</small></span>
            <button type="button" className={styles.close} onClick={closeMenu} autoFocus>Close <span aria-hidden="true">×</span></button>
          </div>
          <nav aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link key={link.href} href={link.href} onClick={closeMenu} aria-current={pathname === link.href ? 'page' : undefined}>
                <span className={styles.number}>0{index + 1}</span><span>{link.label}</span>
              </Link>
            ))}
          </nav>
        </motion.div>
      </dialog>
    </header>
  );
}
