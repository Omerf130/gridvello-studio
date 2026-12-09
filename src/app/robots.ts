import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const deploymentEnvironment = process.env.VERCEL_ENV?.trim().toLowerCase();
  const nonProduction = deploymentEnvironment
    ? deploymentEnvironment !== 'production'
    : process.env.NODE_ENV !== 'production';

  if (nonProduction) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    ...(siteUrl ? { sitemap: new URL('/sitemap.xml', siteUrl).toString() } : {}),
  };
}
