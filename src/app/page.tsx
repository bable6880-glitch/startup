import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";
import PlatformReviewWidget from "@/components/reviews/PlatformReviewWidget";
import { FeaturedKitchens } from "@/components/home/FeaturedKitchens";
import HomepageDynamicStats from "@/components/home/HomepageDynamicStats";
import CityCards from "@/components/home/CityCards";
import SeoImageSection from "@/components/home/SeoImageSection";
import Image from "next/image";
import { HeroBackground } from "@/components/home/LandingBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFAQSchema } from "@/lib/seo/schemas";

// ── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'Homemade Food & Tiffin Service in Pakistan | Smart Tiffin',
  description: 'Find fresh homemade food, daily tiffin, lunch box services and affordable meal plans in Pakistan. Discover trusted home cooks in Lahore, Karachi, Islamabad & Rawalpindi.',
  authors: [{ name: 'Smart Tiffin' }],
  creator: 'Smart Tiffin',
  publisher: 'Smart Tiffin',
  keywords: [
    'tiffin service near me',
    'homemade food delivery Pakistan',
    'tiffin service Lahore',
    'tiffin service Karachi',
    'tiffin service Islamabad',
    'tiffin service Rawalpindi',
    'ghar ka khana delivery',
    'daily lunch delivery',
    'lunch box service',
    'monthly meal plans Pakistan',
    'home cooked food near me',
    'office tiffin service',
    'student tiffin service',
    'home food delivery Pakistan',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://smarttiffinfood.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://smarttiffinfood.vercel.app',
    siteName: 'Smart Tiffin',
    title: 'Homemade Food & Tiffin Service in Pakistan | Smart Tiffin',
    description: 'Find fresh homemade food, daily tiffin, lunch box services and affordable meal plans in Pakistan. Discover trusted home cooks in Lahore, Karachi, Islamabad & Rawalpindi.',
    images: [
      {
        url: 'https://smarttiffinfood.vercel.app/api/og',
        width: 1200,
        height: 630,
        alt: 'Smart Tiffin – Homemade Food & Tiffin Service in Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Homemade Food & Tiffin Service in Pakistan | Smart Tiffin',
    description: 'Find fresh homemade food, daily tiffin, lunch box services and affordable meal plans in Pakistan.',
    images: ['https://smarttiffinfood.vercel.app/api/og'],
  },
};

// ── Why Choose Smart Tiffin feature cards ────────────────────────────────────
const WHY_CHOOSE = [
  {
    icon: '🏠',
    title: 'Real Homemade Food',
    desc: 'Discover meals prepared by local home cooks and kitchens. Enjoy the familiar taste and comfort of traditional ghar ka khana.',
  },
  {
    icon: '💰',
    title: 'Affordable Daily Meals',
    desc: 'Eating homemade food every day doesn\'t have to be expensive. Explore different kitchens and meal options to find food that fits your budget.',
  },
  {
    icon: '🍱',
    title: 'Daily Tiffin & Lunch',
    desc: 'Need lunch every working day? Find cooks offering daily tiffin, lunch boxes, and regular meal services for offices, hostels, homes, and workplaces.',
  },
  {
    icon: '📅',
    title: 'Weekly & Monthly Meal Plans',
    desc: 'Looking for a regular food solution? Explore providers offering weekly or monthly meal arrangements so you don\'t have to search for lunch every day.',
  },
  {
    icon: '📍',
    title: 'Local Home Kitchens',
    desc: 'Find food providers in your city and neighbourhood instead of relying only on large restaurants and commercial food delivery platforms.',
  },
  {
    icon: '💬',
    title: 'Connect Directly',
    desc: 'Smart Tiffin helps customers connect directly with home cooks to discuss menus, meal requirements, availability, delivery, and pickup.',
  },
];

// ── How It Works steps ───────────────────────────────────────────────────────
const HOW_IT_WORKS = [
  { step: '1', title: 'Search Your City', desc: 'Select your city and explore home cooks and food providers available in your area.' },
  { step: '2', title: 'Explore Kitchens', desc: 'Browse different kitchens and discover their menus, food categories, meal options, and services.' },
  { step: '3', title: 'Compare Your Options', desc: 'Choose the food provider that best matches your preferred meals, budget, location, and schedule.' },
  { step: '4', title: 'Contact the Cook', desc: 'Connect directly with the home cook to discuss your order, delivery, pickup, menu, or meal plan.' },
  { step: '5', title: 'Enjoy Homemade Food', desc: 'Get convenient access to freshly prepared meals without having to cook every day.' },
];

// ── Who Is Smart Tiffin For ──────────────────────────────────────────────────
const WHO_FOR = [
  { icon: '🎓', title: 'Students', desc: 'Affordable homemade meals for students living in hostels, universities, and shared accommodation.' },
  { icon: '💼', title: 'Office Workers', desc: 'Daily lunch and tiffin options for professionals who need convenient meals during working hours.' },
  { icon: '🧑‍💻', title: 'Remote Workers', desc: 'Home-cooked lunch and dinner options delivered to your home workspace.' },
  { icon: '🏠', title: 'Families', desc: 'Convenient homemade meal solutions for households that occasionally or regularly need prepared food.' },
  { icon: '👨‍💼', title: 'Bachelors', desc: 'Ghar ka khana for people living away from their families and looking for regular homemade meals.' },
  { icon: '👵', title: 'Seniors', desc: 'Convenient access to home-style food without needing to prepare every meal themselves.' },
];

// ── Meal Types ───────────────────────────────────────────────────────────────
const MEAL_TYPES = [
  { title: 'Pakistani Food', desc: 'Traditional Pakistani dishes and everyday meals prepared by local home cooks.' },
  { title: 'Biryani & BBQ', desc: 'Popular favourites such as biryani, BBQ, and other Pakistani specialities.' },
  { title: 'Vegetarian Meals', desc: 'Homemade vegetarian meals for customers who prefer meat-free food.' },
  { title: 'Continental Food', desc: 'Continental dishes and different meal styles from experienced home cooks.' },
  { title: 'Daily Lunch', desc: 'Practical lunch options for offices, universities, hostels, and homes.' },
  { title: 'Monthly Meal Plans', desc: 'Recurring or monthly meal options for a regular, stress-free food arrangement.' },
];

// ── City Data ─────────────────────────────────────────────────────────────────
const CITIES = [
  {
    name: 'Lahore',
    slug: 'lahore',
    desc: 'Looking for a tiffin service in Lahore or homemade food delivery? Explore local kitchens and discover daily lunch, monthly meal plans, lunch boxes, and home-cooked meals available in different areas of Lahore.',
  },
  {
    name: 'Karachi',
    slug: 'karachi',
    desc: 'Find tiffin service in Karachi, homemade food, daily meals, and local home kitchens. Explore available providers and find a meal option that works for your routine.',
  },
  {
    name: 'Islamabad',
    slug: 'islamabad',
    desc: 'Searching for tiffin service in Islamabad? Discover local home cooks offering Pakistani food, vegetarian meals, lunch services, and regular meal arrangements.',
  },
  {
    name: 'Rawalpindi',
    slug: 'rawalpindi',
    desc: 'Find homemade food and tiffin services in Rawalpindi. Explore local cooks and discover convenient options for daily meals and lunch delivery.',
  },
  {
    name: 'Faisalabad',
    slug: 'faisalabad',
    desc: 'Discover home kitchens and food providers in Faisalabad offering homemade meals and convenient food options for local customers.',
  },
];

// ── FAQs ─────────────────────────────────────────────────────────────────────
const HOME_FAQS = [
  {
    q: 'What is Smart Tiffin?',
    a: 'Smart Tiffin is a platform that helps customers discover local home cooks and homemade food providers offering tiffin, lunch, meal plans, and home-cooked food across Pakistan.',
  },
  {
    q: 'Does Smart Tiffin provide the food itself?',
    a: 'Smart Tiffin connects customers with independent home cooks and food providers. Individual cooks are responsible for preparing their meals and arranging the available delivery or pickup options.',
  },
  {
    q: 'Can I find a tiffin service near me?',
    a: 'Yes. You can explore available kitchens by city and discover home cooks offering tiffin and homemade meals in supported areas including Lahore, Karachi, Islamabad, Rawalpindi, and Faisalabad.',
  },
  {
    q: 'Is Smart Tiffin available in Pakistan?',
    a: 'Smart Tiffin is designed to connect customers with home kitchens and food providers across Pakistani cities, with availability depending on the kitchens currently listed on the platform.',
  },
  {
    q: 'Can students use Smart Tiffin?',
    a: 'Yes. Students can use Smart Tiffin to discover affordable homemade food, daily tiffin, lunch boxes, and regular meal options. Finding affordable and reliable food can be difficult when you\'re busy with classes, assignments, and exams — Smart Tiffin makes it easier to find local options.',
  },
  {
    q: 'Can I find monthly food delivery?',
    a: 'Yes. Some home cooks may offer recurring or monthly meal arrangements. You can contact individual providers to confirm their current packages, prices, menus, and availability. Monthly meal subscriptions eliminate the need to place food orders every day and help customers maintain a consistent meal schedule.',
  },
  {
    q: 'Can office workers order lunch?',
    a: 'Yes. Smart Tiffin helps office workers discover local providers offering lunch boxes, daily tiffin, and homemade lunch services. A dependable lunch arrangement can save time, reduce the need for expensive restaurant meals, and give you access to freshly prepared food during your working day.',
  },
  {
    q: 'How do I become a home cook?',
    a: 'If you prepare homemade food and want to offer it to customers, you can use the Become a Cook option on Smart Tiffin to create your kitchen profile, add your menu, showcase your meals, and connect with customers looking for homemade food.',
  },
];

export const revalidate = 3600;

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function HomePage() {
  return (
    <div className="flex flex-col">
      {/* FAQ Structured Data — unique to home page */}
      <JsonLd schema={buildFAQSchema(HOME_FAQS.map(f => ({ question: f.q, answer: f.a })))} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" aria-label="Hero">
        <HeroBackground />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full bg-primary-100/80 px-4 py-1.5 text-sm font-medium text-primary-700 mb-6 animate-fade-in dark:bg-primary-900/40 dark:text-primary-300">
              🍱 Pakistan&apos;s #1 Home Food Platform
            </span>

            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl animate-slide-up dark:text-neutral-50 leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 animate-gradient-x bg-[length:200%_auto]">
                Homemade Food &amp; Tiffin Service in Pakistan
              </span>
            </h1>

            <p className="mt-4 text-xl font-semibold text-neutral-700 dark:text-neutral-300 animate-slide-up" style={{ animationDelay: '0.05s' }}>
              Fresh Ghar Ka Khana, Delivered to Your Door
            </p>

            <div className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto animate-slide-up dark:text-neutral-300 space-y-4 text-left sm:text-center" style={{ animationDelay: '0.1s' }}>
              <p>
                Looking for a <strong>tiffin service near you</strong>, fresh homemade food, or an affordable daily lunch delivery? Smart Tiffin helps you discover trusted home cooks and local kitchens offering <strong>fresh, home-cooked meals</strong> for students, professionals, bachelors, families, and anyone who wants the taste of ghar ka khana without cooking every day.
              </p>
              <p>
                Find <strong>daily tiffin services, homemade food delivery, lunch box services, monthly meal plans, and home-cooked meals</strong> in cities across Pakistan. Browse available kitchens, compare menus and meal options, and connect directly with local food providers.
              </p>
            </div>

            {/* Search Bar */}
            <div className="mt-10 animate-slide-up relative z-[60]" style={{ animationDelay: '0.2s' }}>
              <Suspense fallback={<div className="h-14 w-full max-w-2xl mx-auto bg-white/50 rounded-full animate-pulse" />}>
                <SearchBar />
              </Suspense>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap gap-3 justify-center animate-slide-up" style={{ animationDelay: '0.25s' }}>
              <Link
                href="/explore"
                id="hero-find-tiffin-cta"
                className="inline-block rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary-700 transition-all active:scale-95"
              >
                Find Your Tiffin →
              </Link>
              <Link
                href="/become-a-cook"
                id="hero-become-cook-cta"
                className="inline-block rounded-xl bg-white border border-primary-200 px-6 py-3 text-sm font-bold text-primary-600 shadow hover:border-primary-400 transition-all active:scale-95 dark:bg-neutral-800 dark:border-neutral-700 dark:text-primary-400"
              >
                Become a Home Cook →
              </Link>
            </div>

            {/* Quick Stats — Live from DB */}
            <Suspense fallback={
              <div className="mt-10 flex flex-wrap justify-center gap-8 text-center">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="min-w-[80px]">
                    <div className="mx-auto h-7 w-16 rounded-lg bg-primary-200/50 animate-pulse dark:bg-primary-800/30 mb-1" />
                    <div className="mx-auto h-4 w-20 rounded bg-neutral-200 animate-pulse dark:bg-neutral-700" />
                  </div>
                ))}
              </div>
            }>
              <HomepageDynamicStats />
            </Suspense>
          </div>
        </div>
      </section>

      {/* ── Find the Best Tiffin Service Near You ────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-label="Tiffin service search">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
            Find the Best Tiffin Service Near You
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Everyone deserves access to fresh, affordable, and comforting food. Whether you need a <strong>daily lunch for the office, tiffin for hostel life, monthly food delivery, homemade meals for your family, or regular ghar ka khana</strong>, Smart Tiffin makes it easier to find food providers in your area.
          </p>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Search by city and discover home kitchens serving Pakistani meals, vegetarian food, continental dishes, biryani, BBQ, fast food, and other homemade favourites.
          </p>
        </div>

        {/* Popular keyword searches */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider text-center mb-4">
            Popular Tiffin &amp; Homemade Food Searches
          </h3>
          <ul className="flex flex-wrap justify-center gap-2" role="list">
            {[
              'Tiffin service in Lahore',
              'Tiffin service in Karachi',
              'Tiffin service in Islamabad',
              'Tiffin service in Rawalpindi',
              'Homemade food delivery in Lahore',
              'Homemade food delivery in Karachi',
              'Daily lunch delivery',
              'Monthly food delivery',
              'Office lunch delivery',
              'Lunch box service',
              'Home-cooked food near you',
            ].map((kw) => (
              <li key={kw}>
                <Link
                  href={`/explore?q=${encodeURIComponent(kw)}`}
                  className="inline-block px-4 py-2 rounded-full text-sm border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
                >
                  {kw}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Featured Kitchens (Dynamic) ─────────────────────────── */}
      <Suspense fallback={<div className="h-64 w-full bg-neutral-100 animate-pulse rounded-2xl max-w-7xl mx-auto my-16" />}>
        <FeaturedKitchens />
      </Suspense>

      {/* ── SEO Image 1 ─────────────────── */}
      <SeoImageSection
        src="/images/seo/home-cook-preparing-fresh-ghar-ka-khana.jpg"
        alt="Fresh Homemade Food Delivered Daily"
        title="Fresh Homemade Food Delivered Daily"
        caption="Our home cooks prepare meals fresh every day using quality ingredients and traditional cooking methods."
        description="In today's fast-paced world, many people struggle to find time to cook healthy meals. Students living in hostels, professionals working long office hours, and individuals living away from their families often rely on expensive restaurant food or unhealthy fast-food options. Smart Tiffin bridges this gap by providing access to daily homemade meal services. Through our platform, users can browse local cooks, explore meal packages, compare options, and connect directly with food providers."
        priority
      />

      {/* ── Browse by City (Live counts) ──────────────────────────── */}
      <Suspense fallback={<div className="h-64 w-full max-w-7xl mx-auto animate-pulse bg-neutral-100 dark:bg-neutral-800 rounded-2xl my-16" />}>
        <CityCards />
      </Suspense>

      {/* ── Why Choose Smart Tiffin ──────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="why-choose-heading">
        <div className="text-center mb-12">
          <h2 id="why-choose-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
            Why Choose Smart Tiffin?
          </h2>
          <p className="mt-3 text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Smart Tiffin is built around a simple idea: <strong>make homemade food easier to find and easier to enjoy.</strong> Instead of searching through restaurants for everyday meals, you can discover local home cooks who prepare food for people in their communities.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE.map((item, i) => (
            <div key={i} className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200/60 dark:border-neutral-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tiffin Service for Students ──────────────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="students-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="students-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50 mb-4">
                Tiffin Service for Students
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Living in a hostel or studying away from home? Finding affordable and reliable food can be difficult when you&apos;re busy with classes, assignments, and exams. Smart Tiffin helps students discover <strong>affordable homemade food and tiffin services</strong> from local cooks.
              </p>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                Instead of eating fast food every day or spending money at restaurants, you can explore home-cooked meal options that are suitable for regular lunch and dinner.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Tiffin for hostel students',
                  'Affordable student meals',
                  'Daily lunch delivery',
                  'Monthly food packages',
                  'Homemade food near you',
                  'Ghar ka khana for students',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 text-sm">
                    <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/explore" className="inline-block rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white hover:bg-primary-700 transition-all">
                Find Student Tiffin →
              </Link>
            </div>

            {/* ── Daily Office Lunch ── */}
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 border border-neutral-200/60 dark:border-neutral-700 shadow-sm">
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
                Daily Office Lunch &amp; Tiffin Service
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                Busy professionals don&apos;t always have time to cook before work. If you&apos;re looking for an <strong>office tiffin service, daily lunch delivery, or lunch box service</strong>, Smart Tiffin helps you discover local home cooks offering regular meals.
              </p>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                A dependable lunch arrangement can save time, reduce the need for expensive restaurant meals, and give you access to freshly prepared food during your working day.
              </p>
              <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3">Find homemade lunch options for:</p>
              <div className="flex flex-wrap gap-2">
                {['Offices', 'Businesses', 'Banks', 'Schools', 'Universities', 'Remote Workspaces'].map((place) => (
                  <span key={place} className="px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm font-medium border border-primary-100 dark:border-primary-800">
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEO Image 2 ──────────────────── */}
      <SeoImageSection
        src="/images/seo/professional-tiffin-delivery.png"
        alt="Affordable Lunch Delivery for Office Workers"
        title="Affordable Lunch Delivery for Office Workers"
        caption="Busy professionals often struggle to prepare meals before work or find healthy lunch options during office hours."
        description="Smart Tiffin helps office workers connect with local cooks offering daily lunch delivery services. Whether you work in a corporate office, government institution, educational organization, or private company, finding a dependable lunch provider can improve your daily routine. Instead of skipping meals or relying on fast food, users can enjoy fresh homemade lunches delivered directly to their workplace."
        reverse
      />

      {/* ── How Smart Tiffin Works ────────────────────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900" aria-labelledby="how-it-works-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="how-it-works-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
              How Smart Tiffin Works
            </h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              Finding your everyday food doesn&apos;t need to be complicated.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500 text-xl font-bold text-white shadow-lg shadow-primary-500/30">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed dark:text-neutral-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400 max-w-3xl mx-auto">
            This direct communication model allows customers and cooks to coordinate efficiently and build long-term relationships.
          </div>
        </div>
      </section>

      {/* ── Who Is Smart Tiffin For ──────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="who-for-heading">
        <div className="text-center mb-10">
          <h2 id="who-for-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
            Who Is Smart Tiffin For?
          </h2>
          <p className="mt-2 text-neutral-500 dark:text-neutral-400">Smart Tiffin serves a wide range of customers.</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHO_FOR.map((item, idx) => (
            <li key={idx} className="bg-white dark:bg-neutral-800 p-5 rounded-xl border border-neutral-200/50 dark:border-neutral-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">{item.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Why Homemade Food Is Better Than Fast Food ─────────────────────────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="homemade-vs-fastfood-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 id="homemade-vs-fastfood-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
              Homemade Food vs. Everyday Fast Food
            </h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">
              Eating outside every day can quickly become expensive and repetitive. Homemade meals provide an alternative for people who prefer the taste and familiarity of traditional cooking. With Smart Tiffin, you can discover local cooks who prepare food in smaller quantities and offer meals designed for everyday customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-white dark:bg-neutral-800 p-8 rounded-2xl shadow-sm border border-neutral-200/60 dark:border-neutral-700">
              <ul className="space-y-4">
                {[
                  { label: 'Fresh Ingredients', desc: 'Home cooks often use fresh ingredients and prepare food in smaller batches, resulting in higher-quality meals.' },
                  { label: 'Home-Style Cooking', desc: 'Traditional homemade meals usually include balanced portions of protein, vegetables, carbohydrates, and healthy fats.' },
                  { label: 'Familiar Pakistani Flavours', desc: 'Many customers prefer homemade meals because they resemble the food prepared by their families.' },
                  { label: 'Affordable Meal Options', desc: 'Homemade food is often more economical than ordering from restaurants every day.' },
                  { label: 'Convenient Daily Food', desc: 'Regular consumption of home-cooked meals can contribute to healthier eating habits and better overall wellness.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">✓</span>
                    <div>
                      <span className="font-semibold text-neutral-800 dark:text-neutral-200">{item.label}.</span>{' '}
                      <span className="text-neutral-700 dark:text-neutral-300">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400 italic">
                The goal isn&apos;t simply to deliver another meal. It&apos;s to make <strong>ghar ka khana easier to find.</strong>
              </p>
            </div>
            <div className="hidden md:block rounded-2xl overflow-hidden shadow-lg">
              <Image src="/images/seo/professional-tiffin-lunchbox.png" alt="Homemade Food vs Fast Food — Why Ghar Ka Khana Is Better" width={800} height={450} className="w-full h-full object-cover aspect-video" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Tiffin Service in Major Pakistani Cities ──────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="cities-heading">
        <div className="text-center mb-10">
          <h2 id="cities-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
            Tiffin Service in Major Pakistani Cities
          </h2>
          <p className="mt-2 text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Smart Tiffin connects you with local home cooks across Pakistan. Explore homemade food options in your city:
          </p>
        </div>
        <div className="space-y-4">
          {CITIES.map((city) => (
            <article key={city.slug} className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200/60 dark:border-neutral-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                    {city.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {city.desc}
                  </p>
                </div>
                <Link
                  href={`/city/${city.slug}`}
                  className="inline-block flex-shrink-0 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-700 transition-all active:scale-95 text-center"
                >
                  Explore {city.name} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Discover Different Types of Homemade Meals ──────────── */}
      <section className="relative bg-neutral-50 dark:bg-neutral-900 py-16" aria-labelledby="meal-types-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="meal-types-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50">
              Discover Different Types of Homemade Meals
            </h2>
            <p className="mt-2 text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
              Every home kitchen is different, which means you can discover a variety of food through Smart Tiffin.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEAL_TYPES.map((meal, idx) => (
              <div key={idx} className="bg-white dark:bg-neutral-800 p-5 rounded-xl border border-neutral-200/50 dark:border-neutral-700 shadow-sm">
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">{meal.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{meal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For Home Cooks CTA ───────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="home-cooks-heading">
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-950/30 dark:to-accent-950/30 rounded-3xl p-10 border border-primary-100 dark:border-primary-900/30 text-center">
          <h2 id="home-cooks-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-neutral-50 mb-4">
            For Home Cooks: Turn Your Cooking Into a Business
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-4">
            Smart Tiffin isn&apos;t only for customers. If you prepare delicious homemade food and want to reach more customers, you can list your kitchen on Smart Tiffin and build your home-based food business.
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Whether you specialise in Pakistani food, lunch boxes, biryani, vegetarian meals, snacks, or daily tiffin, Smart Tiffin can help you showcase your kitchen to people searching for homemade food.
          </p>
          <Link
            href="/become-a-cook"
            id="cook-signup-cta"
            className="inline-block rounded-xl bg-primary-600 px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-primary-700 transition-all active:scale-95"
          >
            Become a Home Cook →
          </Link>
        </div>
      </section>

      {/* ── FAQ Section ─────────────────────────────────────────── */}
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

      {/* ── Final CTA ────────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-600" aria-label="Call to action">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Your Search for Ghar Ka Khana Starts Here
          </h2>
          <p className="mt-4 text-primary-100 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re searching for <strong>tiffin service in Lahore, homemade food delivery in Karachi, daily lunch delivery in Islamabad, a lunch box service in Rawalpindi, or affordable homemade food near you</strong>, Smart Tiffin makes discovering local food providers easier.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/explore"
              id="final-cta-browse"
              className="inline-block rounded-xl bg-white px-8 py-3 text-sm font-bold text-primary-600 shadow-lg hover:bg-primary-50 transition-all active:scale-95"
            >
              Browse Tiffin Services →
            </Link>
            <Link
              href="/explore?q=homemade+food"
              id="final-cta-find-food"
              className="inline-block rounded-xl bg-white/10 border border-white/30 px-8 py-3 text-sm font-bold text-white hover:bg-white/20 transition-all active:scale-95"
            >
              Find Homemade Food →
            </Link>
            <Link
              href="/become-a-cook"
              id="final-cta-cook"
              className="inline-block rounded-xl bg-transparent border border-white px-8 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all active:scale-95"
            >
              Become a Home Cook →
            </Link>
          </div>

          {/* Keyword footer strip */}
          <div className="mt-10 pt-8 border-t border-white/20">
            <p className="text-xs text-white/60 font-medium tracking-wide mb-2">Smart Tiffin — Your Home Food Marketplace in Pakistan</p>
            <p className="text-xs text-white/50 leading-relaxed max-w-3xl mx-auto">
              <strong className="text-white/70">Popular Cities:</strong> Lahore • Karachi • Islamabad • Rawalpindi • Faisalabad • Multan
              &nbsp;&nbsp;|&nbsp;&nbsp;
              <strong className="text-white/70">Popular Searches:</strong> Tiffin Service • Homemade Food • Daily Lunch • Lunch Box Service • Monthly Meal Plans • Home Food Delivery • Ghar Ka Khana
            </p>
            <p className="mt-2 text-xs text-white/40">Smart Tiffin — Find Homemade Food Near You.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
