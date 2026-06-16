import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { StitchHero as Hero } from "@/components/sections/StitchHero";
import { CoverageGrid as ServicesGrid } from "@/components/sections/CoverageGrid";
import { CoverageGrid as FeatureGrid } from "@/components/sections/CoverageGrid";
import { TrustSignals as TrustBar } from "@/components/sections/TrustSignals";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";
import { Globe, ShieldCheck, TrendingUp, FileCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Cheer Gym Insurance — Complete Facility Coverage | Cheerleading Insurance",
  description:
    "Complete cheer gym insurance coverage including general liability, equipment and property, participant accident medical, professional liability, abuse and molestation, and hired/non-owned auto. A-rated carriers. No stunting height restrictions. Licensed in all 50 states.",
  openGraph: {
    title: "Cheer Gym Insurance — Complete Facility Coverage | Cheerleading Insurance",
    description:
      "Tailored insurance for cheerleading gyms: general liability, participant medical, equipment protection, and coach professional liability. A-rated carriers. No stunting height restrictions.",
    url: "https://cheerinsurance.com/cheer-gym-insurance",
    images: [
      {
        url: "/og/cheer-gym-insurance.png",
        width: 1200,
        height: 630,
        alt: "Cheer Gym Insurance — Cheerleading Insurance",
      },
    ],
  },
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const coverageCards = [
  {
    title: "General Liability",
    description:
      "$1M+ per occurrence coverage for bodily injury and property damage claims at your cheer facility. Protects against spectator injuries, slip-and-fall incidents, and third-party property damage during practices, competitions, and everyday gym operations.",
    href: "/contact",
  },
  {
    title: "Equipment & Property",
    description:
      "Protection for your facility structure, cheer mats, spring floors, spotting equipment, and training gear. Covers theft, fire, vandalism, and natural disaster damage to the physical assets that keep your gym running.",
    href: "/contact",
  },
  {
    title: "Participant Accident Medical",
    description:
      "Medical expense coverage for athletes injured during practice, tumbling, and stunting. Pays for emergency room visits, surgery, rehabilitation, and follow-up care not fully covered by the athlete's personal health insurance.",
    href: "/contact",
  },
  {
    title: "Professional Liability",
    description:
      "Errors and omissions coverage for gym owners and instructors providing cheer training. Protects against claims of negligent instruction, failure to supervise, improper stunt progression, and other professional coaching decisions.",
    href: "/contact",
  },
  {
    title: "Abuse & Molestation Coverage",
    description:
      "SAM coverage protecting your facility and staff against abuse and molestation claims. Essential for any gym working with minors, this coverage handles legal defense costs, settlements, and judgments arising from alleged misconduct.",
    href: "/contact",
  },
  {
    title: "Hired/Non-Owned Auto",
    description:
      "Liability coverage for vehicles used in gym business operations and athlete transportation. Protects your gym when employees or coaches drive personal or rented vehicles for competitions, camps, or other gym-related activities.",
    href: "/contact",
  },
];

const trustItems = [
  { icon: <Globe className="w-6 h-6" />, label: "Licensed in All 50 States" },
  { icon: <ShieldCheck className="w-6 h-6" />, label: "A-Rated Carriers" },
  { icon: <TrendingUp className="w-6 h-6" />, label: "No Height Restrictions on Stunts" },
  { icon: <FileCheck className="w-6 h-6" />, label: "Instant Digital COIs" },
];

const whyGymCards = [
  {
    title: "No Stunting Height Restrictions",
    description:
      "Unlike many carriers, we cover cheer programs at every stunt level from Level 1 through Level 6 without height limitations. Your athletes can progress through elite stunting skills with full insurance protection at every stage of development.",
    href: "/contact",
  },
  {
    title: "A-Rated Carriers Only",
    description:
      "We partner exclusively with A-rated insurance carriers to ensure your claims are paid promptly and your coverage remains rock-solid. When a claim arises at your gym, you need a carrier with the financial strength and reputation to stand behind the policy.",
    href: "/contact",
  },
  {
    title: "Instant Digital Certificates",
    description:
      "Need a certificate of insurance for a venue, competition organizer, or landlord? Our digital COI system generates and emails certificates in minutes, not days. Add additional insured endorsements on the spot so you never miss a deadline.",
    href: "/contact",
  },
  {
    title: "Cheer-Specific Risk Management",
    description:
      "Our policies are built from the ground up for cheerleading facilities. We understand the unique risk profile of tumbling, stunting, and competitive cheer, and we structure your coverage accordingly — no dangerous gaps from generic sports insurance products.",
    href: "/contact",
  },
];

const gymFaqs = [
  {
    question: "What does cheer gym general liability insurance cover?",
    answer:
      "Cheer gym general liability insurance covers bodily injury to third parties (spectators, parents, visitors) and property damage occurring at your facility or during gym-sponsored events. It also covers personal and advertising injury claims. Typical limits start at $1 million per occurrence with a $2 million aggregate. This coverage does not pay for injuries to your own athletes during participation — that requires separate participant accident medical coverage.",
  },
  {
    question: "How much does cheer gym insurance cost per year?",
    answer:
      "Cheer gym insurance typically costs between $1,500 and $5,000 per year depending on your facility size, annual revenue, number of athletes, stunt levels, and coverage limits. A small recreational gym with basic liability may pay toward the lower end, while a large all-star facility with multiple teams, high-level stunting, and full property coverage will be toward the higher end. Contact us for a free customized quote based on your specific gym operations.",
  },
  {
    question: "Do I need separate coverage for stunting and tumbling?",
    answer:
      "With our cheerleading-specific policies, stunting and tumbling are included as standard covered activities — you do not need separate endorsements. This is a critical distinction from generic sports liability policies, which often exclude or limit coverage for stunting above a certain height. Our policies cover Level 1 through Level 6 stunting with no height restrictions.",
  },
  {
    question: "What are the USASF insurance requirements for cheer gyms?",
    answer:
      "The U.S. All Star Federation (USASF) requires member gyms to carry a minimum of $1 million per occurrence in general liability coverage, with a $2 million aggregate. USASF also requires that the policy specifically cover cheerleading activities including stunting and tumbling. Additional requirements may include participant accident medical coverage, abuse and molestation coverage, and listing USASF as an additional insured. Our policies are structured to meet or exceed all USASF insurance requirements.",
  },
  {
    question: "Can I get a certificate of insurance for my cheer gym on the same day?",
    answer:
      "Yes. Once your policy is bound, we issue digital certificates of insurance immediately through our online portal. You can generate as many COIs as you need, add additional insured endorsements (venues, competition organizers, landlords), and have them emailed directly to the requesting party — all within minutes. There is no waiting period or additional fee for standard COI requests.",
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

function ServicePageJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Cheer Gym Insurance",
    description:
      "Complete facility insurance coverage for cheerleading gyms including general liability, equipment and property, participant accident medical, professional liability, abuse and molestation coverage, and hired/non-owned auto liability.",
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
    },
    serviceType: "Cheerleading Gym Insurance",
    url: "https://cheerinsurance.com/cheer-gym-insurance",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cheer Gym Insurance Coverage Options",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "General Liability Insurance",
            description:
              "$1M+ per occurrence coverage for bodily injury and property damage claims at your cheer facility.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Equipment & Property Insurance",
            description:
              "Protection for your facility structure, cheer mats, spring floors, spotting equipment, and training gear.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Participant Accident Medical Insurance",
            description:
              "Medical expense coverage for athletes injured during practice, tumbling, and stunting.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Professional Liability Insurance",
            description:
              "Errors and omissions coverage for gym owners and instructors providing cheer training.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Abuse & Molestation Coverage",
            description:
              "SAM coverage protecting your facility and staff against abuse and molestation claims.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hired/Non-Owned Auto Insurance",
            description:
              "Liability coverage for vehicles used in gym business operations and athlete transportation.",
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

function FAQJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: gymFaqs.map((faq) => ({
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

export default function CheerGymInsurancePage() {
  return (
    <>
      <ServicePageJsonLd />
      <FAQJsonLd />

      {/* Section 1: Hero */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <Hero
        h1="Cheer Gym Insurance — Complete Protection for Your Facility"
        subtitle="Tailored coverage for cheerleading gyms including general liability, participant medical, equipment protection, and coach professional liability. A-rated carriers. No stunting height restrictions."
        ctaText="Get a Gym Quote"
        ctaHref="/contact"
        heroImage="/images/hero-gym.png"
      />

      {/* Section 2: Coverage Grid — Services */}
      <ServicesGrid
        h2="Elite Coverage for Every Aspect of Your Gym"
        subtitle="Six essential coverage types designed specifically for cheerleading facilities."
        ctaText="Get a Quote"
        cards={coverageCards}
      />

      {/* Section 3: Trust Signals */}
      <TrustBar items={trustItems} />

      {/* Section 4: Why Professional Gyms Choose Us */}
      <FeatureGrid
        h2="Why Professional Gyms Choose Us"
        subtitle="Purpose-built advantages that set our cheer gym insurance apart from generic sports policies."
        cards={whyGymCards}
      />

      {/* Section 5: How It Works */}
      <HowItWorks h2="Protect Your Gym in Three Simple Steps" />

      {/* Section 6: FAQ */}
      <FAQ
        eyebrow="Cheer Gym Insurance"
        title="Frequently Asked Questions"
        subtitle="Common questions about insurance coverage for cheerleading gym facilities."
        faqs={gymFaqs}
      />

      {/* Section 7: Contact Form CTA */}
      <ContactForm
        title="Get Your"
        titleAccent=" Gym Quote"
        subtitle="Tell us about your cheerleading facility and we will build a customized insurance proposal. Most gyms receive their quote within one business day."
      />

      {/* Section 8: Bottom CTA */}
      <StitchCTA
        h2="Ready to Protect Your Cheer Gym?"
        description="Get a customized insurance quote for your cheerleading facility. Coverage can be bound today."
        ctaText="Get Your Gym Quote"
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
