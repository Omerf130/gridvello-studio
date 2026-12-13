'use client';

import { useEffect, useState } from 'react';
import styles from './AnalyticsConsent.module.scss';
import { clearGoogleAnalyticsCookies, setAnalyticsConsent } from './Analytics';

const preferenceStorageKey = 'gridvello-analytics-preference';
const openPreferencesEventName = 'gridvello:open-analytics-preferences';

type Preference = 'accepted' | 'rejected';

function savePreference(preference: Preference) {
  try {
    window.localStorage.setItem(preferenceStorageKey, preference);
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

export default function AnalyticsConsent() {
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

      if (preference === 'accepted') setAnalyticsConsent(true);
      else if (preference === 'rejected') setAnalyticsConsent(false);
      else {
        clearGoogleAnalyticsCookies();
        setOpen(true);
      }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const openPreferences = () => setOpen(true);
    window.addEventListener(openPreferencesEventName, openPreferences);
    return () => window.removeEventListener(openPreferencesEventName, openPreferences);
  }, []);

  if (!ready || !open) return null;

  const accept = () => {
    savePreference('accepted');
    setAnalyticsConsent(true);
    setOpen(false);
  };

  const reject = () => {
    savePreference('rejected');
    setAnalyticsConsent(false);
    setOpen(false);
  };

  return <section className={styles.banner} aria-label="Analytics preferences" aria-describedby="analytics-preference-description" aria-live="polite">
    <div className={styles.copy}>
      <p className={styles.eyebrow}>COOKIE PREFERENCES</p>
      <p id="analytics-preference-description">Optional analytics measures page views and demo or purchase clicks. It does not record completed purchases. Change your choice in Cookie preferences anytime.</p>
    </div>
    <div className={styles.actions}>
      <button className={styles.accept} type="button" onClick={accept}>Accept analytics</button>
      <button className={styles.reject} type="button" onClick={reject}>Reject analytics</button>
    </div>
  </section>;
}
