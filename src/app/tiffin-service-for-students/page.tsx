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

// SEO brief: Page 9 — Tiffin for Students
const PATH = "/tiffin-service-for-students";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Tiffin for Hostel Students | Mess Food | Smart Tiffin";
const DESCRIPTION =
  "Affordable homemade tiffin and mess-style meals for hostel and university students in Pakistan. Find home cooks near you and message them directly.";
const H1 = "Tiffin Service for Students and Hostels";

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
    question: "Is there a tiffin service for hostel students?",
    answer:
      "Yes. Several home cooks on Smart Tiffin serve students. Message the cook to confirm they deliver to your hostel and ask about student prices.",
  },
  {
    question: "How does a home mess service work?",
    answer:
      "You agree a menu, number of meals and monthly price with the cook, then the cook delivers or you collect each day.",
  },
  {
    question: "What is the cheapest way to eat homemade food as a student?",
    answer: "Monthly plans and group orders with roommates usually have the lowest cost per meal.",
  },
  {
    question: "Can I get tiffin near my university?",
    answer:
      "Browse the kitchens in your city and choose one near your campus. Message them to check the delivery range.",
  },
  {
    question: "Can I change my menu?",
    answer: "Many cooks adjust spice and portions on request. Ask the cook before you start.",
  },
];

export default function StudentTiffinPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        schema={buildServiceSchema({
          name: H1,
          serviceType: "Tiffin and mess service for students",
          description: DESCRIPTION,
          url: URL,
        })}
      />
      <JsonLd schema={buildFAQSchema(FAQS)} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: H1, url: URL },
        ])}
      />

      <Breadcrumb current={H1} />

      <header className="mb-12">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">{H1}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Living in a hostel or shared flat makes regular food hard to find. Smart Tiffin helps students discover
          home cooks who prepare affordable lunch and dinner, with mess-style monthly options and delivery or pickup
          near campus.
        </p>
      </header>

      <div className="space-y-12">
        <SeoSection heading="Mess-Style Meals from Home Kitchens">
          <SeoParagraph>
            Traditional hostel messes serve the same menu to everyone. A home cook offers more choice: you can
            discuss the menu, spice level and portion, and many cooks give a lower price when several students order
            together.
          </SeoParagraph>
        </SeoSection>

        <SeoSection heading="What Students Can Find">
          <BulletList
            items={[
              "Daily lunch and dinner tiffin",
              "Monthly student meal packages",
              "Mess service for groups sharing a flat or hostel",
              "Homemade food close to your university",
              "Vegetarian options",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Tips to Save Money">
          <BulletList
            items={[
              "Order together with roommates and ask for a group price.",
              "Ask for a monthly plan instead of daily orders.",
              "Choose a cook who is close to your hostel to avoid delivery costs.",
              "Try a few days first, then commit to the month.",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Student Tiffin by City">
          <CityLinkList anchorPrefix="Student tiffin in" />
        </SeoSection>

        <FAQList faqs={FAQS} />

        <CtaBanner
          heading="Find a Home Cook Near Your Campus"
          text="Browse home kitchens in your city and message the cook about student prices and group orders."
        />

        <RelatedPages currentHref={PATH} />
      </div>
    </div>
  );
}
