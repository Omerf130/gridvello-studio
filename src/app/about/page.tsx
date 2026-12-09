import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import styles from './page.module.scss';
import { pageMetadata } from '@/data/seo';

export const metadata: Metadata = pageMetadata({ title: 'About | Gridvello Studio', description: 'Independent design studio creating thoughtfully crafted Framer templates for ambitious brands and creative professionals.', path: '/about' });

const principles = [
  {
    number: '01',
    title: 'Intentional design',
    description: 'Every layout, detail, and interaction serves a purpose. We focus on clarity, character, and thoughtful visual composition.',
  },
  {
    number: '02',
    title: 'Built to adapt',
    description: 'Our templates provide a flexible foundation that can evolve with your brand, content, and ideas.',
  },
  {
    number: '03',
    title: 'Attention to detail',
    description: 'From typography and spacing to responsive layouts, we care about the details that make a website feel complete.',
  },
];

export default function AboutPage() {
  return <>
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.label}>ABOUT THE STUDIO</p>
        <div className={styles.heroGrid}>
          <h1>Designed with <em>intention.</em><span>Built to be yours.</span></h1>
          <p>Independent design studio creating thoughtfully crafted Framer templates for ambitious brands and creative professionals.</p>
        </div>
        <div className={styles.heroFoot}><span>GRIDVELLO STUDIO</span><span>DESIGN / DIGITAL / FRAMER</span></div>
      </header>

      <section className={styles.philosophy} aria-labelledby="philosophy-title">
        <p className={styles.label}>01 / OUR PHILOSOPHY</p>
        <div>
          <h2 id="philosophy-title">Good design.<br /><em>Without the complexity.</em></h2>
          <p>We believe building a beautiful website should feel empowering, not overwhelming. Gridvello creates design-led templates that balance visual character, flexibility, and ease of use — giving you a strong foundation to build something that feels genuinely yours.</p>
        </div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.principlesHead}>
          <p className={styles.label}>02 / OUR PRINCIPLES</p>
          <h2 id="principles-title">The details shape <em>the whole.</em></h2>
        </div>
        <ol>
          {principles.map((principle) => <li key={principle.number}>
            <span className={styles.number}>{principle.number}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </li>)}
        </ol>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <p className={styles.label}>MAKE IT YOURS</p>
        <div>
          <h2 id="closing-title">Your next website<br /><em>starts here.</em></h2>
          <Link href="/templates">Explore templates <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
