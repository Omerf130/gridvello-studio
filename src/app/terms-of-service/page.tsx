import type { Metadata } from 'next';
import PolicyRoute, { generatePolicyMetadata } from '@/components/policy/PolicyRoute';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Promise<Metadata> { return generatePolicyMetadata('terms-of-service'); }
export default function TermsOfServicePage() { return <PolicyRoute slug="terms-of-service" />; }
