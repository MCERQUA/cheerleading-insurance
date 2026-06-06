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
  title: "About Cheerleading Insurance — 21 Years of Specialized Coverage | Cheerleading Insurance",
  description:
    "Cheerleading Insurance by Contractors Choice Agency has provided specialized cheerleading coverage since 2005. Licensed in all 50 states with A-rated carriers. NPN 8608479.",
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
      "General liability, property, and participant medical coverage tailored for cheerleading training facilities of all sizes.",
    href: "/services#cheer-gym",
  },
  {
    title: "Competition & Event",
    description:
      "Short-term and annual policies for cheerleading competitions, showcases, and regional events across the country.",
    href: "/services#competition",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Errors and omissions coverage that protects coaches against claims of negligence in instruction and supervision.",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Participant accident medical coverage for injuries sustained during practice, competition, and sanctioned events.",
    href: "/services#athlete",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Flexible coverage for seasonal camps, intensive clinics, and short-term cheerleading programs.",
    href: "/services#camp",
  },
  {
    title: "Abuse & Molestation Coverage",
    description:
      "Critical protection for youth-serving organizations, now required by most venues and governing bodies.",
    href: "/services#abuse",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "I switched to Cheerleading Insurance two years ago and wish I had done it sooner. Their understanding of the cheer industry is unmatched. Every question I had about stunting liability was answered on the spot.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "Josh and his team actually know what a full-up libs and basket tosses are. When you are buying liability insurance for cheerleading, that knowledge makes all the difference in getting the right coverage.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "We produce 12 competitions a year across four states. Cheerleading Insurance handles all our COIs and venue requirements seamlessly. Their multi-state licensing is a huge advantage.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "How long has Cheerleading Insurance been in business?",
    answer:
      "Cheerleading Insurance operates through Contractors Choice Agency, founded in 2005. With over 21 years of experience, we are one of the longest-serving specialized cheerleading insurance providers in the nation. Our NPN is 8608479.",
  },
  {
    question: "What states are you licensed in?",
    answer:
      "We are licensed in all 50 US states. This means we understand the specific insurance regulations and requirements wherever you operate, from Texas and California to New York and Florida.",
  },
  {
    question: "What does A-Rated Carrier mean?",
    answer:
      "A-Rated carriers are insurance companies that have received an A (Excellent) or higher financial strength rating from AM Best. This means they have the financial resources to pay claims reliably. We only work with A-rated carriers to ensure our clients receive dependable coverage.",
  },
  {
    question: "What is your NPN number?",
    answer:
      "Our National Producer Number (NPN) is 8608479. This is our unique identifier with the National Association of Insurance Commissioners and confirms our active license status in all 50 states.",
  },
  {
    question: "Who owns Cheerleading Insurance?",
    answer:
      "Cheerleading Insurance is operated by Josh Cotner through Contractors Choice Agency. Josh has over 21 years of insurance industry experience and has built the practice specifically around cheerleading and youth sports insurance.",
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

export default function AboutPage() {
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
        h1="About Cheerleading Insurance — 21 Years Protecting the Cheer Industry"
        subtitle="Since 2005, we have been the nation's only insurance agency focused exclusively on cheerleading. Licensed in all 50 states with A-rated carriers."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="View our coverage"
        secondaryHref="/services"
        heroImage="/images/hero-gym.png"
      />

      {/* Section 2: State Selector */}
      <StateSelector h2="Find coverage in your state" />

      {/* Section 3: Coverage Types */}
      <CoverageGrid
        h2="Coverage We Provide"
        subtitle="Full-spectrum cheerleading insurance from gyms to competitions."
        ctaText="Learn More"
        cards={coverageCards}
      />

      {/* Section 4: Trust Signals */}
      <TrustSignals />

      {/* Section 5: How It Works */}
      <HowItWorks h2="Get Protected in Three Simple Steps" />

      {/* Section 6: Why Us / About Story */}
      <WhyUs
        h2="Built by People Who Know Cheer"
        description="Contractors Choice Agency was founded in 2005 with a focus on specialty insurance. When we saw that cheerleading programs were being underserved by general sports insurance agencies, we built a dedicated practice around it. Today, we insure cheer gyms, all-star teams, school squads, competition producers, camps, clinics, and individual coaches across all 50 states. Our deep understanding of stunting, tumbling, and competition-specific risks means you get coverage that actually protects your program."
        checks={[
          { text: "Founded 2005 — 21 years of specialized experience" },
          { text: "NPN 8608479, Licensed in All 50 States" },
          { text: "USA Cheer & USASF compliant policies" },
          { text: "$1M+ per occurrence CGL standard" },
        ]}
        imageSrc="/images/home-img0.png"
        imageAlt="Cheerleading Insurance team and facility"
      />

      {/* Section 7: Testimonials */}
      <Testimonials
        label="Testimonials"
        title="Trusted by "
        titleAccent="Programs Nationwide"
        testimonials={testimonials}
      />

      {/* Section 8: FAQ */}
      <FAQ
        eyebrow="About Us"
        title="Frequently Asked Questions"
        subtitle="Learn more about Cheerleading Insurance and our credentials."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="Join hundreds of cheer gyms, teams, and competition producers who trust us with their insurance. Get your free quote today."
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
