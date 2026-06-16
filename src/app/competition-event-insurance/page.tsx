import type { Metadata } from "next";
import { AlertTriangle, FileText, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { StitchHero as Hero } from "@/components/sections/StitchHero";
import { CoverageGrid as FeatureGrid } from "@/components/sections/CoverageGrid";
import { TrustSignals as TrustBar } from "@/components/sections/TrustSignals";
import { HowItWorks as Steps } from "@/components/sections/HowItWorks";
import { FAQ } from "@/components/sections/FAQ";
import { StitchCTA as CTABand } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title:
    "Competition & Event Insurance — Cheer Event Coverage | Cheerleading Insurance",
  description:
    "Comprehensive competition and event insurance for cheerleading nationals, regional qualifiers, showcases, camps, and multi-day festivals. General liability, participant medical, professional liability, and hired auto coverage. Get an event quote today.",
  openGraph: {
    title:
      "Competition & Event Insurance — Cheer Event Coverage | Cheerleading Insurance",
    description:
      "Comprehensive event liability and participant medical coverage for cheerleading competitions, showcases, and performances. From local showcases to national championships.",
    url: "https://cheerinsurance.com/competition-event-insurance",
    siteName: "Cheerleading Insurance",
    type: "website",
  },
  alternates: {
    canonical: "https://cheerinsurance.com/competition-event-insurance",
  },
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const eventTypes = [
  {
    title: "National Championships",
    description:
      "Full liability and medical coverage for large-scale national cheer competitions with thousands of participants. Our championship policies include spectator liability, venue damage protection, participant accident medical, and additional insured endorsements for arenas and convention centers hosting events with up to 20,000 attendees.",
    href: "/contact",
  },
  {
    title: "Regional Qualifiers",
    description:
      "Affordable event insurance for regional and state-level cheer competitions and bid events. Coverage scales to match your event size with general liability, participant accident medical, and instant certificates of insurance for venue requirements. Perfect for one-day and two-day qualifier formats.",
    href: "/contact",
  },
  {
    title: "Clinics & Camps",
    description:
      "Short-term coverage for cheer clinics, training camps, and instructional events. Policies can be bound for single-day sessions or multi-week summer camp programs and include stunting and tumbling instruction as covered activities. Instructor professional liability is also available.",
    href: "/contact",
  },
  {
    title: "Showcases",
    description:
      "Liability protection for cheer showcases, exhibitions, and performances. Whether your showcase is a recruiting event, a community exhibition, or a seasonal performance, our policies cover participating athletes, spectators, and venue requirements with same-day certificate delivery.",
    href: "/contact",
  },
  {
    title: "Multi-Day Festivals",
    description:
      "Extended coverage for multi-day cheer events, festivals, and conventions. These policies provide continuous liability protection across multiple venues, days, and activity types including competitions, workshops, vendor areas, and after-parties. Coverage extends to all event staff, volunteers, and contractors.",
    href: "/contact",
  },
];

const coverageCards = [
  {
    title: "General Liability",
    description:
      "$1M+ per occurrence coverage for event bodily injury, property damage, and spectator claims. Protects the event organizer, venue, and all contracted parties against third-party lawsuits arising from your cheer competition or showcase. Includes personal and advertising injury coverage.",
    href: "/contact",
  },
  {
    title: "Participant Accident Medical",
    description:
      "Medical expense coverage for athletes injured during competition activities. Pays for emergency treatment, hospital stays, surgery, and rehabilitation costs that exceed the athlete's personal health insurance limits. Coverage limits available from $5,000 to $100,000 per incident with zero deductible.",
    href: "/contact",
  },
  {
    title: "Professional Liability",
    description:
      "Coverage for event organizers, judges, and choreographers against claims of negligent decisions, scoring errors, or improper event management. Protects the professional reputations and personal assets of everyone involved in producing and officiating your cheer competition.",
    href: "/contact",
  },
  {
    title: "Hired Auto",
    description:
      "Liability for vehicles used in event setup, transportation, and operations. Covers rented trucks, passenger vans, shuttle buses, and other vehicles used to transport equipment, staff, or athletes during your event. Essential for multi-venue competitions and festivals.",
    href: "/contact",
  },
];

const claimsSteps = [
  {
    icon: <AlertTriangle className="w-6 h-6 text-white" />,
    title: "Report Incident",
    description:
      "Document the incident at the venue with our quick-report form or call our 24/7 claims line at 844-967-5247. Our event claims specialists are available around the clock during competition season to ensure rapid response when every minute counts.",
  },
  {
    icon: <FileText className="w-6 h-6 text-white" />,
    title: "Documentation",
    description:
      "Submit photos, witness statements, and medical records through our secure online portal. Our streamlined process is designed for the fast-paced competition environment, allowing you to upload evidence directly from your phone or tablet at the venue.",
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-white" />,
    title: "Resolution",
    description:
      "Claims are processed within 5-10 business days with direct payment to medical providers. We prioritize event-related claims to minimize disruption to your competition schedule and ensure injured athletes receive prompt medical care without financial delay.",
  },
];

const eventFaqs = [
  {
    question: "How much does cheer competition event insurance cost?",
    answer:
      "Cheer competition event insurance costs depend on several factors including the number of participants, number of event days, venue type, and coverage limits. A small one-day showcase with 200 participants may cost as little as $250-$500 for general liability. A large national championship with 5,000+ athletes over three days typically ranges from $2,500 to $8,000 depending on selected coverages. We offer free, no-obligation quotes tailored to your specific event details.",
  },
  {
    question: "Do venues require cheer competitions to carry insurance?",
    answer:
      "Yes. Virtually all convention centers, arenas, sports complexes, and school gymnasiums require event organizers to provide a certificate of insurance (COI) showing general liability coverage before they will allow a cheer competition to take place. Most venues require minimum $1 million per occurrence limits and require the venue be named as an additional insured. We generate and deliver COIs the same day your policy is bound.",
  },
  {
    question: "What is participant accident medical coverage for cheer events?",
    answer:
      "Participant accident medical coverage pays for medical expenses incurred by athletes who are injured while participating in your cheer competition. This includes injuries from stunting, tumbling, jumps, and other cheer activities during warm-ups and competition. Coverage kicks in after the athlete's personal health insurance pays its portion, covering deductibles, copays, and treatments that health insurance denies. Limits are available from $5,000 to $100,000 per incident.",
  },
  {
    question: "How quickly can I get a certificate of insurance for my event?",
    answer:
      "We provide same-day certificates of insurance for most cheer competition and event policies. Once you submit your event details and payment is processed, your COI is generated immediately and can be emailed directly to your venue. For rush requests, we can often turn around a quote and COI within the same phone call. Our digital platform allows you to request additional insured endorsements and download updated certificates at any time.",
  },
  {
    question: "Does event insurance cover cheerleading stunting and tumbling?",
    answer:
      "Yes. Our cheerleading event insurance policies specifically include stunting and tumbling as covered activities. This is a critical distinction from general sports event insurance, which frequently excludes high-risk cheerleading elements. Our policies cover the full range of cheerleading skills from basic tumbling passes to elite-level stunts including basket tosses, pyramids, and release moves. Coverage applies during warm-ups, competition, and any scheduled practice sessions at the event venue.",
  },
];

const footerLinks = [
  {
    title: "Quick Links",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Contact Us", href: "/contact" },
      { label: "Get a Quote", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Competition & Event Insurance for Cheerleading",
  description:
    "Comprehensive event liability and participant medical coverage for cheerleading competitions, showcases, and performances. Covers national championships, regional qualifiers, clinics, camps, and multi-day festivals.",
  provider: {
    "@type": "InsuranceAgency",
    name: "Cheerleading Insurance",
    alternateName: "Contractors Choice Agency",
    url: "https://cheerinsurance.com",
    telephone: "+18449675247",
    email: "josh@contractorschoiceagency.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12220 E Riggs Road, Suite #105",
      addressLocality: "Chandler",
      addressRegion: "AZ",
      postalCode: "85249",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    foundingDate: "2005",
  },
  serviceType: "Cheerleading Competition Event Insurance",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Event Insurance Coverage Options",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "General Liability",
          description:
            "$1M+ per occurrence coverage for event bodily injury, property damage, and spectator claims.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Participant Accident Medical",
          description:
            "Medical expense coverage for athletes injured during competition activities.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Professional Liability",
          description:
            "Coverage for event organizers, judges, and choreographers.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hired Auto Liability",
          description:
            "Liability for vehicles used in event setup, transportation, and operations.",
        },
      },
    ],
  },
};

const eventFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: eventFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function CompetitionEventInsurancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventFaqJsonLd) }}
      />

      {/* Section 1: Hero */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <Hero
        h1="Competition & Event Insurance — Protection for Every Performance"
        subtitle="Comprehensive event liability and participant medical coverage for cheerleading competitions, showcases, and performances. From local showcases to national championships."
        ctaText="Get an Event Quote"
        ctaHref="/contact"
        heroImage="/images/hero-action.png"
      />

      {/* Section 2: Elite Coverage for Elite Events */}
      <FeatureGrid
        h2="Elite Coverage for Elite Events"
        subtitle="Specialized insurance solutions for every type of cheerleading event."
        ctaText="Get a Quote"
        cards={eventTypes}
      />

      {/* Section 3: Maximum Protection */}
      <FeatureGrid
        h2="Maximum Protection"
        subtitle="Comprehensive coverage layers that shield your event from every angle."
        cards={coverageCards}
      />

      {/* Section 4: Trust Signals */}
      <TrustBar />

      {/* Section 5: Fast-Track Claims */}
      <Steps h2="Fast-Track Claims" steps={claimsSteps} />

      {/* Section 6: Flexible Pricing */}
      <section className="py-24 bg-card/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Flexible Pricing
            </p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Coverage That Fits Your Event Budget
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you are producing a small local showcase or a multi-day
              national championship, we offer pricing structures designed to work
              with your event budget. No hidden fees, no surprise charges.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background border border-border rounded-xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-lg">1</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                Per-Event Pricing
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Pay only for the coverage you need for each individual event.
                One-day showcases start at $250 with general liability and
                participant medical included. Ideal for event producers with a
                small number of annual competitions.
              </p>
            </div>
            <div className="bg-background border border-border rounded-xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-lg">2</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                Season Packages
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Bundle multiple events into a single annual policy and save up to
                30% compared to individual event pricing. Covers your entire
                competition season with one policy, one premium, and continuous
                protection across all your event dates and venues.
              </p>
            </div>
            <div className="bg-background border border-border rounded-xl p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold text-lg">3</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                Custom Programs
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                For large event producers and organizations with unique
                requirements, we build custom insurance programs that combine
                general liability, participant medical, professional liability,
                hired auto, and umbrella coverage into a tailored solution with
                flexible payment plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Event FAQ */}
      <FAQ
        eyebrow="Event Insurance"
        title="Event Insurance FAQ"
        subtitle="Everything you need to know about cheerleading competition and event insurance coverage."
        faqs={eventFaqs}
      />

      {/* Section 8: Final CTA */}
      <CTABand
        h2="Ready to Secure Your Event?"
        description="From local showcases to national championships, we provide the coverage your event needs."
        ctaText="Start Your Event Quote"
        ctaHref="/contact"
      />

      <Footer
        businessName="Cheerleading Insurance"
        description="The nation's leading specialized insurance provider for the competitive cheerleading industry. Licensed in all 50 states with A-rated carriers."
        phone="844-967-5247"
        email="josh@contractorschoiceagency.com"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
        links={footerLinks}
      />
    </>
  );
}
