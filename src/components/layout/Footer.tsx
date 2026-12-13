import Link from 'next/link';
import styles from './Footer.module.scss';
import { visiblePolicyLinks } from '@/data/policies';
import { supportEmail } from '@/data/support';
import { CookiePreferencesControl } from '@/components/analytics/AnalyticsConsent';

const exploreLinks = [
  { href: '/templates', label: 'Templates' },
  { href: '/guides', label: 'Guides' },
];

const studioLinks = [
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export default function Footer() {
  const legalLinks = visiblePolicyLinks();
  return (
    <footer className={styles.footer} data-header-theme="dark">
      <div className={styles.navigation}>
        <div className={styles.identity}>
          <p>Independent design studio</p>
          <p>Designed with intention.</p>
        </div>
        <nav className={styles.group} aria-label="Explore">
          <span>Explore</span>
          {exploreLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <nav className={styles.group} aria-label="Studio">
          <span>Studio</span>
          {studioLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          <CookiePreferencesControl className={styles.preferenceControl} />
        </nav>
        {legalLinks.length > 0 && <nav className={`${styles.group} ${styles.legal}`} aria-label="Legal information">
          <span>Legal</span>
          {legalLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>}
      </div>
      <div className={styles.wordmarkArea} aria-hidden="true">
        <div className={styles.wordmark}>GRIDVELLO</div>
      </div>
      <div className={styles.bottom}><span>GRIDVELLO STUDIO</span><span>© {new Date().getFullYear()}</span></div>
    </footer>
  );
}
