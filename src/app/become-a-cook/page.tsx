import { Metadata } from 'next'
import Link from 'next/link'
import BecomeACookClient from './BecomeACookClient'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  BulletList,
  FAQList,
  RelatedPages,
  SeoParagraph,
  SeoSection,
  type FAQItem,
} from '@/components/seo/SeoContent'
import { buildBreadcrumbSchema, buildFAQSchema } from '@/lib/seo/schemas'
import { BASE_URL } from '@/config/site'
import { isFreeModeActive, freeModeEndDateLabel } from '@/config/free-mode'

// SEO brief: Page 8 — Become a Home Cook
const PATH = '/become-a-cook'
const URL = `${BASE_URL}${PATH}`
const TITLE = 'Start a Tiffin Business from Home | Smart Tiffin'
const DESCRIPTION =
  'Turn your cooking into income. List your home kitchen on Smart Tiffin, share your menu and reach customers who want homemade tiffin and daily lunch.'
const H1 = 'Become a Home Cook: Start a Tiffin Business from Home'

// Re-check daily so the "Is it free?" answer follows the free-mode end date.
export const revalidate = 86400

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Smart Tiffin',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: `${BASE_URL}/api/og`, width: 1200, height: 630, alt: H1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${BASE_URL}/api/og`],
  },
}

function getFaqs(): FAQItem[] {
  const freeAnswer = isFreeModeActive()
    ? `Yes. Listing your kitchen is free until ${freeModeEndDateLabel()}. After that, paid plans are available for cooks.`
    : 'Smart Tiffin offers paid plans for cooks. You can see current prices and what each plan includes after you register your kitchen.'

  return [
    { question: 'Is it free to list my kitchen?', answer: freeAnswer },
    {
      question: 'Can I start a tiffin business from home in Pakistan?',
      answer:
        'Yes, many people start with a few regular customers from their own kitchen. Check any local food-safety or licensing requirements that apply in your city.',
    },
    {
      question: 'Do I need a license?',
      answer:
        'Requirements depend on your city and the scale of your business. Check with your local food authority.',
    },
    {
      question: 'How do customers pay me?',
      answer: 'You agree payment directly with each customer.',
    },
    {
      question: 'Which cities can I list in?',
      answer: 'Karachi, Lahore, Islamabad, Rawalpindi and Faisalabad. More cities open as cooks join.',
    },
  ]
}

export default function BecomeACookPage() {
  const faqs = getFaqs()

  return (
    <>
      <JsonLd
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: H1,
          description: DESCRIPTION,
          url: URL,
        }}
      />
      <JsonLd schema={buildFAQSchema(faqs)} />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Become a Home Cook', url: URL },
        ])}
      />

      <header className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8 text-center">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500 dark:text-neutral-400 text-left">
          <Link href="/" className="hover:text-primary-600 transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-900 font-medium dark:text-neutral-100">Become a Home Cook</span>
        </nav>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-4xl">{H1}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto">
          If your family loves your cooking, other people will too. Smart Tiffin helps home cooks reach customers in
          their city who are searching for tiffin, daily lunch and homemade meals. List your kitchen, show your menu
          and let customers contact you directly.
        </p>
      </header>

      {/* Existing sign-up flow — unchanged */}
      <BecomeACookClient />

      <article className="mx-auto max-w-4xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="space-y-12 pt-12 border-t border-neutral-200 dark:border-neutral-800">
          <SeoSection heading="Who Can List a Kitchen">
            <BulletList
              items={[
                'Home cooks who already prepare daily or monthly tiffin',
                'Women and men who want to start a home-based food business',
                'Small kitchens that specialise in biryani, BBQ, vegetarian or Pakistani food',
                'Cooks who want to serve students, offices or families in their area',
              ]}
            />
          </SeoSection>

          <SeoSection heading="How It Works">
            <BulletList
              ordered
              items={[
                'Create your cook profile with your kitchen name, city and area.',
                'Add your menu, photos, prices and service type (delivery or pickup).',
                'Customers in your area find you and message you on WhatsApp.',
                'You agree the order and deliver or hand over the food.',
              ]}
            />
          </SeoSection>

          <SeoSection heading="What You Control">
            <BulletList
              items={[
                'Your menu, portions and prices',
                'How many customers you take',
                'Your delivery range',
                'Your working days and timings',
              ]}
            />
          </SeoSection>

          <SeoSection heading="Tips for a Good Kitchen Profile">
            <BulletList
              items={[
                'Use clear photos of real dishes in natural light.',
                "Write the exact areas you serve, for example 'F-8 and F-6'.",
                'List daily lunch, dinner and monthly options separately.',
                'Answer WhatsApp messages quickly; response time decides who gets the order.',
                'Ask satisfied customers to leave a review.',
              ]}
            />
          </SeoSection>

          <FAQList faqs={faqs} />

          <RelatedPages currentHref={PATH} />
        </div>
      </article>
    </>
  )
}
