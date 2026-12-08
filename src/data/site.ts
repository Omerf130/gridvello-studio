function configuredSiteUrl() {
  const configured = process.env.SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (!configured) return undefined;
  const value = /^https?:\/\//i.test(configured) ? configured : `https://${configured}`;
  try {
    return new URL(value).origin;
  } catch {
    return undefined;
  }
}

// Set SITE_URL to the canonical production origin. Vercel's production URL is a fallback.
export const siteUrl = configuredSiteUrl();
