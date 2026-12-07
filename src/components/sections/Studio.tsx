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
    <section className={styles.studio} aria-labelledby="studio-heading">
      <div className={styles.label}>02 / THE STUDIO</div>
      <div className={styles.introduction}>
        <h2 id="studio-heading">Not just templates.<br /><em>Digital foundations.</em></h2>
        <p>We create distinctive Framer templates for people who want their websites to feel anything but ordinary.</p>
      </div>
      <div className={styles.lower}>
        <div className={styles.brand} aria-hidden="true">
          <span>GRIDVELLO STUDIO</span>
          <strong>G<span>.</span></strong>
          <span>DESIGN IS IN THE DETAILS</span>
        </div>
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
