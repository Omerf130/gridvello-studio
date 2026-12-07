import Link from 'next/link';
import styles from './Closing.module.scss';

export default function Closing() {
  return (
    <section className={styles.closing} data-header-theme="dark" aria-labelledby="closing-heading">
      <p>GRIDVELLO STUDIO / TEMPLATES</p>
      <div className={styles.composition}>
      <h2 id="closing-heading">Your next site.<br /><em>Your next statement.</em></h2>
      <Link href="/templates">Explore templates <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
