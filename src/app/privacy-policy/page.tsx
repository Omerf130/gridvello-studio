import type { Metadata } from 'next';
import PolicyRoute, { generatePolicyMetadata } from '@/components/policy/PolicyRoute';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Promise<Metadata> { return generatePolicyMetadata('privacy-policy'); }
export default function PrivacyPolicyPage() { return <PolicyRoute slug="privacy-policy" />; }
