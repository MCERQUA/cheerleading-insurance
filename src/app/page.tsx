import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { StitchHero } from "@/components/sections/StitchHero";
import { StateSelector } from "@/components/sections/StateSelector";
import { CoverageGrid } from "@/components/sections/CoverageGrid";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Protect Your Squad — Cheerleading Insurance That Has Your Back | Cheerleading Insurance",
  description:
    "Comprehensive cheerleading insurance coverage for gyms, teams, coaches, and athletes in every state. High-performance protection from A-rated carriers. Get a free quote today.",
};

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
      "Comprehensive general liability and property coverage designed specifically for cheerleading training facilities.",
    href: "/services#cheer-gym",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Affordable coverage for independent cheer squads, youth teams, and recreational programs.",
    href: "/services#team-squad",
  },
  {
    title: "Competition & Event",
    description:
      "One-day or multi-day coverage for cheerleading competitions, showcases, and regional events.",
    href: "/services#competition",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Protect your temporary summer camps or specialized stunt clinics with short-term liability.",
    href: "/services#camp",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Personal liability protection for independent cheer coaches, choreographers, and trainers.",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Medical coverage for individual athletes to help cover high deductibles and out-of-pocket costs.",
    href: "/services#athlete",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "The online process was seamless. I had our gym fully insured in under 15 minutes, which gave me more time to focus on our upcoming regional qualifiers.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "Finally an insurance company that actually understands what a back-handspring is. Their team answered all my questions about choreography liability.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "Best rates we've found for our competition series. Their certificate of insurance (COI) process is incredibly fast when venues need it.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "What does Cheerleading Insurance cover?",
    answer:
      "We provide comprehensive general liability, participant accident medical, professional liability, and property coverage specifically tailored for cheerleading gyms, teams, and events. Our policies include stunting and tumbling as core covered risks.",
  },
  {
    question: "Is stunting and tumbling covered?",
    answer:
      "Yes! Unlike general sports insurance policies, ours are designed with stunting and tumbling activities as core covered risks, provided safety guidelines are followed. Always verify that your policy explicitly includes these high-risk activities.",
  },
  {
    question: "Do you offer coverage for one-day events?",
    answer:
      "Absolutely. We have specialized short-term policies for competitions, clinics, and showcases that can be bound quickly. Whether you need coverage for a single day or a multi-day competition, we have flexible options.",
  },
  {
    question: "How quickly can I get a Certificate of Insurance (COI)?",
    answer:
      "Once your payment is processed, your COIs are available immediately for download and distribution to your venues or host organizations. We also offer instant digital certificates for rush requests.",
  },
  {
    question: "Are you licensed in my state?",
    answer:
      "Yes, Cheerleading Insurance is licensed and operational in all 50 US States, ensuring you have compliant coverage wherever you are based. We understand state-specific regulations and tailor policies accordingly.",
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

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <StitchHero
        h1="Protect Your Squad — Cheerleading Insurance That Has Your Back"
        subtitle="Comprehensive coverage for gyms, teams, coaches, and athletes in every state. High-performance protection for the sport's highest flyers."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="Find coverage in your state"
        secondaryHref="#states"
        heroImage="/images/hero.jpg"
      />

      {/* Section 2: State Selector */}
      <StateSelector h2="Ready to secure your program?" />

      {/* Section 3: Coverage Grid */}
      <CoverageGrid
        h2="Coverage Tailored to Your Role"
        subtitle="Specialized protection for every aspect of the cheer industry."
        ctaText="Learn More"
        cards={coverageCards}
      />

      {/* Section 4: Trust Signals */}
      <TrustSignals />

      {/* Section 5: How It Works */}
      <HowItWorks h2="Get Protected in Three Simple Steps" />

      {/* Section 6: Why Us */}
      <WhyUs
        h2='Expertise in the "Stunt" Industry'
        description="Cheerleading is an athletic powerhouse, but it comes with unique risks. From pyramid heights to high-velocity tumbling, traditional insurance often fails to understand the specific liability needs of a modern cheer gym. We specialize in athletic risk, ensuring your athletes, staff, and bottom line are protected from the unexpected."
        checks={[
          { text: "Sexual Abuse & Molestation Coverage included" },
          { text: "General Liability limits up to $10M" },
          { text: "Participant Medical coverage standard" },
          { text: "Specialized Equipment & Property riders" },
        ]}
        imageSrc="/images/hero-stunt.png"
        imageAlt="High action cheerleading stunt"
      />

      {/* Section 7: Testimonials */}
      <Testimonials
        label="Testimonials"
        title="Trusted by "
        titleAccent="Champions"
        testimonials={testimonials}
      />

      {/* Section 8: FAQ */}
      <FAQ
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Common questions about cheerleading insurance coverage, requirements, and claims."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="Don't wait for a spill to realize you need a safety net. Get a professional quote today."
        ctaText="Get Started"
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
