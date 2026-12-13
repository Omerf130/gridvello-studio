'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './AnalyticsConsent.module.scss';
import { clearGoogleAnalyticsCookies, setAnalyticsConsent } from './Analytics';

const preferenceStorageKey = 'gridvello-analytics-preference';
const openPreferencesEventName = 'gridvello:open-analytics-preferences';
const disclosureVersion = 'privacy-public-v1';

type Preference = 'accepted' | 'rejected';

function savePreference(preference: Preference, privacyPolicyPublic: boolean) {
  try {
    window.localStorage.setItem(preferenceStorageKey, JSON.stringify({
      preference,
      disclosureVersion: privacyPolicyPublic ? disclosureVersion : 'privacy-unpublished',
    }));
  } catch {
    // The current choice still applies for this page session if local storage is unavailable.
  }
}

export function CookiePreferencesControl({ className }: { className?: string }) {
  return <button
    className={className}
    type="button"
    onClick={() => window.dispatchEvent(new Event(openPreferencesEventName))}
  >
    Cookie preferences
  </button>;
}

export default function AnalyticsConsent({ privacyPolicyPublic }: { privacyPolicyPublic: boolean }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      let preference: string | null = null;
      try {
        preference = window.localStorage.getItem(preferenceStorageKey);
      } catch {
        preference = null;
      }

      let savedPreference: Preference | null = null;
      let savedVersion = '';
      try {
        const parsed = preference ? JSON.parse(preference) as { preference?: Preference; disclosureVersion?: string } : null;
        if (parsed?.preference === 'accepted' || parsed?.preference === 'rejected') {
          savedPreference = parsed.preference;
          savedVersion = parsed.disclosureVersion ?? '';
        }
      } catch {
        // Older literal values are intentionally not treated as analytics consent.
      }

      if (savedPreference === 'rejected') setAnalyticsConsent(false);
      else if (savedPreference === 'accepted' && savedVersion === disclosureVersion && privacyPolicyPublic) setAnalyticsConsent(true);
      else if (savedPreference === 'accepted' && savedVersion === 'privacy-unpublished' && !privacyPolicyPublic) setAnalyticsConsent(false);
      else {
        clearGoogleAnalyticsCookies();
        setAnalyticsConsent(false);
        setOpen(true);
      }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [privacyPolicyPublic]);

  useEffect(() => {
    const openPreferences = () => setOpen(true);
    window.addEventListener(openPreferencesEventName, openPreferences);
    return () => window.removeEventListener(openPreferencesEventName, openPreferences);
  }, []);

  if (!ready || !open) return null;

  const accept = () => {
    savePreference('accepted', privacyPolicyPublic);
    setAnalyticsConsent(true);
    setOpen(false);
  };

  const reject = () => {
    savePreference('rejected', privacyPolicyPublic);
    setAnalyticsConsent(false);
    setOpen(false);
  };

  return <section className={styles.banner} aria-label="Analytics preferences" aria-describedby="analytics-preference-description" aria-live="polite">
    <div className={styles.copy}>
      <p className={styles.eyebrow}>COOKIE PREFERENCES</p>
      <p id="analytics-preference-description">Optional Google Analytics may measure page views, traffic sources, engagement, and demo or purchase clicks. A purchase click is not a completed transaction. Analytics runs only after your choice and if it is enabled for production. Your choice is saved in this browser and can be changed anytime in Cookie preferences.</p>
      {privacyPolicyPublic && <Link className={styles.privacyLink} href="/privacy-policy">Privacy Policy</Link>}
    </div>
    <div className={styles.actions}>
      <button type="button" onClick={accept}>Accept analytics</button>
      <button type="button" onClick={reject}>Reject analytics</button>
    </div>
  </section>;
}
