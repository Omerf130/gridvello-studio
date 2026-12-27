import Link from 'next/link';
import Image from 'next/image';
import CollectionMotion from '@/components/motion/CollectionMotion';
import { getTemplatePricing, templates, type Template } from '@/data/templates';
import styles from './Collection.module.scss';

function Exhibit({ template }: { template: Template }) {
  const preview = template.previewAssets?.[0];
  const pricing = getTemplatePricing(template);
  if (!template.slug) return null;
  return (
    <article className={styles.exhibit}>
      <Link className={styles.cardLink} href={`/templates/${template.slug}`} aria-label={`View ${template.name ?? template.category} template`}>
        <div className={styles.preview}>{preview && <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(max-width: 40rem) calc(100vw - 2rem), (max-width: 64rem) 45vw, 42vw" quality={90} />}</div>
        <p className={styles.meta}>{template.exhibit} <span>{template.platform}</span></p>
        <h3>{template.name ?? template.category}</h3>
        <p className={styles.category}>{template.byline ?? template.category}</p>
        <p className={styles.price}>{pricing.currentPrice && <>{pricing.priceLabel && <span>{pricing.priceLabel} · </span>}{pricing.currentPrice}</>}</p>
        <span className={styles.view}>View template <span aria-hidden="true">→</span></span>
      </Link>
    </article>
  );
}

export default function Collection() {
  const published = [...templates.filter((template) => template.status === 'published')]
    .sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <section className={styles.collection} aria-labelledby="collection-heading">
      <div className={styles.heading}>
        <p className={styles.meta}>THE COLLECTION <span>GRIDVELLO STUDIO</span></p>
        <CollectionMotion><div className={styles.composition}>
          <div className={styles.copy}>
            <h2 id="collection-heading">An evolving<br /><em>collection.</em></h2>
            <p className={styles.description}>Premium Framer website templates for creative practices.</p>
            <Link href="/templates" className={styles.link}>View the collection <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.graphic} aria-hidden="true">
            <div className={styles.graphicTop}><span>GRIDVELLO / STUDIO</span><span>DESIGN INDEX / 001</span></div>
            <div className={styles.orbit}><span className={styles.orbitLine} /><span className={styles.orbitPath}><span className={styles.dot} /></span><span className={styles.mark}>G<span>.</span></span></div>
            <div className={styles.graphicBottom}><span>DIGITAL<br />DESIGN<br />EXHIBITION</span><span>CURATED<br />FOR THE<br />WEB ↗</span></div>
          </div>
        </div></CollectionMotion>
      </div>
      {published.length > 0 && (
        <div className={styles.exhibits}>
          {published.map((template) => <Exhibit key={template.id} template={template} />)}
        </div>
      )}
    </section>
  );
}
