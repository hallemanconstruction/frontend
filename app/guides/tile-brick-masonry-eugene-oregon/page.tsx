import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import type { Metadata } from "next";
import Link from "next/link";

/* ─────────────────────────────────────────
   SEO METADATA  (Next.js App Router)
   Route: /guides/tile-brick-masonry-eugene-oregon
───────────────────────────────────────── */
export const metadata: Metadata = {
  title: "Tile Installation, Brick Laying & Masonry Contractor in Eugene, Oregon | Halleman Construction",
  description:
    "Looking for a tile installer, brick layer, or masonry contractor in Eugene, Oregon? Halleman Construction serves Lane County with expert tile work, brick paths, paver patios, and more. Licensed Oregon CCB contractor. Free estimates.",
  keywords: [
    "tile installation Eugene Oregon",
    "brick laying Eugene OR",
    "masonry contractor Eugene",
    "paver patio Eugene",
    "walkway contractor Eugene",
    "tile contractor Lane County",
    "brick path Eugene",
    "flagstone patio Eugene",
    "bathroom tile contractor Eugene",
    "floor tile installation Eugene",
  ],
  alternates: {
    canonical: "https://www.hallemanconstruction.com/guides/tile-brick-masonry-eugene-oregon",
  },
  openGraph: {
    title: "Tile Installation, Brick Laying & Masonry in Eugene, OR | Halleman Construction",
    description:
      "Expert tile installation, brick laying, paver paths, and masonry services in Eugene and Lane County, Oregon. Family owned, CCB licensed, 15+ years experience.",
    type: "article",
    url: "https://www.hallemanconstruction.com/guides/tile-brick-masonry-eugene-oregon",
    siteName: "Halleman Construction",
  },
};

/* ─────────────────────────────────────────
   JSON-LD SCHEMAS
───────────────────────────────────────── */
const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Tile Installation, Brick Laying & Masonry Contractor in Eugene, Oregon",
  description:
    "A complete homeowner's guide to tile installation, brick laying, paver paths, and masonry work in Eugene, Oregon — and how to choose the right contractor.",
  author: {
    "@type": "Organization",
    name: "Halleman Construction LLC",
    url: "https://www.hallemanconstruction.com",
    telephone: "(541) 525-4133",
  },
  publisher: {
    "@type": "Organization",
    name: "Halleman Construction LLC",
  },
  datePublished: "2026-03-01",
  dateModified: "2026-03-01",
  mainEntityOfPage:
    "https://www.hallemanconstruction.com/guides/tile-brick-masonry-eugene-oregon",
  keywords: [
    "tile installation Eugene Oregon",
    "brick laying Eugene OR",
    "masonry contractor Eugene",
    "paver patio Eugene",
    "walkway contractor Eugene Lane County",
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Halleman Construction LLC",
  description:
    "Licensed Oregon CCB contractor serving Eugene and Lane County. Specializing in tile installation, bathroom remodels, kitchen remodels, decks, and outdoor masonry work.",
  url: "https://www.hallemanconstruction.com",
  telephone: "(541) 525-4133",
  email: "info@hallemanconstructionllc.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Eugene",
    addressRegion: "OR",
    addressCountry: "US",
  },
  areaServed: [
    "Eugene, OR",
    "Springfield, OR",
    "Cottage Grove, OR",
    "Veneta, OR",
    "Coburg, OR",
    "Lane County, OR",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tile, Masonry & Remodeling Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tile Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Renovation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Paver Path Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Deck Building" } },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does tile installation cost in Eugene, Oregon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tile installation in Eugene typically runs $8–$25 per square foot for materials and labor combined, depending on the tile type, pattern complexity, and surface prep required. Bathroom floor tile tends to be on the lower end; custom shower tile work or large-format tile runs higher. Contact Halleman Construction for a free estimate.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a licensed contractor for tile work in Oregon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Oregon, contractors performing work on residential properties generally need a valid CCB (Construction Contractors Board) license. Always verify your contractor's CCB license before hiring. Halleman Construction is fully licensed, bonded, and insured in the state of Oregon.",
      },
    },
    {
      "@type": "Question",
      name: "What's the best tile for a bathroom floor in the Pacific Northwest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Porcelain tile is the most popular choice for Pacific Northwest bathrooms — it's dense, moisture-resistant, and handles temperature fluctuations well. For walk-in showers, a slip-resistance rating (DCOF above 0.42) matters. Natural stone like slate is beautiful but needs periodic sealing.",
      },
    },
    {
      "@type": "Question",
      name: "Can you lay brick or pavers in the Eugene rainy season?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mortar work and paver base compaction should ideally happen in dry conditions. Eugene's rainy season (October–April) limits outdoor masonry windows, but experienced contractors know how to time and protect work between weather breaks. Spring through early fall is the ideal season for paver paths, brick walkways, and outdoor masonry in Lane County.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a paver patio or brick walkway last?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A properly installed paver patio or brick walkway can last 25–50+ years with minimal maintenance. The key is the base preparation — adequate compacted gravel depth, proper drainage, and edge restraints.",
      },
    },
  ],
};

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */

function Callout({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="callout">
      <div className="callout-label">{label}</div>
      <p>{children}</p>
    </div>
  );
}

function ServiceGrid() {
  const services = [
    {
      icon: "🧱",
      title: "Brick & Paver Walkways",
      desc: "Mortared or interlocking paver walkways from the street or driveway to your front door. Handles heavy foot traffic and Oregon rain.",
    },
    {
      icon: "🪨",
      title: "Flagstone Paths",
      desc: "Natural stone stepping paths for gardens and backyards. Set in sand or mortared, depending on desired permanence.",
    },
    {
      icon: "🏡",
      title: "Paver Patios",
      desc: "Defined outdoor entertaining areas in concrete pavers or natural stone. Built on compacted gravel base with proper drainage.",
    },
    {
      icon: "🪜",
      title: "Steps & Landings",
      desc: "Masonry steps connecting grade changes. Brick, block, stone, or combination construction.",
    },
    {
      icon: "🌿",
      title: "Retaining Walls",
      desc: "Block or stone walls to manage slope and prevent erosion. Properly drained and backfilled for longevity.",
    },
    {
      icon: "🔲",
      title: "Concrete Work",
      desc: "Poured concrete paths, pads, and aprons as a base or finished surface. Combined with tile or brick veneer for premium results.",
    },
  ];

  return (
    <div>
      <Header />
    <div className="service-grid">
      {services.map((s) => (
        <div key={s.title} className="service-card-grid">
          <div className="service-card-icon">{s.icon}</div>
          <h4>{s.title}</h4>
          <p>{s.desc}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

const tocItems = [
  { href: "#tile-installation", label: "Tile Installation in Eugene, OR — What to Expect" },
  { href: "#brick-laying", label: "Brick Laying Services for Eugene Homes" },
  { href: "#paths-walkways", label: "Paths, Walkways & Paver Patios" },
  { href: "#materials", label: "Tile & Masonry Materials Explained" },
  { href: "#hiring", label: "How to Hire the Right Contractor in Lane County" },
  { href: "#costs", label: "Typical Costs for Tile & Masonry in Eugene" },
  { href: "#faq", label: "FAQ — Tile, Brick & Masonry in Eugene" },
];

const faqItems = [
  {
    q: "How much does tile installation cost in Eugene, Oregon?",
    a: "Tile installation in Eugene typically runs $8–$25 per square foot for materials and labor combined, depending on tile type, pattern complexity, and surface prep required. Bathroom floor tile tends to be on the lower end; custom shower work or large-format tile runs higher. Contact Halleman Construction for a free on-site estimate.",
  },
  {
    q: "Do I need a licensed contractor for tile work in Oregon?",
    a: "In Oregon, contractors performing work on residential properties generally need a valid CCB (Construction Contractors Board) license when the work exceeds $1,000. Always verify your contractor's CCB license before hiring. Halleman Construction is fully licensed, bonded, and insured in Oregon.",
  },
  {
    q: "What's the best tile for a bathroom floor in the Pacific Northwest?",
    a: "Porcelain tile is the most popular and practical choice for PNW bathrooms — it's dense, moisture-resistant, and handles the temperature swings well. For walk-in showers, look for a slip resistance rating (DCOF above 0.42 for wet areas). Natural stone like slate adds character but needs periodic sealing.",
  },
  {
    q: "Can you lay brick or pavers during the Eugene rainy season?",
    a: "Mortar work and paver base compaction should happen in dry conditions — mortar won't cure properly when it's soaked. Eugene's wet season (October through April) limits outdoor masonry windows, but experienced contractors know how to time work between weather breaks. Spring through early fall is ideal for paver paths and brick walkways in Lane County.",
  },
  {
    q: "How long does a paver patio or brick walkway last?",
    a: "A properly installed paver patio or brick walkway can last 25–50+ years with minimal maintenance. The key is base preparation — adequate compacted gravel depth, proper drainage, and solid edge restraints. Shortcuts in the base are the number-one reason pavers sink or shift prematurely.",
  },
  {
    q: "Do you serve Springfield, Cottage Grove, or Veneta?",
    a: "Yes. Halleman Construction serves Eugene and all of Lane County, including Springfield, Cottage Grove, Veneta, Coburg, Junction City, and surrounding areas. Give us a call to confirm we can reach your location.",
  },
  {
    q: "Is tile installation messy? How long does it take?",
    a: "Tile work generates dust during cutting, which we control with wet saws and dust barriers. A standard bathroom floor replacement (demo, prep, and tile) typically takes 2–4 days. A full shower tile job runs 4–7 days depending on scope. We always protect surrounding areas and clean up at the end of each day.",
  },
];

/* ─────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────── */
export default function TileBrickMasonryEugene() {
  return (
    <>
      {/* ── JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── HERO ── */}
      <div className="guide-hero">
        <div className="guide-hero-inner">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="guide-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides">Guides</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Tile, Brick & Masonry — Eugene</span>
          </nav>

          <div className="guide-hero-eyebrow">Halleman Construction LLC · Eugene, Oregon</div>
          <h1>
            The Eugene Homeowner&apos;s Guide to{" "}
            <em>Tile, Brick &amp; Masonry</em> Work
          </h1>
          <p className="guide-hero-sub">
            Everything you need to know before hiring a tile installer, brick layer, or masonry
            contractor in Lane County — plus what makes a job done right versus done cheap.
          </p>
          <div className="guide-hero-meta">
            <span>
              <strong>Services Covered:</strong> Tile · Brick · Pavers · Paths · Patios
            </span>
            <span>
              <strong>Area:</strong> Eugene, Springfield, Lane County OR
            </span>
            <span>
              <strong>Updated:</strong> 2026
            </span>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="guide-container">
        {/* Table of Contents */}
        <nav aria-label="Table of Contents" className="guide-toc">
          <div className="guide-toc-title">In This Guide</div>
          <ol>
            {tocItems.map((item, i) => (
              <li key={i}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article>
          {/* Intro */}
          <p>
            If you&apos;re a homeowner in Eugene or anywhere in Lane County searching for a{" "}
            <strong>tile installer</strong>, <strong>brick layer</strong>, or someone to build a
            paver path or masonry patio — you&apos;ve probably already noticed the problem: there
            are a lot of contractors online, and it&apos;s genuinely hard to tell who does quality
            work and who&apos;s going to leave you with crooked grout lines or a walkway that sinks
            in two winters.
          </p>
          <p>
            This guide breaks down what tile installation, brick laying, and masonry work actually
            involves, what to expect to pay in the Eugene market, how to vet a contractor, and what
            separates a job built to last from one built to disappoint.
          </p>

          <Callout label="Quick Note">
            Halleman Construction LLC is a family-owned, Oregon CCB-licensed contractor based in
            Eugene. We&apos;ve been remodeling homes across Lane County for 15+ years. This guide
            is written to genuinely help homeowners make smart decisions — whether they hire us or
            not.
          </Callout>

          {/* ── SECTION 1: TILE ── */}
          <h2 id="tile-installation">Tile Installation in Eugene, OR — What to Expect</h2>
          <p>
            Tile work is everywhere in home remodeling — bathroom floors, walk-in showers, kitchen
            backsplashes, mudroom entries, laundry rooms, and more. It&apos;s also one of those
            trades where the difference between a skilled installer and a cheap one is immediately
            visible and nearly impossible to fix without tearing everything out.
          </p>

          <h3>Common Tile Installation Projects in Eugene Homes</h3>
          <ul>
            <li>
              <strong>Bathroom floor tile</strong> — the most common request; porcelain and ceramic
              are king for moisture resistance and durability
            </li>
            <li>
              <strong>Walk-in shower tile</strong> — requires waterproofing membrane work behind the
              tile; the most technically demanding residential tile job
            </li>
            <li>
              <strong>Kitchen backsplash tile</strong> — subway tile, zellige, mosaic, and
              large-format options are all popular right now
            </li>
            <li>
              <strong>Mudroom and entryway floor tile</strong> — needs to handle Oregon mud, wet
              boots, and constant foot traffic
            </li>
            <li>
              <strong>Fireplace surround tile</strong> — decorative and heat-tolerant; slate, stone,
              and porcelain all work well
            </li>
            <li>
              <strong>Laundry room tile</strong> — often overlooked but highly functional given the
              moisture exposure
            </li>
            <li>
              <strong>Outdoor tile for covered patios</strong> — needs a frost-rated tile with slip
              resistance
            </li>
          </ul>

          <h3>What Good Tile Installation Actually Looks Like</h3>
          <p>
            There are a few things separating a properly installed tile job from a rushed one.
            First: <strong>substrate prep</strong>. Tile installed over a soft or unlevel substrate
            will crack or pop over time. Good installers use cement board or Schluter Ditra in wet
            areas — never just drywall. Second: <strong>waterproofing in showers</strong>. A shower
            that looks beautiful on day one can be destroying your framing by year three if the
            installer skipped the waterproofing membrane. Third:{" "}
            <strong>consistent grout joint spacing and flat tile plane</strong>. Lippage (where one
            tile edge is higher than its neighbor) is a sign of rushing. It looks amateur and
            creates trip hazards on floors.
          </p>

          <Callout label="Halleman's Take">
            Tile is our specialty — and the service we&apos;re most proud of. Josh&apos;s approach
            starts with substrate: if the floor or wall underneath isn&apos;t right, the tile never
            will be. We don&apos;t skip steps to save time, because cheap shortcuts come back on the
            customer.
          </Callout>

          <h3>Searching for a Tile Contractor in Eugene? Here&apos;s What to Look For</h3>
          <p>
            When you search <em>tile installation Eugene Oregon</em>,{" "}
            <em>tile contractor Eugene OR</em>, or <em>floor tile installer near me</em>, you&apos;ll
            find a mix of showrooms, flooring retailers, and actual installation contractors. Make
            sure whoever you hire:
          </p>
          <ul>
            <li>Has an active Oregon CCB license (you can verify at oregon.gov/ccb)</li>
            <li>
              Carries general liability insurance and workers&apos; comp (or is a sole operator with
              their own coverage)
            </li>
            <li>Has photos of actual completed projects — not stock images</li>
            <li>Will provide a written, itemized estimate</li>
            <li>
              Can clearly explain their substrate and waterproofing approach for wet areas
            </li>
          </ul>

          {/* ── SECTION 2: BRICK ── */}
          <h2 id="brick-laying">Brick Laying Services for Eugene Homes</h2>
          <p>
            Traditional brick laying — mortared courses of brick, used in paths, walls, veneers, or
            structural applications — is a skilled masonry trade that&apos;s genuinely hard to find
            in a smaller market like Eugene. Most general contractors don&apos;t do true brick
            laying. It requires knowledge of mortar mix ratios, joint tooling, coursing layout, and
            proper footing and drainage.
          </p>

          <h3>Where Brick Work Shows Up in Residential Projects</h3>
          <ul>
            <li>
              <strong>Brick walkways and garden paths</strong> — mortared or dry-laid over compacted
              base
            </li>
            <li>
              <strong>Brick veneer on home exteriors</strong> — thin brick applied to existing
              surfaces for curb appeal
            </li>
            <li>
              <strong>Brick fireplace surround and hearth</strong> — one of the most classic
              interior uses
            </li>
            <li>
              <strong>Retaining walls</strong> — brick or block to manage grade changes and prevent
              erosion
            </li>
            <li>
              <strong>Raised garden bed borders</strong> — both functional and architectural
            </li>
            <li>
              <strong>Steps and risers</strong> — brick or combination masonry for exterior stairs
            </li>
            <li>
              <strong>Mailbox surrounds and address features</strong> — small detail masonry that
              adds serious curb appeal
            </li>
          </ul>

          <h3>Brick vs. Concrete Pavers: What&apos;s Right for Your Eugene Property?</h3>
          <p>
            This is one of the most common questions homeowners ask. Clay brick has a warmer, more
            traditional appearance and tends to age beautifully. Concrete pavers offer more color
            and shape variety, are often more affordable, and are extremely durable. For the Pacific
            Northwest climate — wet winters, freeze-thaw cycles, moss and algae — the right choice
            depends on the application. For paths and walkways, both work well with proper base
            prep. For driveways, interlocking concrete pavers typically outperform clay brick under
            vehicle load.
          </p>

          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Clay Brick</th>
                  <th>Concrete Pavers</th>
                  <th>Flagstone / Natural Stone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Appearance</strong></td>
                  <td>Warm, classic, aged character</td>
                  <td>Consistent, many colors/shapes</td>
                  <td>Natural variation, premium look</td>
                </tr>
                <tr>
                  <td><strong>Durability</strong></td>
                  <td>Very high (25–50+ yrs)</td>
                  <td>Very high (30–50 yrs)</td>
                  <td>High (with sealing)</td>
                </tr>
                <tr>
                  <td><strong>Cost (Eugene market)</strong></td>
                  <td>$$–$$$</td>
                  <td>$$</td>
                  <td>$$$</td>
                </tr>
                <tr>
                  <td><strong>Repair ease</strong></td>
                  <td>Easy (individual pieces)</td>
                  <td>Easy (individual pieces)</td>
                  <td>Moderate (matching natural stone)</td>
                </tr>
                <tr>
                  <td><strong>PNW weather resistance</strong></td>
                  <td>Good (seal occasionally)</td>
                  <td>Excellent</td>
                  <td>Good (requires sealing)</td>
                </tr>
                <tr>
                  <td><strong>Best use</strong></td>
                  <td>Paths, walls, veneer</td>
                  <td>Patios, driveways, walks</td>
                  <td>Patios, stepping paths, pools</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ── SECTION 3: PATHS ── */}
          <h2 id="paths-walkways">Paths, Walkways &amp; Paver Patios in Eugene</h2>
          <p>
            Eugene&apos;s wet winters make one thing obvious: if you don&apos;t have a real path
            from your driveway to your front door, you&apos;re tracking mud inside from October
            through April. A properly built walkway or paver patio isn&apos;t just an aesthetic
            upgrade — it&apos;s a functional one that also adds measurable value to your home.
          </p>

          <h3>Path &amp; Patio Options We Install</h3>
          <ServiceGrid />

          <h3>Why Base Prep is Everything</h3>
          <p>
            The number one reason paver paths and patios fail in the Pacific Northwest isn&apos;t
            the material — it&apos;s the base. Oregon&apos;s clay-heavy soils expand and contract
            with moisture. A path laid directly on compacted soil or a shallow gravel bed will
            shift, sink, and heave within a few years. A proper installation includes:
          </p>
          <ol>
            <li>Excavate to a minimum of 6–8 inches below finish grade</li>
            <li>
              Install and compact a crushed gravel base (sometimes with a geotextile fabric layer)
            </li>
            <li>Add a 1-inch sand setting bed for interlocking pavers</li>
            <li>Install edge restraints on all sides</li>
            <li>
              Compact the finished surface and sweep joint sand or polymeric sand into gaps
            </li>
          </ol>
          <p>
            This is unglamorous, invisible work — but it&apos;s what determines whether your path
            looks the same in 20 years as it does the day it&apos;s installed.
          </p>

          {/* ── SECTION 4: MATERIALS ── */}
          <h2 id="materials">Tile &amp; Masonry Materials — What&apos;s What</h2>
          <p>
            If you&apos;re meeting with a contractor or shopping at a tile showroom in Eugene,
            knowing your material options saves a lot of time.
          </p>

          <h3>Tile Types</h3>
          <ul>
            <li>
              <strong>Ceramic tile:</strong> Kiln-fired clay with a glazed surface. Affordable, easy
              to work with, available in endless patterns and colors. Not as dense as porcelain —
              best for walls and low-traffic floors.
            </li>
            <li>
              <strong>Porcelain tile:</strong> Fired at higher temperature, denser, lower water
              absorption. The go-to for bathroom floors, showers, and any wet or high-traffic
              application. Available in wood-look, stone-look, and modern formats.
            </li>
            <li>
              <strong>Natural stone tile (slate, travertine, marble, quartzite):</strong> Genuine
              stone — beautiful, unique, premium. Requires sealing and more careful maintenance.
            </li>
            <li>
              <strong>Cement / encaustic tile:</strong> Very trendy right now for kitchens and
              bathrooms. Handmade look with bold patterns. Requires sealing and is more porous.
            </li>
            <li>
              <strong>Large-format tile (24&quot;×24&quot; and up):</strong> Modern look, fewer
              grout lines. More demanding installation — requires an extremely flat substrate.
            </li>
          </ul>

          <h3>Masonry Material Guide</h3>
          <ul>
            <li>
              <strong>Clay brick:</strong> Traditional fired brick — red, tan, charcoal, or mixed.
              Mortared or dry-laid. Warm appearance, long lifespan.
            </li>
            <li>
              <strong>Concrete block:</strong> Standard CMU block, ground-face, or split-face. Used
              for retaining walls, foundations, and structural applications.
            </li>
            <li>
              <strong>Concrete pavers:</strong> Manufactured in consistent shapes and sizes.
              Interlocking installation. Wide color and pattern options.
            </li>
            <li>
              <strong>Flagstone:</strong> Irregular-shaped flat natural stone — basalt, bluestone,
              limestone, quartzite. Set in sand or mortar. Irregular, natural aesthetic.
            </li>
            <li>
              <strong>Decomposed granite:</strong> Crushed stone used as a loose path surface or
              stabilized with resin binder. Low cost, natural look, needs edging.
            </li>
            <li>
              <strong>Thin stone veneer:</strong> Real or manufactured stone applied to vertical
              surfaces (walls, fireplaces, exterior). Popular and more affordable than full stone
              construction.
            </li>
          </ul>

          {/* ── SECTION 5: HIRING ── */}
          <h2 id="hiring">How to Hire the Right Contractor in Lane County</h2>
          <p>
            Eugene has a decent number of tile and masonry contractors — a quick search will return
            options. But the market is also full of sole operators who work quality but are booked
            3–6 months out, franchises that use revolving crews, and price-only estimators who get
            the job and cut corners you won&apos;t see for years.
          </p>

          <h3>The Five Questions to Ask Any Contractor</h3>
          <ol>
            <li>
              <strong>&ldquo;Can I see your CCB license number?&rdquo;</strong> Oregon requires any
              contractor doing work over $1,000 on a residential property to be licensed. Verify at
              the Oregon CCB lookup tool.
            </li>
            <li>
              <strong>
                &ldquo;What does your waterproofing process look like for this shower?&rdquo;
              </strong>{" "}
              (For wet tile work.) If they can&apos;t explain it clearly, they&apos;re probably
              skipping it.
            </li>
            <li>
              <strong>
                &ldquo;Who specifically is doing the work — you, your crew, or a
                subcontractor?&rdquo;
              </strong>{" "}
              Know who will actually be in your house.
            </li>
            <li>
              <strong>
                &ldquo;What&apos;s included in your prep before tile goes down?&rdquo;
              </strong>{" "}
              Listen for mention of substrate inspection, leveling, membrane, and backer board in
              wet areas.
            </li>
            <li>
              <strong>&ldquo;Can I see photos and speak with a past client?&rdquo;</strong> Any
              reputable contractor working in Eugene will have local references.
            </li>
          </ol>

          <h3>Red Flags to Watch For</h3>
          <ul>
            <li>Estimate provided verbally with no written breakdown</li>
            <li>
              Asking for large payment upfront before any work begins (50%+ is a red flag)
            </li>
            <li>
              Can&apos;t provide a CCB number or says they &ldquo;don&apos;t need one&rdquo; for
              the job scope
            </li>
            <li>No photos of real completed work — only stock imagery on website</li>
            <li>
              Suspiciously low bid that&apos;s 40–50% under other estimates (someone is cutting
              somewhere)
            </li>
          </ul>

          {/* ── SECTION 6: COSTS ── */}
          <h2 id="costs">Typical Costs for Tile &amp; Masonry in Eugene, Oregon</h2>
          <p>
            Pricing in the Lane County market reflects both material costs and the labor rates of a
            mid-sized Oregon city. Here are realistic ranges based on what homeowners typically see
            in Eugene — not national averages that may not apply locally.
          </p>

          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Typical Range (Labor + Materials)</th>
                  <th>Key Variables</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Bathroom floor tile (50–80 sq ft)</strong></td>
                  <td>$800–$2,200</td>
                  <td>Tile choice, demo needed, substrate condition</td>
                </tr>
                <tr>
                  <td><strong>Walk-in shower tile (full)</strong></td>
                  <td>$2,500–$6,500</td>
                  <td>Size, tile cost, niche/bench features, waterproofing system</td>
                </tr>
                <tr>
                  <td><strong>Kitchen backsplash</strong></td>
                  <td>$600–$2,000</td>
                  <td>Linear footage, tile type, outlet/switch cutouts</td>
                </tr>
                <tr>
                  <td><strong>Paver patio (200 sq ft)</strong></td>
                  <td>$3,000–$7,000</td>
                  <td>Excavation depth, drainage, paver material, edging</td>
                </tr>
                <tr>
                  <td><strong>Brick or paver walkway (50 ft)</strong></td>
                  <td>$2,000–$5,500</td>
                  <td>Width, material, grade changes, existing removal</td>
                </tr>
                <tr>
                  <td><strong>Retaining wall (20 linear ft)</strong></td>
                  <td>$3,500–$8,000+</td>
                  <td>Height, material, drainage system, soil conditions</td>
                </tr>
                <tr>
                  <td><strong>Flagstone garden path</strong></td>
                  <td>$1,500–$4,000</td>
                  <td>Stone type, length, sand vs. mortar set</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Callout label="Important Note on Pricing">
            These are ranges, not guarantees. Every job involves variables — the condition of your
            existing substrate, whether demo is included, accessibility, and material choices all
            move the number. The only way to get an accurate price is a site visit and written
            estimate. Halleman Construction provides free estimates throughout Lane County.
          </Callout>

          {/* ── SECTION 7: FAQ ── */}
          <h2 id="faq">Frequently Asked Questions — Tile, Brick &amp; Masonry in Eugene</h2>

          <div className="guide-faq">
            {faqItems.map((item, i) => (
              <div key={i} className="guide-faq-item">
                <div className="guide-faq-q">{item.q}</div>
                <div className="guide-faq-a">{item.a}</div>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          <div className="guide-divider">
            <span>Ready to Get Started?</span>
          </div>

          <div className="guide-cta">
            <h2>Get a Free Estimate from Halleman Construction</h2>
            <p>
              Family owned. Oregon CCB licensed. 15+ years serving Eugene and Lane County. Whether
              it&apos;s a bathroom tile project, a paver patio, a brick walkway, or a full remodel
              — we&apos;ll come out, look at your project, and give you a real written quote.
            </p>
            <div className="guide-cta-btns">
              <Link href="/contact" className="guide-btn-primary">
                Request Free Estimate
              </Link>
              <a href="tel:5415254133" className="guide-btn-outline">
                Call (541) 525-4133
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* ── PAGE STYLES ── */}
      <style>{`
        /* Tokens — aligned with global globals.css */
        .guide-hero,
        .guide-container,
        .guide-toc,
        .guide-faq,
        .guide-cta,
        .callout,
        .guide-table,
        .service-grid {
          --cream: #F5F0E8;
          --warm-white: #FDFAF5;
          --charcoal: #1C1C1C;
          --slate: #3D3D3D;
          --brick: #8B3A2A;
          --brick-light: #B8513C;
          --mortar: #9E9080;
          --gold: #C4933A;
          --stone: #7A7060;
          --light-stone: #D4CCBC;
          --border: #DDD5C8;
          /* DHW brand orange (from globals) */
          --orange: #d4662a;
          --dark: #0f1923;
        }

        /* ── HERO ── */
        .guide-hero {
          background: var(--charcoal);
          padding: 80px 24px 60px;
          position: relative;
          overflow: hidden;
        }
        .guide-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.03) 39px, rgba(255,255,255,0.03) 40px),
            repeating-linear-gradient(0deg,  transparent, transparent 39px, rgba(255,255,255,0.03) 39px, rgba(255,255,255,0.03) 40px);
          pointer-events: none;
        }
        .guide-hero-inner {
          max-width: 860px;
          margin: 0 auto;
          position: relative;
        }

        /* Breadcrumb */
        .guide-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
          font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          flex-wrap: wrap;
        }
        .guide-breadcrumb a {
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          transition: color 0.2s;
        }
        .guide-breadcrumb a:hover { color: var(--gold); }
        .guide-breadcrumb span[aria-hidden] { color: rgba(255,255,255,0.25); }
        .guide-breadcrumb span[aria-current] { color: rgba(255,255,255,0.75); }

        .guide-hero-eyebrow {
          font-family: 'Barlow', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .guide-hero-eyebrow::after {
          content: '';
          display: block;
          height: 1px;
          width: 48px;
          background: var(--gold);
          opacity: 0.6;
        }
        .guide-hero h1 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 5vw, 52px);
          font-weight: 900;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 24px;
          max-width: 760px;
        }
        .guide-hero h1 em {
          font-style: italic;
          color: var(--gold);
        }
        .guide-hero-sub {
          font-family: 'Barlow', sans-serif;
          font-size: 16px;
          color: var(--light-stone);
          max-width: 600px;
          line-height: 1.6;
          margin-bottom: 32px;
        }
        .guide-hero-meta {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          align-items: center;
          font-family: 'Barlow', sans-serif;
          font-size: 12px;
          color: var(--mortar);
          letter-spacing: 0.08em;
        }
        .guide-hero-meta strong { color: var(--light-stone); font-weight: 600; }

        /* ── CONTAINER ── */
        .guide-container {
          max-width: 860px;
          margin: 0 auto;
          padding: 0 24px 80px;
        }

        /* ── TOC ── */
        .guide-toc {
          background: var(--cream);
          border-left: 4px solid var(--brick);
          padding: 28px 32px;
          margin: 48px 0;
          border-radius: 0 4px 4px 0;
        }
        .guide-toc-title {
          font-family: 'Barlow', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--brick);
          margin-bottom: 16px;
        }
        .guide-toc ol {
          padding-left: 20px;
          list-style: decimal;
        }
        .guide-toc li {
          font-family: 'Barlow', sans-serif;
          font-size: 14px;
          color: var(--slate);
          margin-bottom: 8px;
          font-weight: 500;
        }
        .guide-toc li a {
          color: var(--slate);
          text-decoration: none;
          border-bottom: 1px solid var(--border);
          transition: color 0.2s, border-color 0.2s;
        }
        .guide-toc li a:hover { color: var(--brick); border-color: var(--brick); }

        /* ── ARTICLE ── */
        article { padding: 0; }

        article h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          color: var(--charcoal);
          margin: 56px 0 20px;
          line-height: 1.2;
        }
        article h2:first-of-type { margin-top: 0; }

        article h3 {
          font-family: 'Barlow', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--brick);
          margin: 36px 0 14px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        article p {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 17px;
          font-weight: 300;
          color: var(--slate);
          margin-bottom: 20px;
          max-width: 680px;
          line-height: 1.75;
        }

        article ul, article ol {
          padding-left: 22px;
          margin-bottom: 20px;
          max-width: 680px;
        }
        article li {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 16px;
          font-weight: 300;
          color: var(--slate);
          margin-bottom: 8px;
          line-height: 1.75;
        }
        article li strong { color: var(--charcoal); font-weight: 600; }
        article strong { font-weight: 600; color: var(--charcoal); }

        /* ── CALLOUT ── */
        .callout {
          border: 1px solid var(--border);
          border-left: 4px solid var(--gold);
          background: var(--cream);
          padding: 24px 28px;
          margin: 32px 0;
          border-radius: 0 4px 4px 0;
        }
        .callout-label {
          font-family: 'Barlow', sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 10px;
        }
        .callout p {
          font-size: 15px;
          color: var(--slate);
          margin: 0;
          max-width: none;
        }

        /* ── SERVICE GRID ── */
        .service-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 2px;
          margin: 32px 0;
          background: var(--border);
          border: 1px solid var(--border);
        }
        .service-card-grid {
          background: var(--warm-white);
          padding: 24px;
        }
        .service-card-icon {
          font-size: 24px;
          margin-bottom: 12px;
        }
        .service-card-grid h4 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--charcoal);
          margin-bottom: 8px;
        }
        .service-card-grid p {
          font-family: 'Barlow', sans-serif;
          font-size: 13px;
          color: var(--stone);
          margin: 0;
          line-height: 1.5;
          max-width: none;
        }

        /* ── TABLE ── */
        .guide-table-wrap {
          overflow-x: auto;
          margin: 28px 0;
        }
        .guide-table {
          width: 100%;
          border-collapse: collapse;
          font-family: 'Barlow', sans-serif;
          font-size: 14px;
        }
        .guide-table thead { background: var(--charcoal); color: #fff; }
        .guide-table th {
          padding: 14px 18px;
          text-align: left;
          font-weight: 600;
          letter-spacing: 0.04em;
          font-size: 12px;
          text-transform: uppercase;
        }
        .guide-table td {
          padding: 12px 18px;
          border-bottom: 1px solid var(--border);
          color: var(--slate);
          vertical-align: top;
        }
        .guide-table tr:nth-child(even) td { background: var(--cream); }
        .guide-table tr:last-child td { border-bottom: none; }

        /* ── FAQ ── */
        .guide-faq { margin: 0; }
        .guide-faq-item {
          border-top: 1px solid var(--border);
          padding: 24px 0;
        }
        .guide-faq-item:last-child { border-bottom: 1px solid var(--border); }
        .guide-faq-q {
          font-family: 'Barlow', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--charcoal);
          margin-bottom: 10px;
        }
        .guide-faq-a {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 15px;
          font-weight: 300;
          color: var(--slate);
          max-width: 640px;
          line-height: 1.75;
        }

        /* ── DIVIDER ── */
        .guide-divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 48px 0 0;
          color: var(--mortar);
        }
        .guide-divider::before, .guide-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }
        .guide-divider span {
          font-family: 'Barlow', sans-serif;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        /* ── CTA ── */
        .guide-cta {
          background: var(--charcoal);
          color: #fff;
          padding: 48px 40px;
          margin: 0;
          position: relative;
          overflow: hidden;
        }
        .guide-cta::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: var(--brick);
          opacity: 0.15;
          pointer-events: none;
        }
        .guide-cta h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 28px;
          color: #fff;
          margin: 0 0 12px;
        }
        .guide-cta p {
          color: var(--light-stone);
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 16px;
          font-weight: 300;
          margin-bottom: 28px;
          max-width: 520px;
        }
        .guide-cta-btns { display: flex; gap: 12px; flex-wrap: wrap; }
        .guide-btn-primary {
          display: inline-block;
          font-family: 'Barlow', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: var(--brick);
          color: #fff;
          padding: 14px 32px;
          text-decoration: none;
          transition: background 0.2s;
        }
        .guide-btn-primary:hover { background: var(--brick-light); }
        .guide-btn-outline {
          display: inline-block;
          font-family: 'Barlow', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: transparent;
          border: 2px solid rgba(255,255,255,0.3);
          color: var(--light-stone);
          padding: 14px 32px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .guide-btn-outline:hover { border-color: #fff; color: #fff; }

        /* ── RESPONSIVE ── */
        @media (max-width: 600px) {
          .guide-hero { padding: 60px 20px 48px; }
          .guide-cta { padding: 36px 24px; }
          article h2 { margin-top: 40px; }
          .guide-cta h2 { font-size: 22px; }
        }
      `}</style>
      <Footer />
    </>
  );
}