import type { Metadata } from "next";
import Link from "next/link";
import KitchenCard from "@/components/ui/KitchenCard";
import SearchBar from "@/components/ui/SearchBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildFAQSchema } from "@/lib/seo/schemas";
import { SITEMAP_CITIES, BASE_URL } from "@/config/site";
import { listKitchens } from "@/services/kitchen.service";

type FAQItem = { question: string; answer: string };

// ── City SEO configurations ──────────────────────────────────────────────────
const CITY_SEO: Record<
  string,
  {
    displayName: string;
    title: string;
    description: string;
    intro: string;
  }
> = {
  karachi: {
    displayName: "Karachi",
    title: "Tiffin Service in Karachi | Homemade Lunch | Smart Tiffin",
    description:
      "Find homemade tiffin service in Karachi. Browse home kitchens, check menus and message cooks for daily lunch or monthly meals delivered or picked up.",
    intro:
      "Looking for a tiffin service in Karachi? Smart Tiffin lists home cooks who prepare fresh meals for daily lunch, dinner and monthly plans. Browse kitchens below, compare menus and message the cook directly to arrange delivery or pickup.",
  },
  lahore: {
    displayName: "Lahore",
    title: "Tiffin Service in Lahore | Homemade Lunch | Smart Tiffin",
    description:
      "Looking for tiffin service in Lahore? Find homemade lunch, lunch box and monthly meal options from local home cooks. Compare menus and contact cooks.",
    intro:
      "Searching for a tiffin service in Lahore? Smart Tiffin helps you find home cooks offering fresh lunch, lunch boxes and monthly meal plans. Browse the kitchens below, compare menus and contact the cook directly to arrange delivery or pickup.",
  },
  islamabad: {
    displayName: "Islamabad",
    title: "Tiffin Service in Islamabad | Homemade Lunch | Smart Tiffin",
    description:
      "Find homemade tiffin service in Islamabad. Browse home kitchens in F-6, F-8 and nearby, compare menus and message cooks for daily lunch or monthly meals.",
    intro:
      "Searching for a tiffin service in Islamabad? Smart Tiffin lists home cooks who prepare fresh Pakistani, vegetarian and continental meals for daily lunch and monthly plans. Browse the kitchens below and message the cook to arrange delivery or pickup.",
  },
  rawalpindi: {
    displayName: "Rawalpindi",
    title: "Tiffin Service in Rawalpindi | Homemade Food | Smart Tiffin",
    description:
      "Find homemade food and tiffin service in Rawalpindi, including Bahria Town. Browse home kitchens, compare menus and message cooks for lunch or monthly plans.",
    intro:
      "Looking for homemade food or a tiffin service in Rawalpindi? Smart Tiffin lists home cooks offering fresh lunch, dinner and monthly meal plans. Browse the kitchens below and contact the cook directly.",
  },
  faisalabad: {
    displayName: "Faisalabad",
    title: "Tiffin Service in Faisalabad | Homemade Food | Smart Tiffin",
    description:
      "Find homemade food and tiffin service in Faisalabad. Browse local home kitchens, compare menus and message cooks for daily lunch or monthly meal plans.",
    intro:
      "Searching for homemade food or a tiffin service in Faisalabad? Smart Tiffin lists local home cooks who prepare fresh meals for lunch, dinner and monthly plans. Browse the kitchens below and message the cook to arrange your order.",
  },
};

const KARACHI_FAQS: FAQItem[] = [
  {
    question: "Is there a home tiffin service in Karachi?",
    answer:
      "Yes. Smart Tiffin lists home cooks in Karachi who offer daily tiffin, lunch and dinner. Open a kitchen, check the menu and message the cook to confirm your area.",
  },
  {
    question: "How much does a tiffin service cost in Karachi?",
    answer:
      "Each cook sets their own price, which depends on the menu, portion and distance. Message the cook for a current price.",
  },
  {
    question: "Can I get a monthly tiffin plan in Karachi?",
    answer:
      "Many cooks offer weekly or monthly arrangements. Agree the menu, number of days and payment with the cook before you begin.",
  },
  {
    question: "Do Karachi cooks deliver to offices?",
    answer:
      "Some do. Check each kitchen's delivery or pickup option, or message the cook with your office location.",
  },
  {
    question: "Is vegetarian tiffin available in Karachi?",
    answer:
      "Yes. Use the cuisine filter to show vegetarian kitchens, or ask any cook about meat-free options.",
  },
];

const LAHORE_FAQS: FAQItem[] = [
  {
    question: "Which is the best tiffin service in Lahore?",
    answer:
      "That depends on your area, budget and taste. Smart Tiffin lets you compare home kitchens, read their menus and ratings and message the cook, so you can choose the one that fits you.",
  },
  {
    question: "Can I get a lunch box service in Lahore for my office?",
    answer:
      "Yes. Look for cooks who offer daily lunch delivery, then message them with your office location and the number of meals you need.",
  },
  {
    question: "Is monthly tiffin available in Lahore?",
    answer:
      "Yes, many home cooks accept monthly arrangements. Agree the menu, days and payment before starting.",
  },
  {
    question: "Is there tiffin for hostel students in Lahore?",
    answer:
      "Yes. Several cooks serve students. Ask about student-friendly prices and group orders.",
  },
  {
    question: "How do I find affordable homemade food near Gulberg?",
    answer:
      "Open the Lahore kitchens above and filter by area. Message the cook for a current price and delivery range.",
  },
];

const ISLAMABAD_FAQS: FAQItem[] = [
  {
    question: "Is there a tiffin service in Islamabad that delivers to offices?",
    answer:
      "Some cooks do. Check each kitchen's delivery option, or message the cook with your office sector and the number of meals you need.",
  },
  {
    question: "Where can I find homemade food in F-6 or F-8?",
    answer:
      "Open the Islamabad kitchens above. Kitchens in F-6 Markaz and F-8 Markaz are listed with menus and contact options.",
  },
  {
    question: "Can I get monthly tiffin in Islamabad?",
    answer:
      "Yes. Many cooks offer monthly arrangements. Agree menu, days, delivery and payment with the cook.",
  },
  {
    question: "Is vegetarian tiffin available in Islamabad?",
    answer:
      "Yes. Several Islamabad kitchens list vegetarian meals. Use the cuisine filter or ask the cook.",
  },
  {
    question: "How is Smart Tiffin different from a food delivery app?",
    answer:
      "Smart Tiffin is a directory of home cooks. You choose a cook, see the menu and arrange everything directly, so the meals are regular home cooking rather than restaurant orders.",
  },
];

const RAWALPINDI_FAQS: FAQItem[] = [
  {
    question: "Is there a homemade tiffin service in Rawalpindi?",
    answer:
      "Yes. Smart Tiffin lists home cooks in Rawalpindi. Open a kitchen to see the menu and message the cook.",
  },
  {
    question: "Does Smart Tiffin cover Bahria Town?",
    answer:
      "Bahria Town kitchens are listed where cooks have joined. Check the kitchen cards above for the current areas.",
  },
  {
    question: "Can I get monthly tiffin in Rawalpindi?",
    answer: "Many cooks offer it. Agree the menu, days and payment before starting.",
  },
  {
    question: "Can I order from a cook in Islamabad while living in Rawalpindi?",
    answer: "Some cooks deliver across both cities. Message the cook to confirm.",
  },
];

const FAISALABAD_FAQS: FAQItem[] = [
  {
    question: "Is there tiffin service in Faisalabad?",
    answer:
      "Yes, Smart Tiffin lists home cooks in Faisalabad. Open a kitchen to see its menu and contact the cook.",
  },
  {
    question: "Can I get homemade lunch delivered in Faisalabad?",
    answer: "Some cooks deliver, others offer pickup. Check the kitchen page or message the cook.",
  },
  {
    question: "How do I list my kitchen in Faisalabad?",
    answer: "Open Become a Home Cook, create your profile and add your menu and service area.",
  },
  {
    question: "Can I get a monthly plan in Faisalabad?",
    answer: "Many cooks offer it. Agree the days, menu and payment before starting.",
  },
];

// Cities whose brief requires at least 2 live kitchens before the page is indexed.
const MIN_KITCHENS_FOR_INDEX: Record<string, number> = {
  multan: 2,
  rawalpindi: 2,
  faisalabad: 2,
};

function getDefaultFaqs(cityName: string, areas: string[]): FAQItem[] {
  const areaHint = areas.length > 0 ? ` Areas with listed kitchens currently include ${areas.join(", ")}.` : "";
  return [
    {
      question: `Is there a home tiffin service in ${cityName}?`,
      answer: `Yes. Smart Tiffin lists home cooks in ${cityName}.${areaHint} Open a kitchen, check the menu and message the cook to confirm delivery or pickup.`,
    },
    {
      question: `How much does a tiffin service cost in ${cityName}?`,
      answer: `Each cook sets their own price depending on the menu, portions and delivery distance. Message the cook directly for current pricing.`,
    },
    {
      question: `Can I get a monthly tiffin plan in ${cityName}?`,
      answer: `Many home cooks offer weekly or monthly arrangements. Confirm the menu cycle, number of days, delivery or pickup and payment directly with the cook.`,
    },
  ];
}

const OTHER_CITY_LINKS = [
  { slug: "karachi", name: "Karachi" },
  { slug: "lahore", name: "Lahore" },
  { slug: "islamabad", name: "Islamabad" },
  { slug: "rawalpindi", name: "Rawalpindi" },
  { slug: "faisalabad", name: "Faisalabad" },
];

type Props = { params: Promise<{ city: string }> };

// ── SSG: pre-render all supported city pages at build time ────────────────────
export function generateStaticParams() {
  return SITEMAP_CITIES.map((city) => ({ city }));
}

// ── ISR: update every 10 minutes in background ────────────────────────────────
export const revalidate = 600;

// ── Blocking kitchen fetch (no Suspense) — ensures Googlebot sees real content ─
async function fetchCityKitchens(cityName: string) {
  try {
    const result = await listKitchens({
      city: cityName,
      limit: 20,
      page: 1,
      sort: "boost",
      radiusKm: 10,
    });
    return result.kitchens || [];
  } catch {
    return [];
  }
}

function getCityMeta(cityKey: string) {
  const configured = CITY_SEO[cityKey];
  if (configured) return configured;
  const displayName = cityKey.charAt(0).toUpperCase() + cityKey.slice(1);
  return {
    displayName,
    title: `Tiffin Service in ${displayName} | Homemade Lunch | Smart Tiffin`,
    description: `Find homemade tiffin service in ${displayName}. Browse home kitchens, check menus and message cooks for daily lunch or monthly meals.`,
    intro: `Looking for a tiffin service in ${displayName}? Browse home kitchens on Smart Tiffin, compare menus and message the cook directly to arrange delivery or pickup.`,
  };
}

function isCityIndexable(cityKey: string, kitchenCount: number): boolean {
  return kitchenCount >= (MIN_KITCHENS_FOR_INDEX[cityKey] ?? 1);
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const cityKey = city.toLowerCase();
  const meta = getCityMeta(cityKey);
  const kitchens = await fetchCityKitchens(meta.displayName);
  const indexable = isCityIndexable(cityKey, kitchens.length);

  return {
    title: {
      absolute: meta.title,
    },
    description: meta.description,
    robots: {
      index: indexable,
      follow: true,
      googleBot: {
        index: indexable,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `${BASE_URL}/city/${cityKey}`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${BASE_URL}/city/${cityKey}`,
      siteName: "Smart Tiffin",
      locale: "en_PK",
      type: "website",
      images: [
        {
          url: `${BASE_URL}/api/og?city=${encodeURIComponent(meta.displayName)}`,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [`${BASE_URL}/api/og?city=${encodeURIComponent(meta.displayName)}`],
    },
  };
}

function extractLiveAreas(kitchens: Record<string, unknown>[]) {
  const areaMap = new Map<string, { name: string; slug: string | null; id: string }[]>();
  for (const k of kitchens) {
    const rawArea = typeof k.area === "string" ? k.area.trim() : "";
    if (!rawArea) continue;
    const list = areaMap.get(rawArea) ?? [];
    list.push({
      name: String(k.name),
      slug: (k.slug as string | null) ?? null,
      id: String(k.id),
    });
    areaMap.set(rawArea, list);
  }
  return areaMap;
}

function InternalCityLinks({ currentSlug }: { currentSlug: string }) {
  return (
    <section className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">
        Explore Other Cities &amp; Pages
      </h3>
      <div className="flex flex-wrap gap-2">
        {OTHER_CITY_LINKS.filter((c) => c.slug !== currentSlug).map((c) => (
          <Link
            key={c.slug}
            href={`/city/${c.slug}`}
            className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
          >
            Tiffin service in {c.name}
          </Link>
        ))}
        <Link
          href="/explore"
          className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
        >
          Explore home kitchens
        </Link>
        {[
          { href: "/monthly-tiffin-plans", label: "Monthly tiffin plans" },
          { href: "/office-lunch-delivery", label: "Office lunch delivery" },
          { href: "/tiffin-service-for-students", label: "Tiffin for students" },
        ].map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
          >
            {p.label}
          </Link>
        ))}
        <Link
          href="/become-a-cook"
          className="rounded-full px-4 py-1.5 text-sm font-medium bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 hover:bg-primary-100 transition-all"
        >
          Become a Home Cook
        </Link>
      </div>
    </section>
  );
}

function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map(({ question, answer }) => (
          <details
            key={question}
            className="group bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700"
          >
            <summary className="flex cursor-pointer items-center justify-between p-5 font-semibold text-neutral-900 dark:text-neutral-100 marker:content-none">
              {question}
              <span className="ml-4 flex-shrink-0 transition-transform group-open:-rotate-180">
                <svg className="h-5 w-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="px-5 pb-5 text-neutral-600 dark:text-neutral-400 leading-relaxed">{answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

// ── Karachi SEO Content (PDF 03) ─────────────────────────────────────────────
function KarachiSEOSection({
  areaMap,
  faqs,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  const liveAreas = Array.from(areaMap.keys());

  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Home Kitchens Serving Karachi
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Karachi is a city of long commutes and long working days, which is why so many people look for a dependable tiffin instead of eating out every day. The kitchens above are run by home cooks who cook in small batches and offer Pakistani meals, vegetarian dishes and fast-food favourites.
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Each kitchen page shows its area, cuisine and menu. Some cooks offer free delivery, others offer pickup. Message the cook to confirm whether they reach your neighbourhood.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Daily Lunch and Tiffin in Karachi
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            A daily tiffin works best when the cook is close to you, so the food arrives hot and on time. Choose a kitchen near your home or office, ask for the weekly menu and agree the delivery time before you start.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Daily lunch for office workers and professionals</li>
            <li>Dinner tiffin for bachelors and people living alone</li>
            <li>Light and vegetarian meals on request</li>
            <li>Trial meal first, then a regular arrangement</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Monthly Food Delivery in Karachi
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            If you want the same routine every month, ask the cook for a monthly plan. Typical points to agree: number of days, which meals, menu rotation, delivery or pickup, and how payment works. Prices are set by each cook.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Areas Covered
          </h2>
          {liveAreas.length > 0 ? (
            <div className="flex flex-wrap gap-2 mb-4">
              {liveAreas.map((area) => (
                <span
                  key={area}
                  className="inline-block rounded-full bg-primary-50 dark:bg-primary-900/20 px-3 py-1 text-sm font-medium text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800"
                >
                  {area}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Check the kitchen cards above for each cook&apos;s current service area in Karachi.
            </p>
          )}
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Cook in another part of Karachi? Add your kitchen and customers in your area can find you.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Why Choose Home-Cooked Tiffin in Karachi
          </h2>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Home-style taste that restaurant menus rarely match</li>
            <li>Local cooks who know the neighbourhood</li>
            <li>Flexible portions and spice levels</li>
            <li>Often more affordable than eating out every day</li>
          </ul>
        </section>

        <FAQAccordion faqs={faqs} />

        <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Browse Karachi Kitchens</h2>
          <p className="text-primary-100 mb-6">
            Browse Karachi kitchens now, or add your own kitchen if you cook in Karachi.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#city-kitchens"
              className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-all shadow-lg"
            >
              View Karachi Kitchens
            </a>
            <Link
              href="/become-a-cook"
              className="inline-block rounded-xl bg-transparent border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              Become a Home Cook
            </Link>
          </div>
        </section>

        <InternalCityLinks currentSlug="karachi" />
      </div>
    </article>
  );
}

// ── Lahore SEO Content (PDF 04) ──────────────────────────────────────────────
function LahoreSEOSection({
  areaMap,
  faqs,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  const areaEntries = Array.from(areaMap.entries());

  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Lunch Box and Daily Tiffin Service in Lahore
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Lahore workers and students often search for a reliable lunch service close to their office, university or hostel. Home cooks on Smart Tiffin prepare lunch each morning, usually in small batches, and some pack it in a lunch box ready for pickup or delivery.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Daily lunch box for office staff</li>
            <li>Fresh home-style meals for university students</li>
            <li>Customised menu and spice level on request</li>
            <li>Healthy and lighter options from cooks who offer them</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Monthly Food Delivery and Meal Subscriptions
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Instead of ordering every day, ask your cook about a monthly subscription. You agree the days, the menu cycle and the price, and the cook plans your meals ahead. This is the most popular choice for bachelors, hostel residents and office teams.
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Message the cook and ask for the number of days, meals per day, delivery or pickup and payment schedule.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Mess Service and Hostel Meals in Lahore
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Students who want a mess-style service can look for cooks near their hostel or university. Ask whether the cook can serve a group, because group orders from a shared hostel or flat often get a better arrangement.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Areas in Lahore
          </h2>
          {areaEntries.length > 0 ? (
            <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
              {areaEntries.map(([area, list]) => (
                <li key={area}>
                  <strong className="text-neutral-800 dark:text-neutral-200">{area}</strong> – lunch box and monthly meals from{" "}
                  {list.map((k, idx) => (
                    <span key={k.id}>
                      {idx > 0 && ", "}
                      <Link
                        href={`/kitchen/${k.slug ?? k.id}`}
                        className="text-primary-600 hover:underline dark:text-primary-400"
                      >
                        {k.name}
                      </Link>
                    </span>
                  ))}
                  .
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-neutral-600 dark:text-neutral-400">
              Check the Lahore kitchen cards above for each cook&apos;s current area. More Lahore areas are added as home cooks join.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Why Lahore Customers Choose Homemade Tiffin
          </h2>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Familiar home-style flavours</li>
            <li>Fresh food prepared each day, not reheated</li>
            <li>Affordable compared to daily restaurant or app orders</li>
            <li>Direct contact with the cook for changes and special requests</li>
          </ul>
        </section>

        <FAQAccordion faqs={faqs} />

        <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Browse or Cook in Lahore</h2>
          <p className="text-primary-100 mb-6">
            Cook in Lahore? Your neighbours are searching for exactly what you make.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#city-kitchens"
              className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-all shadow-lg"
            >
              View Lahore Kitchens
            </a>
            <Link
              href="/become-a-cook"
              className="inline-block rounded-xl bg-transparent border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              List My Kitchen
            </Link>
          </div>
        </section>

        <InternalCityLinks currentSlug="lahore" />
      </div>
    </article>
  );
}

// ── Islamabad SEO Content (PDF 05) ───────────────────────────────────────────
function IslamabadSEOSection({
  areaMap,
  faqs,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  const liveAreas = Array.from(areaMap.keys());

  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Home Kitchens in Islamabad
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Islamabad is full of students, government employees and professionals who live away from family. Home cooks here offer daily lunch, dinner and weekly or monthly arrangements, with menus that range from everyday daal-chawal and sabzi to biryani and continental dishes.
          </p>
          {liveAreas.length > 0 && (
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Kitchens currently listed include cooks in {liveAreas.join(", ")}.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Daily Lunch Delivery in Islamabad
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Choose a kitchen that is close to your office, university or house so the food arrives fresh. Many cooks offer pickup, and some deliver. Ask for the weekly menu and the cut-off time for same-day orders.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Lunch for offices, banks and government departments</li>
            <li>Student and hostel meals</li>
            <li>Dinner tiffin for bachelors</li>
            <li>Vegetarian options from selected cooks</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Monthly Meal Plans in Islamabad
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            A monthly plan removes the daily decision and often lowers the per-meal cost. Agree the menu, the number of days and the delivery method with the cook before you start.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Sectors and Areas Covered
          </h2>
          {liveAreas.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {liveAreas.map((area) => (
                <span
                  key={area}
                  className="inline-block rounded-full bg-primary-50 dark:bg-primary-900/20 px-3 py-1 text-sm font-medium text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800"
                >
                  {area}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-neutral-600 dark:text-neutral-400">
              Open any Islamabad kitchen card above to see its sector and service area.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Cook in Islamabad?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            If you cook homemade meals and live in Islamabad, list your kitchen so people in your sector can find you.
          </p>
        </section>

        <FAQAccordion faqs={faqs} />

        <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Explore Islamabad Home Kitchens</h2>
          <p className="text-primary-100 mb-6">
            Compare kitchens in Islamabad or list your own home kitchen.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#city-kitchens"
              className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-all shadow-lg"
            >
              View Islamabad Kitchens
            </a>
            <Link
              href="/become-a-cook"
              className="inline-block rounded-xl bg-transparent border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              List My Kitchen
            </Link>
          </div>
        </section>

        <InternalCityLinks currentSlug="islamabad" />
      </div>
    </article>
  );
}

function KitchenAreaList({
  areaMap,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
}) {
  const areaEntries = Array.from(areaMap.entries());
  if (areaEntries.length === 0) return null;
  return (
    <ul className="space-y-2 text-neutral-600 dark:text-neutral-400">
      {areaEntries.map(([area, list]) => (
        <li key={area}>
          <strong className="text-neutral-800 dark:text-neutral-200">{area}</strong>:{" "}
          {list.map((k, idx) => (
            <span key={k.id}>
              {idx > 0 && ", "}
              <Link href={`/kitchen/${k.slug ?? k.id}`} className="text-primary-600 hover:underline dark:text-primary-400">
                {k.name}
              </Link>
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}

function CityCta({ cityName }: { cityName: string }) {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
      <h2 className="text-2xl font-bold mb-2">Browse or Cook in {cityName}</h2>
      <p className="text-primary-100 mb-6">
        Browse {cityName} kitchens now, or list your own kitchen if you cook in {cityName}.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="#city-kitchens"
          className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-all shadow-lg"
        >
          View {cityName} Kitchens
        </a>
        <Link
          href="/become-a-cook"
          className="inline-block rounded-xl bg-transparent border border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
        >
          List My Kitchen
        </Link>
      </div>
    </section>
  );
}

const linkClass = "text-primary-600 hover:underline dark:text-primary-400";

// ── Rawalpindi SEO Content (PDF 06) ──────────────────────────────────────────
function RawalpindiSEOSection({
  areaMap,
  faqs,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Home Kitchens in Rawalpindi</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Rawalpindi is home to students, office workers and families who want regular home-style meals. Cooks listed here offer Pakistani dishes, continental meals and vegetarian options, with pickup or delivery arrangements agreed directly with you.
          </p>
          <KitchenAreaList areaMap={areaMap} />
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Daily Lunch and Tiffin</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Pick a cook close to your workplace or house, check the weekly menu and message them to confirm delivery range, price and start date.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Daily lunch for office workers</li>
            <li>Meals for students and bachelors</li>
            <li>Family-size home-style food on request</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Monthly Plans</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Cooks who offer monthly arrangements will tell you the number of meals, menu style and payment terms. See{" "}
            <Link href="/monthly-tiffin-plans" className={linkClass}>monthly tiffin plans</Link> for questions to ask.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Twin Cities Coverage</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Smart Tiffin also lists kitchens in Islamabad. Some cooks deliver across both cities; ask before you order. See{" "}
            <Link href="/city/islamabad" className={linkClass}>tiffin service in Islamabad</Link>.
          </p>
        </section>

        <FAQAccordion faqs={faqs} />

        <CityCta cityName="Rawalpindi" />

        <InternalCityLinks currentSlug="rawalpindi" />
      </div>
    </article>
  );
}

// ── Faisalabad SEO Content (PDF 07) ──────────────────────────────────────────
function FaisalabadSEOSection({
  areaMap,
  faqs,
}: {
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Home Kitchens in Faisalabad</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Home cooks in Faisalabad offer Pakistani, vegetarian and continental dishes, with pickup or delivery agreed directly with the customer.
          </p>
          <KitchenAreaList areaMap={areaMap} />
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Daily Lunch for Work and Study</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Students at local universities and people working in offices and businesses can use a daily tiffin instead of eating out. Ask the cook for the weekly menu, the delivery range and the cut-off time for orders.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-neutral-600 dark:text-neutral-400">
            <li>Lunch for offices and shops</li>
            <li>Student meals</li>
            <li>Dinner and family orders on request</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Monthly Meal Arrangements</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Ask cooks about monthly arrangements to keep meals regular and affordable. See{" "}
            <Link href="/monthly-tiffin-plans" className={linkClass}>monthly tiffin plans</Link> for a checklist.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Are You a Faisalabad Cook?</h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Faisalabad has room for more home kitchens. If you cook well,{" "}
            <Link href="/become-a-cook" className={linkClass}>list your kitchen</Link> and let customers in your area find you.
          </p>
        </section>

        <FAQAccordion faqs={faqs} />

        <CityCta cityName="Faisalabad" />

        <InternalCityLinks currentSlug="faisalabad" />
      </div>
    </article>
  );
}

// ── Generic Fallback for Other Active Cities (Multan, Peshawar, etc.) ───────
function GenericCitySEOSection({
  cityKey,
  cityName,
  areaMap,
  faqs,
}: {
  cityKey: string;
  cityName: string;
  areaMap: Map<string, { name: string; slug: string | null; id: string }[]>;
  faqs: FAQItem[];
}) {
  const liveAreas = Array.from(areaMap.keys());

  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Home Kitchens in {cityName}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Smart Tiffin lists independent home cooks in {cityName} offering daily lunch, dinner and weekly or monthly meal arrangements. Compare menus above and message the cook directly on WhatsApp to confirm pricing and delivery or pickup.
          </p>
        </section>

        {liveAreas.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Areas Covered in {cityName}
            </h2>
            <div className="flex flex-wrap gap-2">
              {liveAreas.map((area) => (
                <span
                  key={area}
                  className="inline-block rounded-full bg-primary-50 dark:bg-primary-900/20 px-3 py-1 text-sm font-medium text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800"
                >
                  {area}
                </span>
              ))}
            </div>
          </section>
        )}

        <FAQAccordion faqs={faqs} />

        <InternalCityLinks currentSlug={cityKey} />
      </div>
    </article>
  );
}

// ── Page Component ─────────────────────────────────────────────────────────────
export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const cityKey = city.toLowerCase();
  const meta = getCityMeta(cityKey);

  // Blocking SSR fetch — Googlebot sees real kitchen names in initial HTML
  const kitchens = (await fetchCityKitchens(meta.displayName)) as Record<string, unknown>[];
  const areaMap = extractLiveAreas(kitchens);
  const liveAreas = Array.from(areaMap.keys());

  const faqs =
    cityKey === "karachi"
      ? KARACHI_FAQS
      : cityKey === "lahore"
      ? LAHORE_FAQS
      : cityKey === "islamabad"
      ? ISLAMABAD_FAQS
      : cityKey === "rawalpindi"
      ? RAWALPINDI_FAQS
      : cityKey === "faisalabad"
      ? FAISALABAD_FAQS
      : getDefaultFaqs(meta.displayName, liveAreas);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Tiffin Service in ${meta.displayName}`,
    numberOfItems: kitchens.length,
    itemListElement: kitchens.map((k, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "LocalBusiness",
        name: String(k.name),
        url: `${BASE_URL}/kitchen/${(k.slug as string | null) ?? String(k.id)}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: (k.area as string | null) || meta.displayName,
          addressRegion: meta.displayName,
          addressCountry: "PK",
        },
      },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: `Tiffin Service in ${meta.displayName}`, url: `${BASE_URL}/city/${cityKey}` },
        ])}
      />
      {kitchens.length > 0 && (
        <>
          <JsonLd schema={itemListSchema} />
          <JsonLd schema={buildFAQSchema(faqs)} />
        </>
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
        <Link href="/" className="hover:text-primary-600 transition-colors">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-neutral-900 font-medium dark:text-neutral-100">
          Tiffin Service in {meta.displayName}
        </span>
      </nav>

      {/* Page Header (H1 + 2-sentence intro) */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">
          Tiffin Service in {meta.displayName}
        </h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
          {meta.intro}
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar initialCity={meta.displayName} compact />
      </div>

      {/* Live Kitchen Grid — Blocking SSR above the fold */}
      <div id="city-kitchens">
        {kitchens.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {kitchens.map((k) => (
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
        ) : (
          <div className="text-center py-16 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800">
            <span className="text-5xl block mb-4">🏙️</span>
            <h2 className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">
              Coming soon in {meta.displayName}
            </h2>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 mb-6">
              Coming soon — register as a cook in {meta.displayName} so local customers can find your kitchen.
            </p>
            <Link
              href="/become-a-cook"
              className="inline-block rounded-xl bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 transition-all"
            >
              Register as a Cook
            </Link>
          </div>
        )}
      </div>

      {/* City-specific SEO Sections (rendered only when kitchens exist) */}
      {kitchens.length > 0 &&
        (cityKey === "karachi" ? (
          <KarachiSEOSection areaMap={areaMap} faqs={faqs} />
        ) : cityKey === "lahore" ? (
          <LahoreSEOSection areaMap={areaMap} faqs={faqs} />
        ) : cityKey === "islamabad" ? (
          <IslamabadSEOSection areaMap={areaMap} faqs={faqs} />
        ) : cityKey === "rawalpindi" ? (
          <RawalpindiSEOSection areaMap={areaMap} faqs={faqs} />
        ) : cityKey === "faisalabad" ? (
          <FaisalabadSEOSection areaMap={areaMap} faqs={faqs} />
        ) : (
          <GenericCitySEOSection
            cityKey={cityKey}
            cityName={meta.displayName}
            areaMap={areaMap}
            faqs={faqs}
          />
        ))}
    </div>
  );
}
