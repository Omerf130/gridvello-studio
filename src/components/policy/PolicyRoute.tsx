import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import { canAccessPolicy, findPolicy, isPolicyPublished } from '@/data/policies';
import { siteUrl } from '@/data/site';
import PolicyPage from './PolicyPage';

export async function generatePolicyMetadata(slug: string): Promise<Metadata> {
  const policy = findPolicy(slug);
  if (!policy || !canAccessPolicy(policy)) return { title: 'Policy | Gridvello Studio', robots: { index: false, follow: false } };
  const published = isPolicyPublished(policy);
  const path = `/${policy.slug}`;
  const canonical = siteUrl ? new URL(path, siteUrl).toString() : undefined;
  return {
    title: `${policy.footerLabel} | Gridvello Studio`,
    description: published ? policy.description : 'Policy draft for authorized local review.',
    robots: { index: published, follow: published },
    ...(published && canonical ? {
      alternates: { canonical },
      openGraph: { type: 'website', url: canonical, title: `${policy.footerLabel} | Gridvello Studio`, description: policy.description },
    } : {}),
  };
}

export default function PolicyRoute({ slug }: { slug: string }) {
  const policy = findPolicy(slug);
  if (!policy || !canAccessPolicy(policy)) notFound();
  return <><PolicyPage policy={policy} draft={!isPolicyPublished(policy)} /><Footer /></>;
}
