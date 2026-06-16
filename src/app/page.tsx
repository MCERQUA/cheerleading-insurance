import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { StitchHero as Hero } from "@/components/sections/StitchHero";
import { CoverageGrid as FeatureGrid } from "@/components/sections/CoverageGrid";
import { TrustSignals as TrustBar } from "@/components/sections/TrustSignals";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs as WhyChooseUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { StitchCTA } from "@/components/sections/StitchCTA";

export const metadata: Metadata = {
  title:
    "Protect Your Squad — Cheerleading Insurance That Has Your Back | Cheerleading Insurance",
  description:
    "Comprehensive insurance coverage for cheer gyms, teams, coaches, and athletes in all 50 states. A-rated carriers. Quotes in minutes. Licensed nationwide since 2005.",
  openGraph: {
    title:
      "Protect Your Squad — Cheerleading Insurance That Has Your Back",
    description:
      "Comprehensive insurance coverage for cheer gyms, teams, coaches, and athletes in all 50 states. A-rated carriers. Quotes in minutes.",
    url: "https://cheerinsurance.com",
    siteName: "Cheerleading Insurance",
    type: "website",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "Cheerleading Insurance — Protect Your Squad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheerleading Insurance — Protect Your Squad",
    description:
      "Comprehensive insurance coverage for cheer gyms, teams, coaches, and athletes in all 50 states.",
    images: ["/og/default.png"],
  },
  alternates: {
    canonical: "https://cheerinsurance.com",
  },
};

/* ------------------------------------------------------------------ */
/*  JSON-LD Structured Data — InsuranceAgency                         */
/* ------------------------------------------------------------------ */
function InsuranceAgencyJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: "Cheerleading Insurance",
    alternateName: "Contractors Choice Agency",
    url: "https://cheerinsurance.com",
    logo: "https://cheerinsurance.com/logo.png",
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
    employee: {
      "@type": "Person",
      name: "Josh Cotner",
      jobTitle: "Insurance Agent & Agency Owner",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.2617,
      longitude: -111.8173,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    priceRange: "$$",
    image: "https://cheerinsurance.com/og/default.png",
    sameAs: ["https://linkedin.com/in/joshcotner"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cheerleading Insurance Products",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cheer Gym Insurance",
            description:
              "Complete coverage for cheerleading facilities including general liability, property, and participant medical protection.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Team & Squad Insurance",
            description:
              "Coverage for competitive and recreational cheer teams at every level from youth to college.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Competition & Event Insurance",
            description:
              "Liability and medical coverage for cheer competitions, showcases, and performances.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Camp & Clinic Insurance",
            description:
              "Short-term and seasonal coverage for cheer camps, clinics, and training events.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Coach Professional Liability",
            description:
              "Professional liability protection for cheer coaches and instructors.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Athlete Accident Insurance",
            description:
              "Medical expense coverage for individual cheerleaders during practice and competition.",
          },
        },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const coverageCards = [
  {
    title: "Cheer Gym Insurance",
    description:
      "Complete coverage for cheerleading facilities including general liability, property, and participant medical protection. Designed for all-star and recreational gyms with stunting and tumbling built in as covered activities.",
    href: "/services#cheer-gym",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Coverage for competitive and recreational cheer teams at every level from youth to college. Protects your athletes, coaches, and organization during practice, travel, and competition season.",
    href: "/services#team-squad",
  },
  {
    title: "Competition & Event Insurance",
    description:
      "Liability and medical coverage for cheer competitions, showcases, and performances. Single-day or multi-day policies available with instant certificates of insurance for venue requirements.",
    href: "/services#competition",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Short-term and seasonal coverage for cheer camps, clinics, and training events. Flexible policy periods from one day to the full summer season with participant accident medical included.",
    href: "/services#camp",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Professional liability protection for cheer coaches and instructors. Covers claims arising from instruction, choreography, and training activities whether you are independent or gym-employed.",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Medical expense coverage for individual cheerleaders during practice and competition. Helps cover deductibles, co-pays, and out-of-pocket costs from injuries sustained in cheer activities.",
    href: "/services#athlete",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Premier All-Stars, Texas",
    text: "We switched to Cheerleading Insurance last season and saved over $3,000 on our annual premium while getting better coverage. Their team understood exactly what our all-star program needed for stunting liability and participant medical. The online quote process took under 10 minutes.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Valley Cheer Academy, California",
    text: "Getting a quote was incredibly fast — I had coverage bound the same day. Their participant accident medical coverage gives parents real peace of mind during competitions. When one of our athletes needed a claim last regionals, the process was straightforward and handled within a week.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Competition Producer, Spirit Championships, Florida",
    text: "We host 12 events per year with over 5,000 athletes total. Cheerleading Insurance handles all our venue requirements and provides certificates within hours. Their understanding of event-specific liability and USA Cheer compliance requirements made them the clear choice for our competition series.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "What does cheerleading insurance cover?",
    answer:
      "Cheerleading insurance provides comprehensive coverage including general liability for bodily injury and property damage, participant accident medical for injured athletes, professional liability for coaches, and property coverage for your facility and equipment. Our policies are specifically designed to cover the unique risks of cheerleading activities including stunting, tumbling, pyramids, and basket tosses — activities that many general sports insurance policies exclude.",
  },
  {
    question: "How much does cheer gym insurance cost?",
    answer:
      "Cheer gym insurance costs vary based on your facility size, number of participants, annual revenue, and coverage limits. Typical gym policies range from $1,500 to $5,000 annually for comprehensive general liability, participant medical, and property coverage. Individual coach professional liability starts around $200 per year. Competition event policies depend on attendance and venue requirements. Contact us for a free customized quote tailored to your specific program.",
  },
  {
    question: "Do I need insurance to coach cheerleading?",
    answer:
      "Yes. Most gyms, schools, and competition organizers require coaches to carry professional liability insurance. If you are an independent coach or choreographer, your personal liability exposure is significant. Even gym-employed coaches benefit from their own professional liability policy, as the gym's coverage may not extend to individual coaching decisions. USASF and USA Cheer also have specific insurance requirements for credentialed coaches.",
  },
  {
    question: "Is stunt liability included in cheer gym insurance?",
    answer:
      "Yes. Unlike generic sports insurance, our cheer gym insurance policies include stunting, tumbling, and pyramid activities as core covered risks — not exclusions or expensive riders. This means your general liability, participant accident medical, and professional liability coverage all extend to the high-risk stunting elements that define competitive cheerleading. Coverage applies to practice, competition, and travel, provided safety guidelines are followed.",
  },
  {
    question: "How fast can I get coverage for my cheer competition?",
    answer:
      "We can provide quotes for competition and event insurance within minutes, and bind coverage the same day. Once your payment is processed, you receive instant digital certificates of insurance that you can forward directly to venues and organizers. For rush requests, our team can turn around coverage in under an hour during business hours. We recommend allowing at least 48 hours before your event to ensure all venue requirements are met.",
  },
];

const trustItems = [
  { icon: "globe", label: "Licensed in All 50 States" },
  { icon: "shield", label: "A-Rated Carriers" },
  { icon: "zap", label: "Quotes in Minutes" },
  { icon: "headset", label: "24/7 Claims Reporting" },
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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <>
      <InsuranceAgencyJsonLd />

      {/* Section 1: Hero */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <Hero
        h1="Protect Your Squad — Cheerleading Insurance That Has Your Back"
        subtitle="Comprehensive insurance coverage for cheer gyms, teams, coaches, and athletes in all 50 states. A-rated carriers. Quotes in minutes."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="View Coverage Options"
        secondaryHref="/services"
        heroImage="/images/hero-stunt.png"
        showGradient={true}
      />

      {/* Section 2: Coverage Grid */}
      <FeatureGrid
        h2="Coverage Built for the Cheer Industry"
        subtitle="From all-star gyms to weekend competitions, we offer specialized insurance products for every corner of cheerleading."
        ctaText="Learn More"
        cards={coverageCards}
      />

      {/* Section 3: Trust Signals */}
      <TrustBar />

      {/* Section 4: How It Works */}
      <HowItWorks h2="Get Protected in Three Simple Steps" />

      {/* Section 5: Why Us / Expertise */}
      <WhyChooseUs
        h2="Expertise in the Cheer Industry"
        description="With 21 years of experience through Contractors Choice Agency, we specialize exclusively in cheerleading and gymnastics insurance. Our team understands the unique risks of stunting, tumbling, and competitive cheer — and we build policies that cover them without gaps or exclusions."
        checks={[
          { text: "Licensed in all 50 states with NPN 8608479" },
          { text: "A-rated carrier partnerships for financial strength" },
          { text: "USA Cheer and USASF compliant coverage" },
          { text: "$1M+ per occurrence general liability" },
          { text: "24/7 claims reporting" },
          { text: "Instant digital certificates of insurance" },
        ]}
        imageSrc="/images/hero-gym.png"
        imageAlt="Cheerleading gym training session with athletes practicing stunts"
      />

      {/* Section 6: Testimonials */}
      <Testimonials
        label="Testimonials"
        title="Trusted by "
        titleAccent="Champions"
        testimonials={testimonials}
      />

      {/* Section 7: FAQ */}
      <FAQ
        eyebrow="Common Questions"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about cheerleading insurance coverage, requirements, and the claims process."
        faqs={faqs}
      />

      {/* Section 8: Final CTA */}
      <StitchCTA
        h2="Ready to protect your cheer program?"
        description="Join thousands of cheer gyms, teams, and coaches who trust us for specialized coverage. Get a free quote in minutes."
        ctaText="Get Started"
        ctaHref="/contact"
      />

      <Footer
        businessName="Cheerleading Insurance"
        description="Specialized insurance for the competitive cheerleading industry. Licensed in all 50 states with A-rated carriers through Contractors Choice Agency."
        phone="844-967-5247"
        email="josh@contractorschoiceagency.com"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
        links={footerLinks}
      />
    </>
  );
}
