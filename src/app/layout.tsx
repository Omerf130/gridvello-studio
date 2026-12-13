import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Analytics from '@/components/analytics/Analytics';
import AnalyticsConsent from '@/components/analytics/AnalyticsConsent';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@/styles/globals.scss';
import { siteUrl } from '@/data/site';
import { pageMetadata } from '@/data/seo';
import { findPolicy, isPolicyPublished } from '@/data/policies';
import { GA_PRODUCTION_ACTIVATED, GA_PROPERTY_SETTINGS_VERIFIED } from '@/data/analytics';

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  ...pageMetadata({
    title: 'Gridvello Studio',
    description: 'Independent design studio creating distinctive Framer website templates.',
    path: '/',
  }),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const privacyPolicy = findPolicy('privacy-policy');
  const privacyPolicyReady = Boolean(privacyPolicy && isPolicyPublished(privacyPolicy));
  return (
    <html lang="en" dir="ltr">
      <body>
        <Header />
        {children}
        <Analytics
          measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ''}
          deploymentEnvironment={process.env.VERCEL_ENV ?? ''}
          privacyPolicyReady={privacyPolicyReady}
          productionActivated={GA_PRODUCTION_ACTIVATED && GA_PROPERTY_SETTINGS_VERIFIED}
        />
        <AnalyticsConsent privacyPolicyPublic={privacyPolicyReady} />
      </body>
    </html>
  );
}
