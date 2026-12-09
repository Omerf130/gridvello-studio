import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { supportEmail } from '@/data/support';
import { arePoliciesPublished, canReviewPolicyDrafts, policyLinks } from '@/data/policies';
import styles from './page.module.scss';
import { pageMetadata } from '@/data/seo';

const supportLegalLinks = policyLinks.filter(({ href }) => ['/privacy-policy', '/support-policy'].includes(href));

export const metadata: Metadata = pageMetadata({ title: 'Support | Gridvello Studio', description: 'Find answers, explore our guides, and get the most out of your Gridvello template.', path: '/support' });

const questions = [
  {
    question: 'How do I receive my template?',
    answer: <>Your template is delivered through a Framer Remix Link, allowing you to create an independent, editable copy in your own Framer workspace.</>,
  },
  {
    question: 'Do I need a Framer subscription?',
    answer: <>You can start customizing your template with a free Framer account. Certain publishing features, including connecting an externally registered custom domain, may require a paid site plan.</>,
  },
  {
    question: 'Can I customize the template?',
    answer: <>Yes. You can customize content, typography, colors, images, layouts, and other design elements directly within Framer.</>,
  },
  {
    question: 'Do I need coding experience?',
    answer: <>No coding experience is required for standard template customization. Our guides will help you get started.</>,
  },
  {
    question: 'Where can I learn how to use Framer?',
    answer: <>Explore our guide library for step-by-step instructions covering content editing, design customization, responsive layouts, publishing, and SEO. <Link href="/guides">Browse all guides</Link>.</>,
  },
];

export default function SupportPage() {
  return <>
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.label}>SUPPORT</p>
        <div className={styles.heroGrid}>
          <h1>How can<br /><em>we help?</em></h1>
          <p>Find answers, explore our guides, and get the most out of your Gridvello template.</p>
        </div>
      </header>

      <section className={styles.options} aria-label="Support options">
        <article className={styles.option}>
          <p className={styles.label}>01 / START HERE</p>
          <h2>Explore our <em>guides.</em></h2>
          <p>Step-by-step instructions to help you customize, manage, and publish your Framer website.</p>
          <Link href="/guides">Explore the guides <span aria-hidden="true">→</span></Link>
        </article>
        <article className={styles.option}>
          <p className={styles.label}>02 / PERSONAL SUPPORT</p>
          <h2>Contact <em>support.</em></h2>
          <p>Need help with your Gridvello template? Get in touch with us.</p>
          <a href={`mailto:${supportEmail}`}>{supportEmail} <span aria-hidden="true">→</span></a>
        </article>
      </section>

      {(arePoliciesPublished() || canReviewPolicyDrafts()) && <section className={styles.policySupport} aria-labelledby="policy-support-title">
        <p className={styles.label}>TEMPLATE SUPPORT</p>
        <div>
          <h2 id="policy-support-title">Support, <em>included.</em></h2>
          <p>Each template purchase includes six months of standard template support. Our target initial response time is within two business days. Business days are Sunday through Thursday, excluding public holidays. Response times are service targets, not guaranteed resolution times.</p>
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          {supportLegalLinks.map((policy) => <Link key={policy.href} href={policy.href}>{policy.label === 'Support Policy' ? 'Read our full support policy' : 'Read our privacy policy'} <span aria-hidden="true">→</span></Link>)}
        </div>
      </section>}

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.faqIntro}>
          <p className={styles.label}>03 / COMMON QUESTIONS</p>
          <h2 id="faq-title">A few things<br /><em>to know.</em></h2>
        </div>
        <div className={styles.questions}>
          {questions.map(({ question, answer }) => <details key={question}>
            <summary><span>{question}</span><span className={styles.toggle} aria-hidden="true">+</span></summary>
            <div className={styles.answer}><p>{answer}</p></div>
          </details>)}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <p className={styles.label}>A GOOD PLACE TO BEGIN</p>
        <div>
          <h2 id="closing-title">Start with the <em>essentials.</em></h2>
          <Link href="/guides/getting-started-with-framer">Getting started with Framer <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
