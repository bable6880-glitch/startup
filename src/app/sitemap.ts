import { MetadataRoute } from 'next'
import { db } from '@/lib/db'
import { kitchens } from '@/lib/db/schema'
import { eq, and, or, gt, isNull, ne } from 'drizzle-orm'
import { BASE_URL } from '@/config/site'

// ISR — regenerate sitemap every hour. Do NOT use force-dynamic
// (force-dynamic disables ISR and forces a full re-render on every Googlebot hit,
// wasting compute and making lastmod timestamps meaningless).
export const revalidate = 3600

// Cities that stay out of the sitemap (and are noindex) until they have enough live kitchens
const MIN_KITCHENS_FOR_INDEX: Record<string, number> = {
  multan: 2,
  rawalpindi: 2,
  faisalabad: 2,
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  // ══ STATIC PAGES ══
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/explore`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/become-a-cook`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/monthly-tiffin-plans`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/office-lunch-delivery`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tiffin-service-for-students`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // /premium is NOT listed: it redirects to the private /dashboard/subscription page,
    // and sitemaps must only contain final, indexable 200 URLs.
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // ══ CITY PAGES ══
  // Primary local SEO targets — only include cities with sufficient active kitchens
  const cityKitchenCounts = new Map<string, number>();
  let kitchenPages: MetadataRoute.Sitemap = [];

  try {
    const activeKitchens = await db
      .select({
        id: kitchens.id,
        slug: kitchens.slug,
        city: kitchens.city,
        updatedAt: kitchens.updatedAt,
      })
      .from(kitchens)
      .where(
        and(
          eq(kitchens.status, 'ACTIVE'),
          isNull(kitchens.deletedAt),
          or(
            isNull(kitchens.planId),
            ne(kitchens.planId, 'trial'),
            gt(kitchens.trialEndsAt, new Date())
          )
        )
      )

    activeKitchens.forEach(k => {
      if (k.city) {
        const key = k.city.toLowerCase();
        cityKitchenCounts.set(key, (cityKitchenCounts.get(key) ?? 0) + 1);
      }
    });

    kitchenPages = activeKitchens
      .filter(k => k.id)
      .map(k => ({
        url: `${BASE_URL}/kitchen/${k.slug ?? k.id}`,
        lastModified: k.updatedAt ?? new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.7,
      }))
  } catch (err) {
    console.error('[Sitemap] Kitchen query failed', err)
    // Sitemap still valid without kitchen pages
  }

  const cityPages: MetadataRoute.Sitemap = Array.from(cityKitchenCounts.entries())
    // Must match isCityIndexable() in app/city/[city]/page.tsx — never list noindex pages
    .filter(([city, count]) => count >= (MIN_KITCHENS_FOR_INDEX[city] ?? 1))
    .map(([city]) => ({
      url: `${BASE_URL}/city/${encodeURIComponent(city)}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.85,
    }))

  // ══ VANITY KEYWORD PAGES ══
  // Removed to prevent cannibalization and doorway pages.

  return [
    ...staticPages,
    ...cityPages,
    ...kitchenPages,
  ]
}
