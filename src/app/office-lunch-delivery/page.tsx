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

// SEO brief: Page 10 — Office Lunch Delivery
const PATH = "/office-lunch-delivery";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Office Lunch Delivery Service | Homemade Tiffin | Smart Tiffin";
const DESCRIPTION =
  "Daily office lunch delivery from local home cooks. Find homemade tiffin for staff and teams, compare menus and ask cooks for a corporate quote.";
const H1 = "Office Lunch Delivery and Tiffin Service in Pakistan";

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

// NOTE: The brief's FAQ refers to a quote form. Until that form exists, answers
// point users to messaging cooks directly so the page never promises a missing feature.
const FAQS: FAQItem[] = [
  {
    question: "How can I find a cheap office lunch delivery service?",
    answer:
      "Compare several home kitchens on Smart Tiffin, ask each cook for a daily and a monthly price, and start with a trial week. Monthly arrangements are usually cheaper per meal than daily orders.",
  },
  {
    question: "Can I order lunch for my whole team?",
    answer:
      "Yes. Message the cook with the number of meals and delivery time. Smaller kitchens may have a limit, so confirm capacity first.",
  },
  {
    question: "Do cooks offer corporate accounts or invoices?",
    answer: "This depends on the cook. Ask before you commit, and agree the billing terms in writing.",
  },
  {
    question: "Can I get a quote for office lunch?",
    answer:
      "Yes. Message cooks in your city with your area, number of meals and delivery time, and they can reply with a price.",
  },
  {
    question: "Is the food prepared fresh every day?",
    answer:
      "Home cooks prepare meals in small batches each day, but you should confirm preparation and delivery times with the cook.",
  },
];

export default function OfficeLunchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        schema={buildServiceSchema({
          name: H1,
          serviceType: "Office lunch delivery",
          description: DESCRIPTION,
          url: URL,
        })}
      />
      <JsonLd schema={buildFAQSchema(FAQS)} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "Office Lunch Delivery", url: URL },
        ])}
      />

      <Breadcrumb current="Office Lunch Delivery" />

      <header className="mb-12">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">{H1}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Tired of ordering the same restaurant lunch every day? Smart Tiffin helps you find home cooks who deliver
          fresh homemade lunch to offices. Compare menus, ask for a quote for your team, and set up a daily or
          monthly arrangement.
        </p>
      </header>

      <div className="space-y-12">
        <SeoSection heading="Daily Lunch for Offices and Teams">
          <SeoParagraph>
            Home cooks on Smart Tiffin prepare lunch each morning and can deliver it to your workplace or let you
            pick it up. A cook can serve a single employee or a small team, and many will adjust spice level and
            portion size when you ask.
          </SeoParagraph>
          <BulletList
            items={[
              "Lunch for corporate offices, private companies and start-ups",
              "Banks, schools, universities and government offices",
              "Co-working spaces and remote teams",
              "Weekly or monthly arrangements for regular staff lunch",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Why Offices Choose Homemade Lunch">
          <BulletList
            items={[
              "Home-style meals instead of fast food",
              "Predictable daily routine for staff",
              "Often lower cost than ordering from restaurants every day",
              "Direct contact with the cook for changes, so no call-centre waiting",
            ]}
          />
        </SeoSection>

        <SeoSection heading="How to Set Up Office Lunch">
          <BulletList
            ordered
            items={[
              "Choose your city and find kitchens that serve your area.",
              "Check menus and message the cook with your office location, number of meals and delivery time.",
              "Agree price, days, menu cycle and payment method.",
              "Start with a trial week, then move to a monthly arrangement if it suits your team.",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Questions to Ask Before You Start">
          <BulletList
            items={[
              "How many meals can you prepare each day?",
              "What time can you deliver?",
              "Do you cover my area and building?",
              "Can you rotate the menu weekly?",
              "What happens when you are unavailable?",
              "How do you want to be paid?",
            ]}
          />
        </SeoSection>

        <SeoSection heading="Office Lunch by City">
          <CityLinkList anchorPrefix="Office lunch in" cities={["karachi", "lahore", "islamabad", "rawalpindi"]} />
        </SeoSection>

        <FAQList faqs={FAQS} />

        <CtaBanner
          heading="Find Office Lunch Near You"
          text="Browse home kitchens in your city and message the cook with your team size and delivery time."
        />

        <RelatedPages currentHref={PATH} />
      </div>
    </div>
  );
}
