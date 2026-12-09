import Link from 'next/link';
import { arePoliciesPublished, visiblePolicyLinks } from '@/data/policies';

import styles from './PolicyPurchaseSummary.module.scss';

export default function PolicyPurchaseSummary() {
  const purchasePolicyLinks = visiblePolicyLinks().filter(({ href }) =>
    ['/license', '/refund-policy', '/support-policy', '/terms-of-service'].includes(href),
  );
  if (!arePoliciesPublished() && purchasePolicyLinks.length === 0) return null;
  return <section className={styles.summary} aria-labelledby="purchase-includes">
    <h2 id="purchase-includes">Included with your purchase</h2>
    <ul>
      <li>Single website project</li>
      <li>Commercial use</li>
      <li>One-time payment</li>
      <li>Future template updates, when released</li>
      <li>Six months of standard support</li>
    </ul>
    {purchasePolicyLinks.length > 0 && <nav aria-label="Purchase policies">{purchasePolicyLinks.map((policy) => <Link key={policy.href} href={policy.href}>{policy.label}</Link>)}</nav>}
  </section>;
}
