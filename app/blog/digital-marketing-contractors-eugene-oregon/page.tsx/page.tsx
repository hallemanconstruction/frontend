import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'

export const metadata: Metadata = {
  title: 'Digital Marketing for Contractors in Eugene Oregon — What Actually Works | Digital Heavy Weights',
  description: "What digital marketing actually works for contractors in Eugene Oregon? Skip the fluff — here's what gets Eugene contractors more calls and booked jobs in 2026.",
  alternates: {
    canonical: 'https://digitalheavyweights.com/blog/digital-marketing-contractors-eugene-oregon',
  },
  openGraph: {
    title: 'Digital Marketing for Contractors in Eugene Oregon — What Actually Works',
    description: "What digital marketing actually works for contractors in Eugene Oregon? Skip the fluff — here's what gets Eugene contractors more calls and booked jobs in 2026.",
    url: 'https://digitalheavyweights.com/blog/digital-marketing-contractors-eugene-oregon',
    siteName: 'Digital Heavy Weights',
    locale: 'en_US',
    type: 'article',
  },
  keywords: ['digital marketing contractors Eugene Oregon', 'contractor marketing Eugene', 'construction marketing Oregon', 'get more contractor leads Eugene'],
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Digital Marketing for Contractors in Eugene Oregon — What Actually Works',
    description: "What digital marketing actually works for contractors in Eugene Oregon? Skip the fluff — here's what gets Eugene contractors more calls and booked jobs in 2026.",
    datePublished: '2026-03-01',
    dateModified: '2026-03-23',
    author: {
      '@type': 'Organization',
      name: 'Digital Heavy Weights',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Digital Heavy Weights',
      url: 'https://digitalheavyweights.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://digitalheavyweights.com/blog/digital-marketing-contractors-eugene-oregon',
    },
    about: {
      '@type': 'Thing',
      name: 'Digital Marketing for Contractors',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the most important digital marketing tool for contractors in Eugene?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Your Google Business Profile is the single most powerful free marketing tool available to a contractor. It generates leads directly from Google Maps searches for your trade plus your location — no website click required.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does SEO take to work for a contractor in Eugene?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Your Google Business Profile can start generating calls within a few weeks of being set up and optimized. Website organic SEO rankings typically take three to six months to build meaningfully. The leads dashboard and estimator tool work from day one.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are paid ads worth it for Eugene contractors?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Not before your organic foundation is built. Running paid ads to a slow, unoptimized website with no way to capture leads is burning money. Get the organic foundation right first, then use paid ads to accelerate what is already working.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is it worth paying for Angi or HomeAdvisor as a Eugene contractor?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Rarely. These platforms charge significant monthly fees and sell the same leads to three or four of your competitors simultaneously. Free directory listings — Google Business Profile, Yelp, BBB, Houzz — build your local SEO authority at no cost and are worth setting up.',
        },
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Digital Heavy Weights',
    url: 'https://digitalheavyweights.com',
    description: 'Done-for-you contractor websites in Eugene Oregon — SEO-optimized website, Google Business Profile setup, estimator tool, leads dashboard, local backlinks.',
    areaServed: { '@type': 'City', name: 'Eugene', containedInPlace: { '@type': 'AdministrativeArea', name: 'Lane County, Oregon' } },
    priceRange: '$$',
  },
]

export default function DigitalMarketingContractorsEugene() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Header />
      <main>
        {/* Hero */}
        <section className="bg-secondary text-white py-16">
          <div className="container">
            <nav className="text-sm text-gray-300 mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-white">Blog</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Digital Marketing for Contractors — Eugene, OR</span>
            </nav>
            <div className="max-w-3xl">
              <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Week 1 / Phase 1 / Foundation</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Digital Marketing for Contractors in Eugene Oregon — What Actually Works
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Skip the fluff. Here's what gets Eugene contractors more calls and booked jobs in 2026 — from people who build contractor websites, not generic marketing advice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary inline-block text-center">
                  Get a Free Quote
                </Link>
                <Link href="/services" className="btn-secondary inline-block text-center">
                  View Our Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <article className="section-padding">
          <div className="container">
            <div className="max-w-3xl mx-auto">

              {/* Intro */}
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                If you've been running your contracting business in Eugene for any amount of time, someone has probably told you that you need to 'do digital marketing.' Maybe it was another contractor. Maybe it was a marketing agency that wanted $2,000 a month. Maybe you Googled it and ended up more confused than when you started.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Here's the thing: most digital marketing advice is written for businesses with full-time marketing staff and five-figure monthly budgets. It doesn't apply to a plumber running a two-man crew in Lane County, or a roofer trying to fill their schedule through the slow season.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                This post is different. We're going to cut through the noise and tell you exactly what digital marketing works for contractors in Eugene Oregon — what actually gets your phone ringing — and what's a waste of your time and money.
              </p>

              {/* Section 1 */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">First, Let's Define What Digital Marketing Actually Means for a Contractor</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Digital marketing is a broad term that gets used to describe everything from Facebook ads to TikTok videos to email newsletters. Most of it doesn't apply to you.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For a contractor in Eugene, digital marketing comes down to one core question: when a homeowner in your area searches Google for what you do, do you show up?
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                That's it. That's the whole game.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A homeowner needs a new roof. They open Google, type 'roofer Eugene Oregon,' and call one of the first three results. A homeowner's furnace dies in January. They search 'emergency HVAC repair Lane County' and book whoever picks up the phone first.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Your digital marketing job — the only one that matters right now — is to be in those results. Everything else is secondary.
              </p>

              {/* Section 2 */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">The Three Things That Drive 90% of Contractor Leads Online</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                There are three pillars of digital marketing that actually move the needle for Eugene contractors. Everything else — social media, YouTube, paid ads, email blasts — can come later once these three are locked in.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">1. Your Google Business Profile</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your Google Business Profile (GBP) is the single most powerful free marketing tool available to a contractor. It's the listing that shows up when someone searches your trade plus your location — the one with the map, photos, reviews, and your phone number right there without them having to click anything.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Contractors with a fully optimized GBP show up in the 'local pack' — the top three map results that get the majority of clicks. Contractors without one are invisible to anyone searching on Google Maps.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Setting up a GBP is free. It takes a few hours to do properly. And it will generate leads for your business indefinitely once it's live and optimized. There is no better return on your time in all of digital marketing.
              </p>
              <p className="text-gray-700 leading-relaxed mb-3 font-semibold">What a complete GBP needs:</p>
              <ul className="space-y-3 mb-8">
                {[
                  'Your exact business name, address, and phone number',
                  'The right primary category for your trade',
                  'Your full service area — every city and zip code you work in',
                  'At least 10 high-quality photos of your work, your truck, and your team',
                  'A detailed business description with your trade, location, and key services',
                  'Consistent review requests sent to every satisfied customer',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-primary font-bold mt-1">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">2. A Website That Actually Ranks on Google</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A website that doesn't show up on Google is just an expensive business card. Most contractor websites fall into this category — they exist, but they don't generate leads because they weren't built with SEO in mind.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A contractor website that works for lead generation needs to be fast, mobile-friendly, and built around the specific search terms your customers are typing. That means your pages should target phrases like 'roofer Eugene Oregon' or 'general contractor Lane County' — not just generic terms like 'quality contractor' or 'professional services.'
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Beyond the technical SEO, your website needs to convert visitors into leads. That means clear contact information, a way for visitors to request a quote without having to call you — more on that in a moment — and enough credibility signals that a homeowner trusts you before they've spoken to you.
              </p>
              <p className="text-gray-700 leading-relaxed mb-3 font-semibold">The basics every contractor website needs to rank and convert:</p>
              <ul className="space-y-3 mb-8">
                {[
                  'Fast load speed — Google penalizes slow sites and homeowners leave them',
                  'Mobile-first design — most local searches happen on phones',
                  'Location-specific pages targeting your trade plus Eugene, Lane County, and surrounding areas',
                  'Clear headline that tells visitors immediately what you do and where you do it',
                  'Photos of actual work — not stock images',
                  'A simple way to request a quote or estimate',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-primary font-bold mt-1">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">3. A Way to Capture Leads When You're on the Job Site</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Here's a problem every contractor knows: you're on a job site all day, you miss three calls, and by the time you call back in the evening two of them have already booked someone else.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                An estimator tool on your website solves this. Instead of calling you, visitors can fill out a quick form describing their project, their contact information, and their timeline. That request goes into your leads dashboard so you can see it, respond to it, and follow up — even if you can't answer the phone while you're working.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                Homeowners increasingly prefer this. They don't want to play phone tag either. They want to send their project details at 9pm, get a call back in the morning, and book the job. A contractor with an estimator tool captures those leads. A contractor without one loses them.
              </p>

              {/* Section 3 — What doesn't work */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">What Doesn't Work — And What Wastes Your Time</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Just as important as knowing what works is knowing what to skip. Here's what most contractors in Eugene are either wasting money on or being sold by agencies that don't understand the trades:
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">Social Media Posting</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Posting photos of your work on Instagram or Facebook feels productive. It isn't — not at your stage. Organic social media reach has collapsed. Your posts are seen by almost nobody who isn't already following you, and the people following you are probably not homeowners actively looking to hire a contractor right now. Social media has its place eventually — for building brand recognition over time and for retargeting people who've already visited your website. But it's not where your first leads are going to come from. Google is.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">Paid Ads Before Your Organic Foundation Is Built</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Google Ads and Facebook Ads can work for contractors — but not before you have a converting website, a solid GBP, and a leads system in place. Running paid ads to a slow, unoptimized website with no way to capture leads is burning money. Get the organic foundation right first. Once your website is converting and your GBP is generating calls, paid ads become a way to accelerate what's already working — not a substitute for it.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-3">Directory Listings You Pay For</h3>
              <p className="text-gray-700 leading-relaxed mb-8">
                Angi, HomeAdvisor, Thumbtack — these platforms charge contractors significant monthly fees and then sell the same leads to three or four of your competitors simultaneously. You end up in a race to respond first and then compete on price. Free directory listings — Google Business Profile, Yelp, BBB, Houzz — are worth setting up because they build your local SEO authority at no cost. The paid versions are rarely worth it until you have more leads than you can handle and you're looking to expand capacity.
              </p>

              {/* Section 4 — The system */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">What a Realistic Digital Marketing Setup Looks Like for a Eugene Contractor</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                You don't need a marketing agency. You don't need a $500 a month software subscription. You don't need to post on TikTok. Here's what a complete, functional digital marketing setup looks like for a contractor in Eugene Oregon in 2026:
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">A fast, SEO-optimized website targeting your trade and your service area</h3>
                    <p className="text-gray-700 leading-relaxed">Built on a modern platform, mobile-first, with location-specific pages that target the searches your customers are actually making. Pages for your primary trade plus the cities you serve — Eugene, Springfield, Lane County.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">A fully built-out Google Business Profile</h3>
                    <p className="text-gray-700 leading-relaxed">Set up correctly with your service area, categories, photos, and a strategy to collect reviews from every job. This is your Google Maps presence and it generates leads independently of your website.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">An estimator tool and leads dashboard</h3>
                    <p className="text-gray-700 leading-relaxed">So visitors can request quotes at any hour and every inquiry is tracked in one place. You never lose a lead because you missed a call or forgot to follow up.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">A few local SEO articles targeting high-intent searches</h3>
                    <p className="text-gray-700 leading-relaxed">Blog posts answering the questions Eugene homeowners are searching — 'how much does roof repair cost in Eugene,' 'what to look for in a general contractor Lane County' — that drive organic traffic to your site over time.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">5</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Basic backlinks from free local directories</h3>
                    <p className="text-gray-700 leading-relaxed">Citations from Google Business, Yelp, BBB, and a handful of other directories signal to Google that your business is legitimate and local. These are set up once and compound over time.</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                That's the whole system. No agency retainer. No ongoing monthly fees beyond your hosting. Just a well-built foundation that generates leads on autopilot while you're on the job site.
              </p>

              {/* Section 5 — Timeline */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">How Long Does It Take to Work?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                This is the question every contractor asks, and the honest answer is: it depends on where you're starting from.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your Google Business Profile can start generating calls within a few weeks of being set up and optimized — especially in a mid-sized market like Eugene where the competition for local contractor searches isn't as fierce as in Portland or Seattle.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Your website's organic SEO rankings typically take three to six months to build meaningfully. That's not a reason to delay — it's a reason to start now. Every week you wait is a week further behind where you could be.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The leads dashboard and estimator tool work from day one. The moment your site goes live, visitors can request quotes and those leads go straight into your dashboard.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                The contractors in Eugene who are dominating their local search results right now didn't start last month. They built their foundation a year or two ago and now it generates leads without them touching it. The best time to build yours was last year. The second best time is today.
              </p>

              {/* FAQ */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6 mb-12">
                {[
                  {
                    q: 'What is the most important digital marketing tool for contractors in Eugene?',
                    a: 'Your Google Business Profile is the single most powerful free marketing tool available to a contractor. It generates leads directly from Google Maps searches for your trade plus your location — no website click required.',
                  },
                  {
                    q: 'How long does SEO take to work for a contractor in Eugene?',
                    a: 'Your Google Business Profile can start generating calls within a few weeks of being set up and optimized. Website organic SEO rankings typically take three to six months to build meaningfully. The leads dashboard and estimator tool work from day one.',
                  },
                  {
                    q: 'Are paid ads worth it for Eugene contractors?',
                    a: "Not before your organic foundation is built. Running paid ads to a slow, unoptimized website with no way to capture leads is burning money. Get the organic foundation right first, then use paid ads to accelerate what's already working.",
                  },
                  {
                    q: 'Is it worth paying for Angi or HomeAdvisor as a Eugene contractor?',
                    a: 'Rarely. These platforms charge significant monthly fees and sell the same leads to three or four of your competitors simultaneously. Free directory listings — Google Business Profile, Yelp, BBB, Houzz — build your local SEO authority at no cost and are worth setting up.',
                  },
                ].map((item, i) => (
                  <div key={i} className="border-b border-gray-200 pb-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{item.q}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>

              {/* Internal links */}
              <div className="bg-gray-50 p-6 mb-8">
                <h3 className="font-bold text-lg text-secondary mb-4">Explore Our Contractor Marketing Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href="/" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Digital Heavy Weights</span>
                    <span className="text-gray-500">Homepage</span>
                  </Link>
                  <Link href="/services" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Contractor Marketing</span>
                    <span className="text-gray-500">All services</span>
                  </Link>
                  <Link href="/contact" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Get a Free Quote</span>
                    <span className="text-gray-500">Eugene, OR</span>
                  </Link>
                  <Link href="/about" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">About Us</span>
                    <span className="text-gray-500">Digital Heavy Weights</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </article>

        {/* CTA */}
        <section className="section-padding bg-secondary text-white">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Build Your Contractor Marketing System in Eugene?</h2>
            <p className="text-xl text-gray-200 mb-4 max-w-2xl mx-auto">
              At Digital Heavy Weights we build done-for-you contractor websites in Eugene Oregon — SEO-optimized website, Google Business Profile setup, estimator tool, leads dashboard, local backlinks, and a niche SEO article for your trade and service area.
            </p>
            <p className="text-gray-300 mb-2">Flat rate. No monthly fees. Live in under a week.</p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm text-gray-300 mb-8">
              <span>Basic package: <strong className="text-white">$1,200</strong></span>
              <span className="hidden sm:inline">·</span>
              <span>Pro package with client portal, online payments, and video scheduling: <strong className="text-white">$2,000</strong></span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get a Free Quote
              </Link>
              <Link href="/services" className="bg-white text-secondary font-bold px-8 py-3 hover:bg-gray-100 transition-colors inline-block">
                View Services
              </Link>
            </div>
            <p className="text-gray-400 text-sm mt-6">Digital Heavy Weights builds lead-generating websites for contractors in Eugene Oregon and surrounding areas.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}