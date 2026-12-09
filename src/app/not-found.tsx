import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import styles from './not-found.module.scss';

export const metadata: Metadata = {
  title: 'Page not found | Gridvello Studio',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <>
    <main className={styles.page}>
      <div className={styles.content}>
        <p className={styles.label}>STUDIO / ERROR</p>
        <p className={styles.code} aria-hidden="true">404</p>
        <div className={styles.copy}>
          <h1>Outside the grid.</h1>
          <div className={styles.actions}>
            <p>The page you&apos;re looking for doesn&apos;t exist.</p>
            <Link className={styles.primary} href="/">Back to homepage</Link>
            <Link href="/templates">Explore templates</Link>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </>;
}
