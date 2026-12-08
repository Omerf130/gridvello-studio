function configuredSiteUrl() {
  const configured = process.env.SITE_URL?.trim()
    || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    || 'https://www.gridvello-studio.com';
  const value = /^https?:\/\//i.test(configured) ? configured : `https://${configured}`;
  try {
    return new URL(value).origin;
  } catch {
    return undefined;
  }
}

// Set SITE_URL to the canonical production origin. Vercel's production URL and the approved domain are fallbacks.
export const siteUrl = configuredSiteUrl();
