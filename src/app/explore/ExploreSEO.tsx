import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFAQSchema } from "@/lib/seo/schemas";

const EXPLORE_FAQS = [
  {
    question: "How do I contact a home cook?",
    answer:
      "Open the kitchen page and use the WhatsApp button to message the cook directly about menu, price, delivery and start date.",
  },
  {
    question: "Are prices fixed on Smart Tiffin?",
    answer:
      "No. Each cook sets their own prices. Menus and plan details are shown on the kitchen page or shared by the cook when you message.",
  },
  {
    question: "Can I find vegetarian or biryani kitchens?",
    answer:
      "Yes. Use the cuisine filter to show vegetarian, biryani, BBQ, Pakistani, continental or fast-food kitchens.",
  },
  {
    question: "What if there is no kitchen in my area yet?",
    answer:
      "More cooks join regularly. Check your city page again soon, or share Smart Tiffin with a cook you know so they can list their kitchen.",
  },
];

const CITY_LINKS = [
  { name: "Karachi", href: "/city/karachi", label: "Tiffin service in Karachi" },
  { name: "Lahore", href: "/city/lahore", label: "Tiffin service in Lahore" },
  { name: "Islamabad", href: "/city/islamabad", label: "Tiffin service in Islamabad" },
  { name: "Rawalpindi", href: "/city/rawalpindi", label: "Tiffin service in Rawalpindi" },
  { name: "Faisalabad", href: "/city/faisalabad", label: "Tiffin service in Faisalabad" },
];

export default function ExploreSEO() {
  return (
    <article className="mt-16 pt-12 border-t border-neutral-200 dark:border-neutral-800">
      <JsonLd schema={buildFAQSchema(EXPLORE_FAQS)} />

      <div className="max-w-4xl mx-auto space-y-12 pb-16">
        {/* Find a Home Kitchen in Your City */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">
            Find a Home Kitchen in Your City
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Smart Tiffin lists independent home cooks who prepare fresh daily meals. Use the filters above to narrow by city and cuisine. Open a kitchen to see its menu, service area and how to contact the cook on WhatsApp.
          </p>
        </section>

        {/* Popular Ways People Use Smart Tiffin */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            Popular Ways People Use Smart Tiffin
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-5 border border-neutral-200/70 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Daily lunch and tiffin
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A regular lunch for work, university or home. Cooks prepare the meal each morning.
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-5 border border-neutral-200/70 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Monthly meal plans
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Agree a menu, delivery days and price once, then get meals all month.
              </p>
            </div>
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-5 border border-neutral-200/70 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                Student and hostel meals
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Mess-style meals at student-friendly prices from kitchens near campuses and hostels.
              </p>
            </div>
          </div>
        </section>

        {/* Browse Tiffin Service by City */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">
            Browse Tiffin Service by City
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            Karachi, Lahore, Islamabad, Rawalpindi and Faisalabad each have their own page with local kitchens and area information.
          </p>
          <div className="flex flex-wrap gap-2">
            {CITY_LINKS.map((city) => (
              <Link
                key={city.href}
                href={city.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
              >
                {city.label}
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

        {/* How to Choose the Right Home Kitchen */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            How to Choose the Right Home Kitchen
          </h2>
          <ul className="space-y-2.5 text-neutral-600 dark:text-neutral-400 list-disc pl-5">
            <li>Check that the cook delivers to or near your area.</li>
            <li>Read the menu and ask about a trial meal or a few days before a monthly plan.</li>
            <li>Confirm price, number of meals, delivery time and payment method before you start.</li>
            <li>Ask about dietary needs, such as vegetarian meals or less spice.</li>
            <li>Read customer reviews where available.</li>
          </ul>
        </section>

        {/* Frequently Asked Questions */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {EXPLORE_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700"
              >
                <summary className="flex cursor-pointer items-center justify-between p-5 font-semibold text-neutral-900 dark:text-neutral-100 marker:content-none">
                  {faq.question}
                  <span className="ml-4 flex-shrink-0 transition-transform group-open:-rotate-180">
                    <svg className="h-5 w-5 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-5 pb-5 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
