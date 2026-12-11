import Link from "next/link";
import KitchenCard from "@/components/ui/KitchenCard";
import SearchBar from "@/components/ui/SearchBar";
import { listKitchens } from "@/services/kitchen.service";
import { kitchenQuerySchema } from "@/lib/validations/kitchen";
import { BASE_URL } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schemas";
import type { Metadata } from "next";
import ExploreSEO from "./ExploreSEO";

export const metadata: Metadata = {
  title: {
    absolute: "Explore Home Kitchens & Tiffin Services | Smart Tiffin",
  },
  description:
    "Browse home kitchens across Pakistan. Filter by city and cuisine, compare menus and message the cook for daily lunch, tiffin or monthly meals.",
  openGraph: {
    title: "Explore Home Kitchens & Tiffin Services | Smart Tiffin",
    description:
      "Browse home kitchens across Pakistan. Filter by city and cuisine, compare menus and message the cook for daily lunch, tiffin or monthly meals.",
    type: "website",
    locale: "en_PK",
    url: `${BASE_URL}/explore`,
    siteName: "Smart Tiffin",
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Home Kitchens & Tiffin Services | Smart Tiffin",
    description:
      "Browse home kitchens across Pakistan. Filter by city and cuisine, compare menus and message the cook for daily lunch, tiffin or monthly meals.",
  },
  alternates: {
    canonical: `${BASE_URL}/explore`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

type Props = { searchParams: Promise<Record<string, string | undefined>> };

async function fetchKitchens(params: Record<string, string | undefined>) {
  try {
    const queryParams: Record<string, string | undefined> = {
      city: params.city,
      cuisine: params.q || params.cuisine,
      minRating: params.minRating,
      maxPrice: params.maxPrice,
      sort: params.sort,
      page: params.page || "1",
      limit: "12",
    };

    const parsed = kitchenQuerySchema.safeParse(queryParams);
    if (!parsed.success) {
      return { kitchens: [], total: 0, page: 1, limit: 12 };
    }

    return await listKitchens(parsed.data);
  } catch (error) {
    console.error("[Explore] Failed to fetch kitchens:", {
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    return { kitchens: [], total: 0, page: 1, limit: 12 };
  }
}

export default async function ExplorePage({ searchParams }: Props) {
  const params = await searchParams;
  const result = await fetchKitchens(params);
  const kitchenList = result.kitchens || [];
  const pagination = { page: result.page, limit: result.limit, total: result.total };
  const totalPages = Math.ceil(pagination.total / pagination.limit);
  const currentPage = pagination.page;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Explore Home Kitchens & Tiffin Services in Pakistan",
    description:
      "Browse home kitchens across Pakistan. Filter by city and cuisine, compare menus and message the cook for daily lunch, tiffin or monthly meals.",
    url: `${BASE_URL}/explore`,
    isPartOf: {
      "@type": "WebSite",
      name: "Smart Tiffin",
      url: BASE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: kitchenList.length,
      itemListElement: kitchenList.map((k: Record<string, unknown>, idx: number) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${BASE_URL}/kitchen/${(k.slug as string | null) ?? (k.id as string)}`,
        name: k.name as string,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd schema={collectionSchema} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Explore Kitchens", url: `${BASE_URL}/explore` },
        ])}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
        <Link href="/" className="hover:text-primary-600 transition-colors">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 font-medium dark:text-neutral-100">Explore Kitchens</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50">
          Explore Home Kitchens &amp; Tiffin Services in Pakistan
        </h1>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400">
          {params.city ? `Home kitchens in ${params.city}` : "Discover home kitchens across Pakistan"}
        </p>
      </div>

      <div className="mb-8 relative z-[60]">
        <SearchBar initialCity={params.city} initialQuery={params.q} compact />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {["Pakistani", "Chinese", "Desi", "BBQ", "Biryani", "Vegetarian"].map((cuisine) => {
          const isActive = params.cuisine === cuisine;
          const qs = new URLSearchParams();
          Object.entries(params).forEach(([k, v]) => {
            if (v) qs.set(k, v);
          });
          if (isActive) qs.delete("cuisine");
          else qs.set("cuisine", cuisine);
          return (
            <a
              key={cuisine}
              href={`/explore?${qs.toString()}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary-500 text-white shadow-sm"
                  : "bg-white border border-neutral-200 text-neutral-600 hover:border-primary-300 hover:text-primary-600 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300"
              }`}
            >
              {cuisine}
            </a>
          );
        })}
      </div>

      {/* Kitchen Grid — rendered in initial HTML for Googlebot */}
      {kitchenList.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-5xl block mb-4">🔍</span>
          <h2 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">No kitchens found</h2>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Try adjusting your filters or search in a different city.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
            Showing {kitchenList.length} of {pagination.total} kitchens
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {kitchenList.map((k: Record<string, unknown>) => (
              <KitchenCard
                key={k.id as string}
                id={k.id as string}
                slug={k.slug as string | null}
                name={k.name as string}
                city={k.city as string}
                area={k.area as string | null}
                rating={Number(k.avgRating) || 0}
                totalReviews={Number(k.reviewCount) || 0}
                imageUrl={(k.coverImageUrl || k.profileImageUrl) as string | null}
                cuisineType={k.cuisineTypes as string[] | null}
                isVerified={k.isVerified as boolean}
                isBoosted={(Number(k.boostPriority) || 0) > 0}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const page = i + 1;
                const qs = new URLSearchParams();
                Object.entries(params).forEach(([key, val]) => {
                  if (val) qs.set(key, val);
                });
                qs.set("page", String(page));
                return (
                  <a
                    key={page}
                    href={`/explore?${qs.toString()}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                      page === currentPage
                        ? "bg-primary-500 text-white shadow-sm"
                        : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700"
                    }`}
                  >
                    {page}
                  </a>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* SEO Article — concise ~500-word copy below the grid */}
      <ExploreSEO />
    </div>
  );
}
