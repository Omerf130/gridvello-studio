import type { Metadata } from 'next';
import PolicyRoute, { generatePolicyMetadata } from '@/components/policy/PolicyRoute';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Promise<Metadata> { return generatePolicyMetadata('license'); }
export default function LicensePage() { return <PolicyRoute slug="license" />; }
