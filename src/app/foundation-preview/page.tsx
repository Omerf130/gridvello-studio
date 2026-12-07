import { notFound } from 'next/navigation';
import GridToggle from '@/components/motion/GridToggle';
import GridGuide from '@/content/guides/foundation-preview.mdx';
import styles from './page.module.scss';

const palette = [
  { name: 'Canvas', value: '#F2F1ED', className: styles.canvas },
  { name: 'Ink', value: '#171717', className: styles.ink },
  { name: 'Muted', value: '#777773', className: styles.muted },
  { name: 'Border', value: '#D5D4CF', className: styles.border },
  { name: 'White', value: '#FFFFFF', className: styles.white },
];

export default function Home() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className={styles.sheet}>
      <header className={styles.masthead}>
        <p className={styles.label}>CP1 / Foundation preview</p>
        <h1>Gridvello Studio</h1>
      </header>

      <section className={styles.section} aria-labelledby="type-heading">
        <h2 className={styles.label} id="type-heading">Typography</h2>
        <dl className={styles.specimens}>
          <div>
            <dt>Space Grotesk</dt>
            <dd className={styles.display}>Type in space.</dd>
          </div>
          <div>
            <dt>Instrument Serif</dt>
            <dd className={styles.editorial}>Form &amp; rhythm.</dd>
          </div>
          <div>
            <dt>IBM Plex Mono</dt>
            <dd className={styles.mono}>Aa Bb Cc / 0123456789</dd>
          </div>
        </dl>
        <dl className={styles.scale}>
          <div><dt>Display</dt><dd>Ag</dd></div>
          <div><dt>Title</dt><dd>Ag</dd></div>
          <div><dt>Body</dt><dd>Ag</dd></div>
          <div><dt>Caption</dt><dd>Ag</dd></div>
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="palette-heading">
        <h2 className={styles.label} id="palette-heading">Palette</h2>
        <dl className={styles.palette}>
          {palette.map(({ name, value, className }) => (
            <div key={name}>
              <dt><span className={className} aria-hidden="true" />{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="grid-heading">
        <h2 className={styles.label} id="grid-heading">Responsive grid</h2>
        <div className={styles.gridControls}>
          <GridGuide />
          <GridToggle>
            <div className={styles.grid} aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => (
                <span key={index}>{String(index + 1).padStart(2, '0')}</span>
              ))}
            </div>
          </GridToggle>
        </div>
      </section>
    </main>
  );
}
