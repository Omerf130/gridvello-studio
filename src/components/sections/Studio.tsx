import styles from './Studio.module.scss';

const principles = [
  {
    title: 'Distinctive Design',
    description: 'An expressive visual point of view gives each template its own character.',
  },
  {
    title: 'Thoughtful Details',
    description: 'Typography, spacing, and composition are considered together at every scale.',
  },
  {
    title: 'Built for Framer',
    description: 'Designed for Framer, with the creative possibilities of the platform in mind.',
  },
];

export default function Studio() {
  return (
    <section className={styles.studio} data-header-theme="dark" aria-labelledby="studio-heading">
      <div className={styles.label}>02 / THE STUDIO</div>
      <div className={styles.introduction}>
        <h2 id="studio-heading">Not just templates.<br /><em>Digital foundations.</em></h2>
        <p>We create distinctive Framer templates for people who want their websites to feel anything but ordinary.</p>
      </div>
      <div className={styles.lower}>
        <figure className={styles.study} aria-label="Geometric construction study">
          <div className={styles.drawing} aria-hidden="true">
            <span className={styles.square} /><span className={styles.circle} />
            <span className={styles.diagonal} /><span className={styles.axis} />
            <span className={styles.accent} /><span className={styles.element} />
          </div>
          <figcaption>FORM / STRUCTURE / DETAIL</figcaption>
        </figure>
        <ol className={styles.principles}>
          {principles.map((principle, index) => (
            <li key={principle.title}>
              <span className={styles.number}>0{index + 1}</span>
              <div><h3>{principle.title}</h3><p>{principle.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
