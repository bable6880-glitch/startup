import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";
import PlatformReviewWidget from "@/components/reviews/PlatformReviewWidget";
import { FeaturedKitchens } from "@/components/home/FeaturedKitchens";
import HomepageDynamicStats, { type PlatformStats } from "@/components/home/HomepageDynamicStats";
import CityCards from "@/components/home/CityCards";
import { HeroBackground } from "@/components/home/LandingBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFAQSchema } from "@/lib/seo/schemas";
import { BASE_URL } from "@/config/site";
import { db } from "@/lib/db";
import { kitchens, reviews, platformReviews } from "@/lib/db/schema";
import { and, eq, isNull, sql } from "drizzle-orm";
import { listKitchens } from "@/services/kitchen.service";

// ── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    absolute: "Homemade Food & Tiffin Service in Pakistan | Smart Tiffin",
  },
  description:
    "Find daily tiffin, monthly meal plans and homemade lunch delivery from local home cooks in Karachi, Lahore, Islamabad and more. Contact cooks directly.",
  authors: [{ name: "Smart Tiffin" }],
  creator: "Smart Tiffin",
  publisher: "Smart Tiffin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: BASE_URL,
    siteName: "Smart Tiffin",
    title: "Homemade Food & Tiffin Service in Pakistan | Smart Tiffin",
    description:
      "Find daily tiffin, monthly meal plans and homemade lunch delivery from local home cooks in Karachi, Lahore, Islamabad and more. Contact cooks directly.",
    images: [
      {
        url: `${BASE_URL}/api/og`,
        width: 1200,
        height: 630,
        alt: "Homemade Food & Tiffin Service in Pakistan | Smart Tiffin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Homemade Food & Tiffin Service in Pakistan | Smart Tiffin",
    description:
      "Find daily tiffin, monthly meal plans and homemade lunch delivery from local home cooks in Karachi, Lahore, Islamabad and more. Contact cooks directly.",
    images: [`${BASE_URL}/api/og`],
  },
};

// ── What You Can Find on Smart Tiffin ─────────────────────────────────────────
const WHAT_YOU_FIND = [
  {
    title: "Daily tiffin and lunch box service",
    desc: "Regular lunch for the working week from cooks who prepare small batches each morning. Good for offices, universities and hostels.",
  },
  {
    title: "Monthly meal plans",
    desc: "Skip the daily search. Many cooks offer weekly or monthly arrangements with fixed menus and delivery or pickup.",
  },
  {
    title: "Homemade food for students",
    desc: "Affordable mess-style meals for hostel and shared-house students, from kitchens close to campus.",
  },
  {
    title: "Different cuisines",
    desc: "Pakistani home cooking, biryani and BBQ, vegetarian meals, continental dishes and fast food, all cooked in home kitchens.",
  },
];

// ── How Smart Tiffin Works ────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  { step: "1", text: "Choose your city and area." },
  { step: "2", text: "Browse kitchens and read the menu and meal options." },
  { step: "3", text: "Message the cook on WhatsApp to confirm price, delivery or pickup and start date." },
  { step: "4", text: "Enjoy fresh homemade food without cooking every day." },
];

// ── Why People Choose Home-Cooked Tiffin ──────────────────────────────────────
const WHY_HOME_COOKED = [
  "Familiar home-style Pakistani flavours instead of restaurant food every day.",
  "Small-batch cooking, often by the same cook every day.",
  "Budget-friendly options, because home kitchens have lower overheads than restaurants.",
  "Flexible: daily, weekly or monthly, and many cooks adjust spice and portions on request.",
  "Local: kitchens in your own neighbourhood, so food arrives fresh.",
];

// ── FAQs (exact copy from SEO brief; matches FAQPage JSON-LD) ───────────────
const HOME_FAQS = [
  {
    q: "What is Smart Tiffin?",
    a: "Smart Tiffin is an online directory where you can find home cooks and home kitchens in Pakistani cities. You browse menus and contact the cook directly to arrange tiffin, lunch or monthly meals.",
  },
  {
    q: "Does Smart Tiffin cook or deliver the food?",
    a: "No. The food is prepared by independent home cooks. Delivery, pickup, price and timing are arranged directly with the cook you choose.",
  },
  {
    q: "How do I find a tiffin service near me?",
    a: "Select your city on the homepage or open a city page such as Karachi, Lahore or Islamabad, then pick a kitchen that serves your area and message the cook.",
  },
  {
    q: "Can I get monthly tiffin or a meal plan?",
    a: "Yes, many cooks offer weekly or monthly arrangements. Ask the cook about menu, number of days, price and delivery before you start.",
  },
  {
    q: "Is there a tiffin service for students and hostels?",
    a: "Yes. Several cooks serve students with affordable homemade meal options for lunch and dinner.",
  },
  {
    q: "Can I order lunch for my office?",
    a: "Yes. Look for cooks who offer daily lunch delivery to offices and message them for the number of meals and delivery time you need.",
  },
  {
    q: "Which cities does Smart Tiffin cover?",
    a: "Karachi, Lahore, Islamabad, Rawalpindi and Faisalabad have listed kitchens. More cities will open as home cooks join.",
  },
  {
    q: "How do I become a home cook on Smart Tiffin?",
    a: "Open Become a Home Cook, create your profile, add your menu and service area, and customers in your city can start contacting you.",
  },
];

export const revalidate = 3600;

async function getInitialHomeData() {
  try {
    const [kitchenCountRes, krRes, prRes, cityCountsRes, featuredRes] = await Promise.all([
      db
        .select({ count: db.$count(kitchens, and(eq(kitchens.status, "ACTIVE"), isNull(kitchens.deletedAt))) })
        .from(kitchens),
      db.select({ count: db.$count(reviews, eq(reviews.isVisible, true)) }).from(reviews),
      db.select({ count: db.$count(platformReviews, eq(platformReviews.isVisible, true)) }).from(platformReviews),
      db
        .select({
          city: kitchens.city,
          count: sql<number>`count(*)`.mapWith(Number),
        })
        .from(kitchens)
        .where(sql`${kitchens.status} = 'ACTIVE' AND ${kitchens.deletedAt} IS NULL AND ${kitchens.city} IS NOT NULL AND ${kitchens.city} != ''`)
        .groupBy(kitchens.city),
      listKitchens({ limit: 6, sort: "rating", page: 1, radiusKm: 10 }),
    ]);

    const cityCounts: Record<string, number> = {};
    for (const row of cityCountsRes) {
      if (row.city) cityCounts[row.city] = row.count;
    }

    const initialStats: PlatformStats = {
      kitchens: Number(kitchenCountRes[0]?.count ?? 0),
      cities: Object.keys(cityCounts).length,
      reviews: Number(krRes[0]?.count ?? 0) + Number(prRes[0]?.count ?? 0),
      meals: 0,
      customers: 0,
      orders: 0,
      cityCounts,
    };

    const initialKitchens = (featuredRes.kitchens || []).map((k: Record<string, unknown>) => ({
      id: String(k.id),
      slug: (k.slug as string | null) ?? null,
      name: String(k.name),
      city: (k.city as string | null) ?? null,
      area: (k.area as string | null) ?? null,
      profileImageUrl: (k.profileImageUrl as string | null) ?? null,
      coverImageUrl: (k.coverImageUrl as string | null) ?? null,
      avgRating: k.avgRating != null ? String(k.avgRating) : null,
      reviewCount: Number(k.reviewCount ?? 0),
      cuisineTypes: (k.cuisineTypes as string[] | null) ?? null,
      deliveryOptions: (k.deliveryOptions as string[] | null) ?? null,
      isVerified: Boolean(k.isVerified),
    }));

    return { initialStats, initialKitchens };
  } catch {
    return { initialStats: null, initialKitchens: undefined };
  }
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function HomePage() {
  const { initialStats, initialKitchens } = await getInitialHomeData();

  return (
    <div className="flex flex-col">
      {/* FAQ Structured Data — unique to home page */}
      <JsonLd schema={buildFAQSchema(HOME_FAQS.map((f) => ({ question: f.q, answer: f.a })))} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" aria-label="Hero">
        <HeroBackground />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full bg-primary-100/80 px-4 py-1.5 text-sm font-medium text-primary-700 mb-6 animate-fade-in dark:bg-primary-900/40 dark:text-primary-300">
              Home cooks across Pakistan
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl animate-slide-up dark:text-neutral-50 leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 animate-gradient-x bg-[length:200%_auto]">
                Homemade Food &amp; Tiffin Service in Pakistan
              </span>
            </h1>

            <p
              className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto animate-slide-up dark:text-neutral-300"
              style={{ animationDelay: "0.1s" }}
            >
              Fresh ghar ka khana from trusted home cooks near you. Compare kitchens, see menus and contact the cook directly for daily lunch, tiffin or a monthly meal plan.
            </p>

            {/* Search Bar */}
            <div className="mt-10 animate-slide-up relative z-[60]" style={{ animationDelay: "0.2s" }}>
              <Suspense fallback={<div className="h-14 w-full max-w-2xl mx-auto bg-white/50 rounded-full animate-pulse" />}>
                <SearchBar />
              </Suspense>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap gap-3 justify-center animate-slide-up" style={{ animationDelay: "0.25s" }}>
              <Link
                href="/explore"
                id="hero-find-tiffin-cta"
                className="inline-block rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary-700 transition-all active:scale-95"
              >
                Find a Tiffin Service
              </Link>
              <Link
                href="/become-a-cook"
                id="hero-become-cook-cta"
                className="inline-block rounded-xl bg-white border border-primary-200 px-6 py-3 text-sm font-bold text-primary-600 shadow hover:border-primary-400 transition-all active:scale-95 dark:bg-neutral-800 dark:border-neutral-700 dark:text-primary-400"
              >
                Become a Home Cook
              </Link>
            </div>

            {/* Quick Stats — Live from DB */}
            <Suspense
              fallback={
                <div className="mt-10 flex flex-wrap justify-center gap-8 text-center">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="min-w-[80px]">
                      <div className="mx-auto h-7 w-16 rounded-lg bg-primary-200/50 animate-pulse dark:bg-primary-800/30 mb-1" />
                      <div className="mx-auto h-4 w-24 rounded bg-neutral-200 animate-pulse dark:bg-neutral-700" />
                    </div>
                  ))}
                </div>
              }
            >
              <HomepageDynamicStats initialStats={initialStats} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* ── Find a Tiffin Service Near You ────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-center" aria-labelledby="find-tiffin-heading">
        <h2 id="find-tiffin-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
          Find a Tiffin Service Near You
        </h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Smart Tiffin is a directory of home kitchens across Pakistan. Choose your city, browse the menus, and message the cook on WhatsApp to arrange daily lunch, dinner or a monthly plan. Whether you are a student in a hostel, an office worker, a bachelor or a family that wants home-style food, you can find a kitchen that fits your area and budget.
        </p>
      </section>

      {/* ── Featured Home Kitchens (Dynamic) ─────────────────────── */}
      <Suspense fallback={<div className="h-64 w-full bg-neutral-100 animate-pulse rounded-2xl max-w-7xl mx-auto my-12" />}>
        <FeaturedKitchens initialKitchens={initialKitchens} />
      </Suspense>

      {/* ── Tiffin Service by City (Live counts) ─────────────────── */}
      <Suspense fallback={<div className="h-64 w-full max-w-7xl mx-auto animate-pulse bg-neutral-100 dark:bg-neutral-800 rounded-2xl my-12" />}>
        <CityCards initialCityCounts={initialStats?.cityCounts} />
      </Suspense>

      {/* ── What You Can Find on Smart Tiffin ─────────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="what-you-find-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="what-you-find-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
              What You Can Find on Smart Tiffin
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHAT_YOU_FIND.map((item) => (
              <div
                key={item.title}
                className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200/60 dark:border-neutral-700 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How Smart Tiffin Works ────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="how-it-works-heading">
        <div className="text-center mb-10">
          <h2 id="how-it-works-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
            How Smart Tiffin Works
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <li key={item.step} className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200/60 dark:border-neutral-700 shadow-sm text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500 text-lg font-bold text-white shadow-md shadow-primary-500/20">
                {item.step}
              </div>
              <p className="mt-4 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {item.text}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          Smart Tiffin does not cook or deliver the food itself. Orders, prices and delivery are agreed directly between you and the home cook.
        </p>
      </section>

      {/* ── Why People Choose Home-Cooked Tiffin ─────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="why-home-cooked-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="why-home-cooked-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50 text-center mb-8">
            Why People Choose Home-Cooked Tiffin
          </h2>
          <ul className="space-y-3 bg-white dark:bg-neutral-800 rounded-2xl p-6 sm:p-8 border border-neutral-200/60 dark:border-neutral-700 shadow-sm">
            {WHY_HOME_COOKED.map((point) => (
              <li key={point} className="flex items-start gap-3 text-neutral-700 dark:text-neutral-300 text-sm sm:text-base leading-relaxed">
                <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 text-xs">
                  ✓
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Cook at Home? List Your Kitchen ──────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="home-cooks-heading">
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-950/30 dark:to-accent-950/30 rounded-3xl p-10 border border-primary-100 dark:border-primary-900/30 text-center">
          <h2 id="home-cooks-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50 mb-4">
            Cook at Home? List Your Kitchen
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-8">
            If you cook well and want regular customers, add your kitchen to Smart Tiffin. Create a free profile, upload your menu and let people in your area find you.
          </p>
          <Link
            href="/become-a-cook"
            id="cook-signup-cta"
            className="inline-block rounded-xl bg-primary-600 px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary-700 transition-all active:scale-95"
          >
            Become a Home Cook
          </Link>
        </div>
      </section>

      {/* ── FAQ Section ──────────────────────────────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="faq-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {HOME_FAQS.map((faq, idx) => (
              <details key={idx} className="group bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 open:shadow-sm">
                <summary className="flex cursor-pointer items-center justify-between p-6 font-semibold text-neutral-900 dark:text-neutral-100 marker:content-none">
                  {faq.q}
                  <span className="ml-4 flex-shrink-0 transition-transform group-open:-rotate-180">
                    <svg className="h-5 w-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platform Reviews ─────────────────────────────────────── */}
      <PlatformReviewWidget />

      {/* ── Compact Footer-Style Internal Links ──────────────────── */}
      <section className="border-t border-neutral-200/70 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50" aria-label="Popular searches">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 text-center">
            Popular searches
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            <li>
              <Link href="/city/karachi" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin service in Karachi
              </Link>
            </li>
            <li>
              <Link href="/city/lahore" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin service in Lahore
              </Link>
            </li>
            <li>
              <Link href="/city/islamabad" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin service in Islamabad
              </Link>
            </li>
            <li>
              <Link href="/city/rawalpindi" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin service in Rawalpindi
              </Link>
            </li>
            <li>
              <Link href="/city/faisalabad" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin service in Faisalabad
              </Link>
            </li>
            <li>
              <Link href="/explore" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Explore home kitchens
              </Link>
            </li>
            <li>
              <Link href="/monthly-tiffin-plans" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Monthly tiffin plans
              </Link>
            </li>
            <li>
              <Link href="/office-lunch-delivery" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Office lunch delivery
              </Link>
            </li>
            <li>
              <Link href="/tiffin-service-for-students" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Tiffin for hostel students
              </Link>
            </li>
            <li>
              <Link href="/become-a-cook" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Become a Home Cook
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
