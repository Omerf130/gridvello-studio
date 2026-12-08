import type { Metadata } from 'next';
import PolicyRoute, { generatePolicyMetadata } from '@/components/policy/PolicyRoute';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Promise<Metadata> { return generatePolicyMetadata('refund-policy'); }
export default function RefundPolicyPage() { return <PolicyRoute slug="refund-policy" />; }
