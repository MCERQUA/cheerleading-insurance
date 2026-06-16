import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { StitchHero } from "@/components/sections/StitchHero";
import { CoverageGrid } from "@/components/sections/CoverageGrid";
import { FAQ } from "@/components/sections/FAQ";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { StitchCTA } from "@/components/sections/StitchCTA";

export const metadata: Metadata = {
  title: "Insurance Services — Cheer Gym, Team & Event Coverage | Cheerleading Insurance",
  description:
    "Comprehensive cheerleading insurance services including cheer gym liability, team & squad coverage, competition event insurance, camp & clinic policies, coach professional liability, athlete accident medical, and specialized abuse & molestation coverage. Licensed in all 50 states.",
  openGraph: {
    title: "Insurance Services — Cheer Gym, Team & Event Coverage | Cheerleading Insurance",
    description:
      "From cheer gyms to competition events, we provide specialized insurance coverage for every aspect of the cheerleading industry. Licensed in all 50 states.",
    url: "https://cheerinsurance.com/services",
    siteName: "Cheerleading Insurance",
    type: "website",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "Cheerleading Insurance Services — Gym, Team & Event Coverage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurance Services — Cheer Gym, Team & Event Coverage",
    description:
      "Specialized insurance coverage for every aspect of the cheerleading industry. Licensed in all 50 states.",
    images: ["/og/default.png"],
  },
  alternates: {
    canonical: "https://cheerinsurance.com/services",
  },
};

/* ------------------------------------------------------------------ */
/*  JSON-LD Structured Data — Service Catalog                         */
/* ------------------------------------------------------------------ */
function ServicesJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cheerleading Insurance Services",
    description:
      "Comprehensive cheerleading insurance services including cheer gym liability, team & squad coverage, competition event insurance, camp & clinic policies, coach professional liability, athlete accident medical, and specialized abuse & molestation coverage.",
    url: "https://cheerinsurance.com/services",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://cheerinsurance.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://cheerinsurance.com/services",
        },
      ],
    },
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
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Cheerleading Insurance Services",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Service",
            name: "Cheer Gym Insurance",
            description:
              "Complete facility coverage including general liability, property damage, and participant medical protection for cheerleading gyms and training centers.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Service",
            name: "Team & Squad Insurance",
            description:
              "Coverage for competitive and recreational cheer teams at every level — youth, high school, college, and all-star programs.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Service",
            name: "Competition & Event Insurance",
            description:
              "Liability and medical coverage for cheerleading competitions, showcases, and performance events of any size.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Service",
            name: "Camp & Clinic Insurance",
            description:
              "Flexible short-term and seasonal coverage for cheerleading camps, clinics, and training events.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Service",
            name: "Coach Professional Liability",
            description:
              "Professional liability and errors & omissions coverage for cheerleading coaches, choreographers, and instructors.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Service",
            name: "Athlete Accident Insurance",
            description:
              "Individual medical expense coverage for cheerleaders injured during practice, competition, or team travel.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Service",
            name: "General Liability (CGL)",
            description:
              "$1M+ per occurrence commercial general liability coverage protecting against bodily injury and property damage claims.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 8,
          item: {
            "@type": "Service",
            name: "Participant Accident Medical",
            description:
              "Medical expense coverage that pays for injuries to cheerleading participants regardless of fault, with no deductible.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 9,
          item: {
            "@type": "Service",
            name: "Abuse & Molestation Coverage",
            description:
              "Specialized SAM coverage protecting cheer programs, gyms, and staff against abuse and molestation allegations.",
            provider: {
              "@type": "InsuranceAgency",
              name: "Cheerleading Insurance",
            },
          },
        },
      ],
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

const mainServiceCards = [
  {
    title: "Cheer Gym Insurance",
    description:
      "Complete facility coverage including general liability, property damage, and participant medical protection for cheerleading gyms and training centers",
    href: "/services#cheer-gym",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Coverage for competitive and recreational cheer teams at every level — youth, high school, college, and all-star programs",
    href: "/services#team-squad",
  },
  {
    title: "Competition & Event Insurance",
    description:
      "Liability and medical coverage for cheerleading competitions, showcases, and performance events of any size",
    href: "/services#competition",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Flexible short-term and seasonal coverage for cheerleading camps, clinics, and training events",
    href: "/services#camp",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Professional liability and errors & omissions coverage for cheerleading coaches, choreographers, and instructors",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Individual medical expense coverage for cheerleaders injured during practice, competition, or team travel",
    href: "/services#athlete",
  },
];

const additionalCoverageCards = [
  {
    title: "General Liability (CGL)",
    description:
      "$1M+ per occurrence commercial general liability coverage protecting against bodily injury and property damage claims",
    href: "/services#cgl",
  },
  {
    title: "Participant Accident Medical",
    description:
      "Medical expense coverage that pays for injuries to cheerleading participants regardless of fault, with no deductible",
    href: "/services#participant-medical",
  },
  {
    title: "Abuse & Molestation Coverage",
    description:
      "Specialized SAM coverage protecting cheer programs, gyms, and staff against abuse and molestation allegations",
    href: "/services#abuse",
  },
];

const faqs = [
  {
    question: "What types of cheerleading insurance do you offer?",
    answer:
      "We offer a full range of cheerleading-specific insurance products including cheer gym insurance, team and squad coverage, competition and event insurance, camp and clinic insurance, coach professional liability, athlete accident medical, commercial general liability (CGL), participant accident medical, and abuse and molestation coverage. Each policy is designed specifically for the unique risks of cheerleading activities including stunting, tumbling, and pyramids. All coverage is provided through A-rated carriers and we are licensed in all 50 states.",
  },
  {
    question: "What does general liability insurance cover for cheerleading?",
    answer:
      "Our commercial general liability (CGL) insurance for cheerleading provides $1 million or more per occurrence coverage protecting against bodily injury to third parties such as spectators and visitors, property damage to rented facilities and third-party property, personal and advertising injury claims, and medical payments for non-participants. It is important to note that CGL does not cover injuries to your own athletes during participation — that requires separate participant accident medical coverage. A comprehensive cheer insurance program pairs CGL with participant medical and professional liability for full protection.",
  },
  {
    question: "How much participant accident medical coverage do I need?",
    answer:
      "The amount of participant accident medical coverage you need depends on your program type, the number of athletes, and whether your participants have personal health insurance. Most cheer gyms and teams carry between $25,000 and $100,000 in participant accident medical limits. This coverage pays for medical expenses resulting from injuries sustained during cheerleading activities regardless of fault, and it coordinates with the athlete's personal health insurance to cover deductibles, copays, and treatments that health insurance does not cover. Competition organizers and venues often have minimum coverage requirements as well. Our specialists can help you determine the right limits for your specific program.",
  },
  {
    question: "Do cheer coaches need professional liability insurance?",
    answer:
      "Yes. Professional liability insurance, also known as errors and omissions coverage, is essential for cheerleading coaches, choreographers, and instructors. It protects against claims arising from negligent instruction, failure to properly supervise athletes, improper stunt progression decisions, and other professional judgments. If you are an independent coach or choreographer, your personal liability exposure is significant because you cannot rely on a gym's policy to cover your individual coaching decisions. Even gym-employed coaches benefit from their own professional liability policy. USASF and USA Cheer also have specific insurance requirements for credentialed coaches working at sanctioned events.",
  },
  {
    question: "What is abuse and molestation coverage for cheer programs?",
    answer:
      "Abuse and molestation coverage, often called SAM coverage, is a specialized insurance policy that protects cheer programs, gyms, and their staff against allegations of abuse, molestation, or misconduct. This coverage pays for legal defense costs, settlements, and judgments arising from covered claims — costs that standard general liability policies typically exclude. Given that cheerleading programs work closely with minors in physically interactive coaching environments, SAM coverage is considered essential risk management. Many competition organizers, venues, and governing bodies now require this coverage as a condition of participation or facility rental.",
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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function ServicesFAQJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function ServicesPage() {
  return (
    <>
      <ServicesJsonLd />
      <ServicesFAQJsonLd />

      {/* Section 1: Hero */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <StitchHero
        h1="Comprehensive Cheerleading Insurance Services"
        subtitle="From cheer gyms to competition events, we provide specialized insurance coverage for every aspect of the cheerleading industry. Licensed in all 50 states."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        heroImage="/images/hero-action.png"
        showGradient={true}
      />

      {/* Section 2: Main Service Grid */}
      <CoverageGrid
        h2="Specialized Coverage for Every Cheer Program"
        subtitle="Tailored insurance solutions designed exclusively for the cheerleading industry — from gyms and teams to coaches and athletes."
        ctaText="Learn More"
        cards={mainServiceCards}
      />

      {/* Section 3: Trust Signals */}
      <TrustSignals />

      {/* Section 4: Additional Coverage Grid */}
      <CoverageGrid
        h2="Additional Coverage Options"
        subtitle="Essential policy endorsements and standalone coverages that round out your cheerleading insurance program."
        cards={additionalCoverageCards}
      />

      {/* Section 5: FAQ */}
      <FAQ
        eyebrow="Services"
        title="Cheerleading Insurance FAQ"
        subtitle="Common questions about our cheerleading insurance coverage options and policy details."
        faqs={faqs}
      />

      {/* Section 6: Bottom CTA */}
      <StitchCTA
        h2="Need help choosing the right coverage?"
        description="Our cheer insurance specialists are ready to help you find the perfect policy."
        ctaText="Talk to a Specialist"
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
