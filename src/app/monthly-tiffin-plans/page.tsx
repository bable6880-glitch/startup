import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Breadcrumb,
  BulletList,
  CityLinkList,
  CtaBanner,
  FAQList,
  RelatedPages,
  SeoParagraph,
  SeoSection,
  type FAQItem,
} from "@/components/seo/SeoContent";
import { buildBreadcrumbSchema, buildFAQSchema, buildServiceSchema } from "@/lib/seo/schemas";
import { BASE_URL } from "@/config/site";

// SEO brief: Page 11 — Monthly Tiffin Plans and Prices
const PATH = "/monthly-tiffin-plans";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Monthly Tiffin Service & Price Guide | Smart Tiffin";
const DESCRIPTION =
  "Compare monthly tiffin and lunch plans from home cooks. See what a plan includes, a price guide and what to ask. Contact cooks directly.";
const H1 = "Monthly Tiffin Service and Meal Plans in Pakistan";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Smart Tiffin",
    locale: "en_PK",
    type: "website",
    images: [{ url: `${BASE_URL}/api/og`, width: 1200, height: 630, alt: H1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${BASE_URL}/api/og`],
  },
};

const FAQS: FAQItem[] = [
  {
    question: "How much does a monthly tiffin service cost in Pakistan?",
    answer:
      "Each cook sets their own price, depending on menu, portion and distance. See the price guide above for what affects the price, then message cooks for exact quotes.",
  },
  {
    question: "Can I get a monthly lunch service for 20 or 26 days?",
    answer: "Many cooks offer fixed-day plans. Ask the cook which options they have.",
  },
  {
    question: "Can I pause or change my monthly plan?",
    answer: "This depends on the cook. Ask before you start and agree it in writing on WhatsApp.",
  },
  {
    question: "Do I pay before or after the month?",
    answer: "Most cooks ask for payment at the start of the month. Confirm the payment terms with the cook.",
  },
  {
    question: "Can I try a tiffin before buying a monthly plan?",
    answer: "Many cooks offer a trial meal or a trial week. Ask when you message them.",
  },
];

export default function MonthlyTiffinPlansPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        schema={buildServiceSchema({
          name: H1,
          serviceType: "Monthly tiffin and meal plan",
          description: DESCRIPTION,
          url: URL,
        })}
      />
      <JsonLd schema={buildFAQSchema(FAQS)} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Monthly Tiffin Plans", url: URL },
        ])}
      />

      <Breadcrumb current="Monthly Tiffin Plans" />

      <header className="mb-12">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">{H1}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
          A monthly tiffin plan gives you home-cooked meals every working day without ordering each time. Browse
          cooks who offer monthly lunch or dinner plans, compare what each plan includes and contact the cook to
          confirm price and delivery.
        </p>
      </header>

      <div className="space-y-12">
        <SeoSection heading="What a Monthly Tiffin Plan Usually Includes">
          <BulletList
            items={[
              "Number of days (for example 20 or 26 days, depending on the cook)",
              "Meals per day: lunch, dinner, or both",
              "A weekly rotating menu or a fixed menu",
              "Delivery or pickup and the delivery time",
              "Payment schedule, usually before the month starts",
            ]}
          />
        </SeoSection>

        {/*
          Price-range table intentionally omitted: the brief requires real cook data
          (min / median / max monthly price with a "last updated" date). Add the table
          here once that data is available, and refresh it every quarter.
        */}
        <SeoSection heading="Tiffin Price Guide">
          <SeoParagraph>
            Prices differ by city, area, menu and portion size. Each cook sets their own rates. Always confirm the
            current price with the cook.
          </SeoParagraph>
          <SeoParagraph>What usually affects the monthly price:</SeoParagraph>
          <BulletList
            items={[
              "Plan type: lunch only, dinner only, or lunch and dinner",
              "Number of days in the plan, for example 20 or 26",
              "Menu and portion size",
              "Delivery distance, or pickup instead of delivery",
            ]}
          />
        </SeoSection>

        <SeoSection heading="How to Choose a Monthly Plan">
          <BulletList
            items={[
              "Start with a trial week to check taste and timing.",
              "Ask for the menu for two weeks ahead.",
              "Check the delivery range and time.",
              "Ask what happens on holidays or when you want to pause.",
              "Agree payment terms in a WhatsApp message so both sides have a record.",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Monthly Plans by City">
          <CityLinkList anchorPrefix="Monthly tiffin in" />
        </SeoSection>

        <FAQList faqs={FAQS} />

        <CtaBanner
          heading="Compare Monthly Tiffin Plans"
          text="Browse home kitchens in your city and ask cooks about their monthly lunch and dinner plans."
        />

        <RelatedPages currentHref={PATH} />
      </div>
    </div>
  );
}
