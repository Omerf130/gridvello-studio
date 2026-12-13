'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const consentEventName = 'gridvello:analytics-consent';
const productionOrigin = 'https://www.gridvello-studio.com';
const allowedPlacements = new Set(['homepage_featured', 'templates_catalog', 'product_detail']);
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gridvelloGaConfiguredIds?: Set<string>;
    __gridvelloAnalyticsConsent?: boolean;
    __gridvelloGaScriptRequested?: boolean;
  }
}

export function clearGoogleAnalyticsCookies() {
  const cookieNames = document.cookie
    .split(';')
    .map((part) => part.trim().split('=', 1)[0])
    .filter((name): name is string => Boolean(name) && /^_(?:ga(?:_.+)?|gid|gat(?:_.+)?|gac(?:_.+)?|gcl_au)$/.test(name));
  const paths = new Set(['/']);
  const segments = window.location.pathname.split('/').filter(Boolean);
  let path = '';
  for (const segment of segments) {
    path += `/${segment}`;
    paths.add(path);
    paths.add(`${path}/`);
  }

  const host = window.location.hostname;
  const domains = new Set<string | undefined>([undefined, host, `.${host}`]);
  if (host === 'www.gridvello-studio.com') {
    domains.add('gridvello-studio.com');
    domains.add('.gridvello-studio.com');
  }

  for (const name of cookieNames) {
    for (const cookiePath of paths) {
      for (const domain of domains) {
        const domainAttribute = domain ? `; Domain=${domain}` : '';
        const secureAttribute = window.location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${cookiePath}; SameSite=Lax${domainAttribute}${secureAttribute}`;
      }
    }
  }
}

// A consent UI can call this only after the visitor makes an explicit analytics choice.
export function setAnalyticsConsent(granted: boolean) {
  if (typeof window !== 'undefined') {
    const wasCollecting = Boolean(window.__gridvelloGaScriptRequested && window.__gridvelloAnalyticsConsent);
    window.__gridvelloAnalyticsConsent = granted;
    if (!granted) {
      clearGoogleAnalyticsCookies();
    }
    window.dispatchEvent(new CustomEvent(consentEventName, { detail: granted }));
    // A reload tears down a previously loaded Google runtime so it cannot issue later requests.
    if (!granted && wasCollecting) window.location.reload();
  }
}

function configureGtag(measurementId: string) {
  window.dataLayer ??= [];
  // Match Google's documented bootstrap queue shape; gtag.js consumes each
  // command as an Arguments object from dataLayer.
  window.gtag ??= function gtag() {
    // eslint-disable-next-line prefer-rest-params -- Required by Google's gtag queue format.
    window.dataLayer?.push(arguments);
  };

  window.__gridvelloGaConfiguredIds ??= new Set<string>();
  if (!window.__gridvelloGaConfiguredIds.has(measurementId)) {
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    window.__gridvelloGaConfiguredIds.add(measurementId);
  }

  if (!document.getElementById('gridvello-ga-gtag')) {
    const script = document.createElement('script');
    script.id = 'gridvello-ga-gtag';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    window.__gridvelloGaScriptRequested = true;
    document.head.appendChild(script);
  }
}

function getCanonicalPagePath(pathname: string) {
  if (document.querySelector('meta[name="robots"]')?.getAttribute('content')?.toLowerCase().includes('noindex')) return null;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  if (!canonical) return null;

  try {
    const url = new URL(canonical);
    if (url.origin !== window.location.origin || url.search || url.hash || url.pathname !== pathname) return null;
    return url.pathname;
  } catch {
    return null;
  }
}

function getSafeReferrerOrigin() {
  try {
    return document.referrer ? new URL(document.referrer).origin : '';
  } catch {
    return '';
  }
}

export default function Analytics({
  measurementId,
  deploymentEnvironment,
  privacyPolicyReady,
  productionActivated,
}: {
  measurementId: string;
  deploymentEnvironment: string;
  privacyPolicyReady: boolean;
  productionActivated: boolean;
}) {
  const pathname = usePathname();
  const [consented, setConsented] = useState(false);
  const lastPagePath = useRef<string | null>(null);
  const validMeasurementId = /^G-[A-Z0-9]+$/.test(measurementId);
  const environmentAllowsAnalytics = process.env.NODE_ENV === 'production'
    && deploymentEnvironment === 'production'
    && privacyPolicyReady
    && productionActivated;

  useEffect(() => {
    if (!environmentAllowsAnalytics || !validMeasurementId || window.location.origin !== productionOrigin) return;

    const handleConsent = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === 'boolean') setConsented(event.detail);
    };
    window.addEventListener(consentEventName, handleConsent);
    return () => window.removeEventListener(consentEventName, handleConsent);
  }, [environmentAllowsAnalytics, validMeasurementId]);

  useEffect(() => {
    if (!environmentAllowsAnalytics || !validMeasurementId || !consented || window.location.origin !== productionOrigin) {
      lastPagePath.current = null;
      return;
    }

    const pagePath = getCanonicalPagePath(pathname);
    if (!pagePath) {
      lastPagePath.current = null;
      return;
    }

    configureGtag(measurementId);
    const timer = window.setTimeout(() => {
      if (!window.__gridvelloAnalyticsConsent || !pagePath || lastPagePath.current === pagePath) return;
      lastPagePath.current = pagePath;
      window.gtag?.('event', 'page_view', {
        page_path: pagePath,
        page_location: `${productionOrigin}${pagePath}`,
        page_referrer: getSafeReferrerOrigin(),
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [consented, deploymentEnvironment, environmentAllowsAnalytics, measurementId, pathname, validMeasurementId]);

  useEffect(() => {
    if (!environmentAllowsAnalytics || !validMeasurementId || !consented || window.location.origin !== productionOrigin) return;

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-analytics-event]');
      const eventName = element?.dataset.analyticsEvent;
      const templateSlug = element?.dataset.templateSlug;
      const placement = element?.dataset.analyticsPlacement;
      if (!window.__gridvelloAnalyticsConsent
        || (eventName !== 'demo_click' && eventName !== 'purchase_click')
        || !templateSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(templateSlug)
        || !placement || !allowedPlacements.has(placement)) return;
      const pagePath = getCanonicalPagePath(pathname);
      if (!pagePath) return;

      // This records a button click only; it does not mean a purchase was completed.
      window.gtag?.('event', eventName, {
        template_slug: templateSlug,
        placement,
        page_path: pagePath,
        page_location: `${productionOrigin}${pagePath}`,
        page_referrer: getSafeReferrerOrigin(),
      });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [consented, deploymentEnvironment, environmentAllowsAnalytics, pathname, validMeasurementId]);

  return null;
}
