import Link from 'next/link';
import { templates, type Template } from '@/data/templates';
import styles from './Collection.module.scss';

function Exhibit({ template }: { template: Template }) {
  return (
    <article className={styles.exhibit}>
      <p className={styles.meta}>{template.exhibit} <span>{template.platform}</span></p>
      <h3>{template.name ?? template.category}</h3>
      <p>{template.description}</p>
      <Link href="/templates">Explore templates <span aria-hidden="true">→</span></Link>
    </article>
  );
}

export default function Collection() {
  const additional = templates.filter((template) => template.status === 'published' && !template.featured);
  return (
    <section className={styles.collection} aria-labelledby="collection-heading">
      <div className={styles.heading}>
        <p className={styles.meta}>THE COLLECTION <span>GRIDVELLO STUDIO</span></p>
        <h2 id="collection-heading">An evolving<br /><em>collection.</em></h2>
        <Link href="/templates" className={styles.link}>View the collection <span aria-hidden="true">→</span></Link>
      </div>
      {additional.length > 0 && (
        <div className={styles.exhibits}>
          {additional.map((template) => <Exhibit key={template.id} template={template} />)}
        </div>
      )}
    </section>
  );
}
