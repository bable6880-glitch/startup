// Shared server-rendered building blocks for SEO landing pages.
// Pure presentational components — no client JS, so all copy is in the initial HTML.
import Link from "next/link";
import type { ReactNode } from "react";

export type FAQItem = { question: string; answer: string };

export const SEO_CITY_LINKS = [
  { slug: "karachi", name: "Karachi" },
  { slug: "lahore", name: "Lahore" },
  { slug: "islamabad", name: "Islamabad" },
  { slug: "rawalpindi", name: "Rawalpindi" },
  { slug: "faisalabad", name: "Faisalabad" },
] as const;

export const SERVICE_PAGE_LINKS = [
  { href: "/monthly-tiffin-plans", label: "Monthly tiffin plans" },
  { href: "/office-lunch-delivery", label: "Office lunch delivery" },
  { href: "/tiffin-service-for-students", label: "Tiffin for students" },
  { href: "/become-a-cook", label: "Become a Home Cook" },
] as const;

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
      <Link href="/" className="hover:text-primary-600 transition-colors">
        Home
      </Link>
      <span className="mx-2">/</span>
      <span className="text-neutral-900 font-medium dark:text-neutral-100">{current}</span>
    </nav>
  );
}

export function SeoSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">{heading}</h2>
      {children}
    </section>
  );
}

export function SeoParagraph({ children }: { children: ReactNode }) {
  return <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 last:mb-0">{children}</p>;
}

export function BulletList({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const className = `space-y-2 pl-5 text-neutral-600 dark:text-neutral-400 ${ordered ? "list-decimal" : "list-disc"}`;
  const children = items.map((item, idx) => <li key={idx}>{item}</li>);
  return ordered ? <ol className={className}>{children}</ol> : <ul className={className}>{children}</ul>;
}

export function CityLinkList({
  anchorPrefix,
  cities = SEO_CITY_LINKS.map((c) => c.slug),
}: {
  anchorPrefix: string;
  cities?: readonly string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {SEO_CITY_LINKS.filter((c) => cities.includes(c.slug)).map((c) => (
        <Link
          key={c.slug}
          href={`/city/${c.slug}`}
          className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
        >
          {anchorPrefix} {c.name}
        </Link>
      ))}
    </div>
  );
}

export function FAQList({ faqs }: { faqs: FAQItem[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">Frequently Asked Questions</h2>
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

export function RelatedPages({ currentHref }: { currentHref: string }) {
  return (
    <section className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
      <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-3">Related Pages</h2>
      <div className="flex flex-wrap gap-2">
        <Link
          href="/explore"
          className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
        >
          Explore home kitchens
        </Link>
        {SERVICE_PAGE_LINKS.filter((p) => p.href !== currentHref).map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-all"
          >
            {p.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CtaBanner({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
      <h2 className="text-2xl font-bold mb-2">{heading}</h2>
      <p className="text-primary-100 mb-6">{text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/explore"
          className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-all shadow-lg"
        >
          Browse Home Kitchens
        </Link>
      </div>
    </section>
  );
}
