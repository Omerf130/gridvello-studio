import Link from 'next/link';
import { guideTopics } from '@/data/resources';
import styles from './Resources.module.scss';

export default function Resources() {
  return (
    <section className={styles.resources} data-header-theme="light" aria-labelledby="resources-heading">
      <div className={styles.labels}><span>03 / RESOURCES</span><span>THE KNOWLEDGE INDEX</span></div>
      <div className={styles.intro}>
        <h2 id="resources-heading">Make it yours<span>.</span></h2>
        <p>From your first edit to your final launch.</p>
      </div>
      <div className={styles.indexHeading}>
        <p>GUIDE TOPICS <span>/ PLANNED</span></p>
        <Link href="/guides">Explore guides <span aria-hidden="true">→</span></Link>
      </div>
      <ol className={styles.topics}>
        {guideTopics.map((topic, index) => (
          <li key={topic.title}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>
            <span className={styles.status}>{topic.status}</span>
          </li>
        ))}
      </ol>
      <div className={styles.support}>
        <p>Need a little <em>help?</em></p>
        <Link href="/support">Get support <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
