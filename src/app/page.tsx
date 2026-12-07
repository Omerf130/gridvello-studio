import Link from 'next/link';
import styles from './page.module.scss';

export default function Home() {
  return (
    <main className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.topline}><span>Independent template studio</span><span>Digital exhibition / 001</span></div>
        <h1 className={styles.title}>GRIDVELLO</h1>
        <div className={styles.scene} aria-hidden="true">
          <div className={styles.vertical}>A STUDY IN DIGITAL SPACE &nbsp; / &nbsp; 01—03</div>
          <div className={styles.backdrop}><span>FORM / 001</span><i /></div>
          <div className={styles.sheet}>
            <div className={styles.sheetTop}><span>STUDIO / INDEX</span><span>© 01</span></div>
            <div className={styles.sheetTitle}>Shape<br /><em>the</em> space<span>.</span></div>
            <div className={styles.sheetBottom}><span>INDEPENDENT<br />CREATIVE PRACTICE</span><span>SELECTED WORK<br />2024 — 2026</span></div>
          </div>
          <div className={styles.orange}><span>OBJECT / 02</span><strong>Ideas<br /><em>take</em><br />shape.</strong><small>CREATIVE DIRECTION &nbsp; ↗</small></div>
          <div className={styles.fragment}><span>FIG. 03 / COMPOSITION</span><div><i /><i /><i /></div><strong>Built to<br /><em>be seen.</em></strong></div>
          <span className={styles.cross}>＋</span>
        </div>
        <div className={styles.intro}>
          <p>Premium website templates for the <em>creatively ambitious.</em></p>
          <Link href="/templates">Explore templates <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.bottom}><span>DESIGN / SPACE / POSSIBILITY</span><span>SCROLL TO EXPLORE &nbsp; ↓</span></div>
      </div>
    </main>
  );
}
