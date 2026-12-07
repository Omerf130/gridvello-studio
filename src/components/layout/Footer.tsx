import Link from 'next/link';
import styles from './Footer.module.scss';

const links = [
  { href: '/templates', label: 'Templates' },
  { href: '/guides', label: 'Guides' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} data-header-theme="dark">
      <div className={styles.content}>
        <p>Independent design studio</p>
        <nav aria-label="Footer navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <p>Designed with intention.</p>
      </div>
      <div className={styles.wordmark} aria-label="Gridvello">GRIDVELLO</div>
      <div className={styles.bottom}><span>GRIDVELLO STUDIO</span><span>© {new Date().getFullYear()}</span></div>
    </footer>
  );
}
