import type { Metadata } from 'next';
import PolicyRoute, { generatePolicyMetadata } from '@/components/policy/PolicyRoute';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Promise<Metadata> { return generatePolicyMetadata('support-policy'); }
export default function SupportPolicyPage() { return <PolicyRoute slug="support-policy" />; }
