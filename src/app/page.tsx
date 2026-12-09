import Link from 'next/link';
import ExhibitionScene from '@/components/motion/ExhibitionScene';
import Collection from '@/components/sections/Collection';
import Studio from '@/components/sections/Studio';
import Resources from '@/components/sections/Resources';
import Closing from '@/components/sections/Closing';
import Footer from '@/components/layout/Footer';
import { ExhibitionScroll, ExhibitionTitle, ExhibitionReveal, HeroIntro } from '@/components/motion/ExhibitionScroll';
import FeaturedTemplateSection from '@/components/sections/FeaturedTemplateSection';
import styles from './page.module.scss';

export const revalidate = 3600;

export default function Home() {
  return (
    <>
    <main className={styles.hero}>
      <ExhibitionScroll>
      <div className={styles.stage}>
        <div className={styles.topline}><span>Independent template studio</span><span>Digital exhibition / 001</span></div>
        <ExhibitionTitle className={styles.title} />
        <div className={styles.scene} aria-hidden="true">
          <ExhibitionScene>
          <div className={styles.vertical}>A STUDY IN DIGITAL SPACE &nbsp; / &nbsp; 01—03</div>
          <div className={styles.backdrop}><span>FORM / 001</span><i /></div>
          <div className={styles.sheet}>
            <div className={styles.sheetTop}><strong>atelier.</strong><span>WORK &nbsp; STUDIO &nbsp; CONTACT</span></div>
            <div className={styles.sheetIntro}><span>SELECTED WORK / 01—04</span><strong>Spaces for<br /><em>new ideas.</em></strong></div>
            <div className={styles.projectGrid}>
              <div><i /><span>01 / FORM STUDY</span></div>
              <div><i /><span>02 / OBJECT</span></div>
              <div><i /><span>03 / SPACE</span></div>
            </div>
          </div>
          <div className={styles.orange}><span>VISUAL STUDY / 02</span><i /><i /></div>
          <div className={styles.fragment}>
            <div className={styles.mobileTop}><strong>atelier.</strong><span>—</span></div>
            <div className={styles.mobileVisual}><i /><i /></div>
            <div className={styles.mobileTitle}>A different<br /><em>perspective.</em></div>
            <div className={styles.mobileRule}><span>SELECTED WORK</span><span>01 / 03</span></div>
            <div className={styles.mobileBlocks}><i /><i /></div>
          </div>
          <span className={styles.cross}>＋</span>
          </ExhibitionScene>
        </div>
        <div className={styles.intro}><HeroIntro>
          <p>Premium website templates for the <em>creatively ambitious.</em></p>
          <Link href="/templates">Explore templates <span aria-hidden="true">→</span></Link>
        </HeroIntro></div>
        <ExhibitionReveal />
        <div className={styles.bottom}><span>DESIGN / SPACE / POSSIBILITY</span><span>SCROLL TO EXPLORE &nbsp; ↓</span></div>
      </div>
      </ExhibitionScroll>
      <FeaturedTemplateSection />
      <Collection />
      <Studio />
      <Resources />
      <Closing />
    </main>
    <Footer />
    </>
  );
}
