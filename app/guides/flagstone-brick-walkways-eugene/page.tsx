import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '../../../components/layout/Header'
import Footer from '../../../components/layout/Footer'

export const metadata: Metadata = {
  title: 'Flagstone & Brick Walkway Installation in Eugene, OR — Costs, Materials & What to Expect (2026) | Halleman Construction',
  description: 'Complete 2026 guide to flagstone and brick walkway installation in Eugene, Oregon. Material costs, installation process, drainage tips for Oregon\'s climate, and what to look for in a contractor.',
  alternates: {
    canonical: 'https://hallemanconstructionllc.com/guides/flagstone-brick-walkways-eugene',
  },
  openGraph: {
    title: 'Flagstone & Brick Walkway Installation in Eugene, OR — 2026 Guide',
    description: 'Complete 2026 guide to flagstone and brick walkway installation in Eugene, Oregon. Material costs, installation process, and drainage tips for Oregon\'s climate.',
    url: 'https://hallemanconstructionllc.com/guides/flagstone-brick-walkways-eugene',
    siteName: 'Halleman Construction LLC',
    locale: 'en_US',
    type: 'article',
  },
}

const faqItems = [
  {
    question: 'How much does flagstone path installation cost in Eugene in 2026?',
    answer: 'Flagstone path installation in Eugene typically ranges from $25–$55 per square foot in 2026, depending on stone type, base depth required, path complexity, and whether mortar or dry-set methods are used. A 100 sq ft front walkway using natural bluestone runs approximately $3,500–$5,500 fully installed. Oregon fieldstone on the lower end, imported bluestone or slate on the higher end.',
  },
  {
    question: 'How much does brick walkway installation cost in Eugene in 2026?',
    answer: 'Brick and concrete paver walkways in Eugene generally run $18–$40 per square foot installed in 2026, including base excavation, compacted gravel base, sand or mortar bed, and jointing. A standard 150 sq ft front path runs $2,700–$6,000. Permeable paver systems designed for Oregon\'s rainfall add 10–15% to material costs but significantly improve drainage performance.',
  },
  {
    question: 'What stone holds up best in Eugene\'s rainy climate?',
    answer: 'Bluestone and dense concrete pavers perform best in Eugene\'s wet climate because they are non-porous and resist freeze-thaw damage. Natural flagstone like slate can absorb moisture and may require sealing. Oregon fieldstone is locally sourced and handles our climate well when properly installed with adequate drainage. The best material depends on your specific site\'s sun exposure, grade, and soil type.',
  },
  {
    question: 'How do you prevent moss on stone paths in Eugene?',
    answer: 'Prevention starts at installation — proper drainage and grading keep water from pooling, and choosing textured or non-porous stones reduces moss attachment points. We apply moss inhibitor treatments to joints and recommend joint materials with moss-resistant additives. South-facing paths with afternoon sun stay naturally cleaner. Annual treatment with a diluted bleach or commercial moss killer handles any growth that does appear.',
  },
  {
    question: 'Do stone pathways require permits in Eugene or Lane County?',
    answer: 'Most residential stone paths and brick walkways in Eugene do not require a building permit when they are at-grade and not part of a retaining structure. If your project involves significant grading changes, retaining walls over 30 inches, or sits within a flood zone, Lane County may require permits. We assess permit requirements during every project site evaluation.',
  },
  {
    question: 'How long does a flagstone path installation take?',
    answer: 'A typical residential flagstone or brick path project in Eugene takes 2–5 days depending on length, complexity, and base conditions. Site excavation and gravel base work on day one, stone setting on days two and three, jointing and finishing on day four. Mortar-set paths need an additional 24–48 hours cure time before use.',
  },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Flagstone & Brick Walkway Installation in Eugene, OR — Costs, Materials & What to Expect (2026)',
    description: 'Complete 2026 guide to flagstone and brick walkway installation in Eugene, Oregon covering material costs, installation process, drainage considerations, and contractor selection.',
    datePublished: '2026-01-01',
    dateModified: '2026-03-01',
    author: {
      '@type': 'Organization',
      name: 'Halleman Construction LLC',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Halleman Construction LLC',
      url: 'https://hallemanconstructionllc.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://hallemanconstructionllc.com/guides/flagstone-brick-walkways-eugene',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'Halleman Construction LLC',
    url: 'https://hallemanconstructionllc.com',
    telephone: '+1-541-525-4133',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Eugene',
      addressRegion: 'OR',
      addressCountry: 'US',
    },
    areaServed: { '@type': 'City', name: 'Eugene', containedInPlace: { '@type': 'AdministrativeArea', name: 'Lane County, Oregon' } },
    priceRange: '$$',
  },
]

export default function FlagstoneBrickWalkwaysGuide() {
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
              <Link href="/guides" className="hover:text-white">Guides</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Flagstone & Brick Walkways — Eugene, OR</span>
            </nav>
            <div className="max-w-3xl">
              <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">2026 Installation Guide</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Flagstone & Brick Walkway Installation in Eugene, OR
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Costs, materials, drainage tips for Oregon's climate, and what a proper installation looks like — written by a Lane County contractor who builds these every season.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary inline-block text-center">
                  Get a Free Estimate
                </Link>
                <a href="tel:5415254133" className="btn-secondary inline-block text-center">
                  Call (541) 525-4133
                </a>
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
                Eugene gets an average of 47 inches of rain per year — spread across roughly 143 wet days. That changes everything about how you should build an outdoor stone path. What works in a dry climate becomes a moss-covered liability here. This guide covers what actually holds up in the Willamette Valley, what installations cost in 2026, and how to spot the difference between a path built to last and one that will be a problem within a few seasons.
              </p>

              {/* Section 1 */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">Why Eugene's Climate Demands More From Stone Paths</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our wet winters — not freeze-thaw cycles — are the primary enemy of outdoor stone work in Lane County. The soil in much of Eugene is a heavy clay that drains poorly. When a stone path is set without an adequate gravel base and proper grade, water pools under and around the stones. Clay soil swells when saturated, shifting and eventually heaving stones out of level. Within two or three wet seasons, a poorly built path looks crooked and feels unsafe.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Moss is the other issue. Eugene's mild, wet winters create near-perfect conditions for moss growth on any surface that stays damp — and a shaded stone path can stay damp for days after rain. Smooth stones become genuinely dangerous when wet with moss. Addressing moss starts at installation with material selection, drainage, and joint treatment — not with annual scrubbing after the fact.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                A properly installed flagstone or brick path in Eugene requires excavation to 6–10 inches deep depending on soil, a compacted crushed gravel drainage layer of 4–6 inches, and either a sand or mortar setting bed for the stone. This is significantly more base work than you'd need in a dry climate — and it's the first place contractors who underbid will cut corners.
              </p>

              {/* Section 2 — Materials */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">Flagstone & Brick Material Options for Eugene</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Not all stone performs equally in Oregon's wet climate. Here's how the main options stack up:
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-sm border border-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-3 border-b border-gray-200 font-semibold text-gray-900">Material</th>
                      <th className="text-left p-3 border-b border-gray-200 font-semibold text-gray-900">Cost (installed, 2026)</th>
                      <th className="text-left p-3 border-b border-gray-200 font-semibold text-gray-900">Wet Climate Performance</th>
                      <th className="text-left p-3 border-b border-gray-200 font-semibold text-gray-900">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="p-3 font-medium text-gray-900">Bluestone flagstone</td>
                      <td className="p-3 text-gray-700">$35–$55/sq ft</td>
                      <td className="p-3 text-gray-700">Excellent</td>
                      <td className="p-3 text-gray-600">Dense, non-porous, resists moss. Best for formal front walks.</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">Oregon fieldstone</td>
                      <td className="p-3 text-gray-700">$25–$40/sq ft</td>
                      <td className="p-3 text-gray-700">Good</td>
                      <td className="p-3 text-gray-600">Locally sourced, natural PNW character. Irregular sizing requires skilled setting.</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="p-3 font-medium text-gray-900">Slate</td>
                      <td className="p-3 text-gray-700">$30–$50/sq ft</td>
                      <td className="p-3 text-gray-700">Fair</td>
                      <td className="p-3 text-gray-600">Absorbs moisture, should be sealed annually. Can flake over time in freeze-thaw.</td>
                    </tr>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">Concrete pavers</td>
                      <td className="p-3 text-gray-700">$18–$32/sq ft</td>
                      <td className="p-3 text-gray-700">Excellent</td>
                      <td className="p-3 text-gray-600">Permeable options ideal for Eugene drainage. Consistent sizing speeds install.</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="p-3 font-medium text-gray-900">Brick pavers</td>
                      <td className="p-3 text-gray-700">$22–$38/sq ft</td>
                      <td className="p-3 text-gray-700">Good</td>
                      <td className="p-3 text-gray-600">Classic look. Choose paving-grade brick, not face brick, for outdoor applications.</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">Stepping stones</td>
                      <td className="p-3 text-gray-700">$15–$28/sq ft</td>
                      <td className="p-3 text-gray-700">Fair–Good</td>
                      <td className="p-3 text-gray-600">Lower traffic garden paths. Drainage between stones critical in clay soils.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-600 text-sm mb-8 italic">
                Prices reflect Lane County material and labor costs in 2026. Final cost depends on site conditions, access, existing landscaping, and base depth required.
              </p>

              {/* Section 3 — Installation */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">How a Proper Stone Path Installation Works</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                A correctly installed flagstone or brick walkway in Eugene follows these steps — skip any of them and you're building problems in.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Site Assessment & Grade Planning</h3>
                    <p className="text-gray-700 leading-relaxed">We evaluate existing drainage, soil type, irrigation lines, tree root zones, and the grade of the path corridor. Every path needs positive drainage away from structures — at least 1% slope (1/8" per foot). In Eugene's clay soils we often need to grade toward a defined drainage outlet or permeable area.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Excavation</h3>
                    <p className="text-gray-700 leading-relaxed">We excavate 6–10 inches depending on stone thickness and base requirements. Clay soil is removed completely from the path corridor — not just loosened. Organic material and soft spots are dug out and replaced with compactable fill.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Gravel Base & Compaction</h3>
                    <p className="text-gray-700 leading-relaxed">Crushed ¾" gravel (road base / ¾-minus) goes in at 4–6 inches compacted depth. This is the drainage layer that keeps water moving and prevents the path from shifting. We compact in 2-inch lifts with a plate compactor — not by hand. This step is where most DIY and budget installations fail.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Setting Bed (Sand or Mortar)</h3>
                    <p className="text-gray-700 leading-relaxed">Dry-set paths use a 1-inch coarse sand bed for leveling and minor adjustment. Mortar-set paths use a cement mortar bed for paths with tighter joints or formal applications. Flagstone on a front walkway with foot-to-foot traffic gets mortar. A garden stepping stone path gets sand. The application determines the method.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">5</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Stone Setting</h3>
                    <p className="text-gray-700 leading-relaxed">Each stone is set, leveled, and checked for stability. Flagstone is sorted and laid out dry first to optimize fit before final setting — a step that takes time but produces far better-looking results. Stones that rock are shimmed or re-bedded until solid. No stone is left with a high corner.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">6</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Jointing, Edging & Finishing</h3>
                    <p className="text-gray-700 leading-relaxed">Joints are filled with polymeric sand (for dry-set) or mortar (for mortar-set paths). Polymeric sand activates with water to form a semi-rigid joint that resists weeds and ants without being brittle. Edging restraints are installed to lock pavers and prevent lateral spread. For natural flagstone, joints can also be planted with low-growing ground cover like thyme or moss — intentional moss that's textured and non-slip, unlike invasive moss on smooth stone.</p>
                  </div>
                </div>
              </div>

              {/* Section 4 — Moss */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">Managing Moss on Stone Paths in Eugene</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Moss on stone paths is one of the most common concerns we hear from Eugene homeowners — and rightfully so. Wet, smooth moss on a walkway is a genuine slip hazard. But moss management is mostly about installation decisions, not annual chemical treatments.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Drainage first:</strong> Standing water is what enables moss. A path with excellent drainage dries faster and has far less moss than the same material in a pooling situation.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Textured surfaces:</strong> Cleft-face bluestone or rough-textured pavers don't give moss the smooth surface it prefers. Honed or polished stones moss up faster and are slippery when they do.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Sun exposure:</strong> South and west-facing paths in Eugene stay dry enough to naturally limit moss. North-facing shaded paths under tree canopy will require more active management regardless of material.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Joint treatment:</strong> Polymeric sand joints and moss-inhibitor sealers slow moss establishment significantly compared to open sand or mortar joints.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Annual maintenance:</strong> A diluted bleach solution (1 part bleach to 10 parts water) or commercial moss killer applied in fall handles any growth. Power washing without treatment just spreads moss spores.</span>
                </li>
              </ul>

              {/* Section 5 — Design */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">Path Design: Widths, Curves & Lighting</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A few practical design standards that affect both function and material cost:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Front walkways:</strong> Minimum 36 inches wide, 48 inches preferred. Anything narrower feels cramped for two people and limits how you can carry things to the door. ADA-accessible paths require 48 inches minimum.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Garden paths:</strong> 24–30 inches works for light foot traffic paths through planting areas. Stepping stone paths can be 18 inches if they see only occasional use.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Curves:</strong> Gentle curves look natural and actually reduce the apparent length of a long path. Tight 90-degree turns are harder to pave cleanly with irregular flagstone — concrete pavers handle geometric layouts better.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Lighting:</strong> Low-voltage path lighting is easiest to install during construction, before edging and landscaping goes back in. We rough in conduit stubs during base work for any client who wants to add lighting later.</span>
                </li>
              </ul>

              {/* Section 6 — Choosing a contractor */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-4">What to Look For in a Eugene Stone Path Contractor</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Outdoor hardscaping in Oregon is a category where unlicensed contractors are common and where cut-corner installations look fine until the first winter. Before hiring, verify:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Oregon CCB license:</strong> Verify at oregon.gov/ccb. Unlicensed contractors provide no recourse when work fails and may not carry liability insurance.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Base depth specified in writing:</strong> Any bid that doesn't describe excavation depth and base material thickness is likely planning to do it cheaply. Ask for it explicitly.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>References for comparable work in Eugene:</strong> Ask for photos or references from paths they've installed in Lane County — not general remodeling work.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary font-bold mt-1">&#10003;</span>
                  <span><strong>Written scope of work:</strong> Material type, base depth, jointing method, edge treatment, and cleanup should all be specified. Verbal agreements are unenforceable.</span>
                </li>
              </ul>

              {/* FAQ */}
              <h2 className="text-3xl font-bold text-secondary mt-12 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6 mb-12">
                {faqItems.map((item, i) => (
                  <div key={i} className="border-b border-gray-200 pb-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{item.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>

              {/* Related service links */}
              <div className="bg-gray-50 p-6 mb-8">
                <h3 className="font-bold text-lg text-secondary mb-4">Stone Pathway Installation — Eugene & Lane County</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href="/services/flagstone-brick-pathways-eugene" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Stone Pathways & Brickwork</span>
                    <span className="text-gray-500">Eugene, OR</span>
                  </Link>
                  <Link href="/services/flagstone-brick-pathways-springfield" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Stone Pathways & Brickwork</span>
                    <span className="text-gray-500">Springfield, OR</span>
                  </Link>
                  <Link href="/services/flagstone-brick-pathways-cottage-grove" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Stone Pathways & Brickwork</span>
                    <span className="text-gray-500">Cottage Grove, OR</span>
                  </Link>
                  <Link href="/services/flagstone-brick-pathways-veneta" className="bg-white p-3 border border-gray-200 hover:border-primary hover:shadow-sm transition-all text-sm">
                    <span className="font-semibold text-secondary block">Stone Pathways & Brickwork</span>
                    <span className="text-gray-500">Veneta, OR</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </article>

        {/* CTA */}
        <section className="section-padding bg-secondary text-white">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Build Your Stone Walkway in Eugene?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Free on-site estimate. We assess your drainage, soil, and grade before recommending a material or method — so you get a path built for your specific property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get Free Estimate
              </Link>
              <a href="tel:5415254133" className="bg-white text-secondary font-bold px-8 py-3 hover:bg-gray-100 transition-colors inline-block">
                Call (541) 525-4133
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-6">Licensed, bonded & insured — Oregon CCB registered contractor serving Eugene and Lane County</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}