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
  title: "Cheerleading Insurance Services — Gym, Team, Coach & Event Coverage | Cheerleading Insurance",
  description:
    "Full-spectrum cheerleading insurance services: cheer gym insurance, team & squad coverage, competition event insurance, camp & clinic policies, coach professional liability, athlete accident medical, and more.",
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
      "Complete facility coverage including general liability ($1M+ per occurrence), property protection for gym equipment, participant accident medical, and abuse/molestation coverage. Designed for all-star and recreational cheerleading gyms.",
    href: "/services#cheer-gym",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Affordable liability and accident medical coverage for independent cheer squads, school teams, and youth recreation programs. Covers practices, games, and sanctioned competitions.",
    href: "/services#team-squad",
  },
  {
    title: "Competition & Event Insurance",
    description:
      "Short-term and annual event liability for cheerleading competitions, showcases, regional qualifiers, and national championships. Venue additional insured endorsements included.",
    href: "/services#competition",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Flexible policies for summer cheer camps, intensive stunt clinics, and short-term training programs. Available as annual or per-event coverage with instant COI generation.",
    href: "/services#camp",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Errors and omissions insurance protecting coaches against claims of negligent instruction, failure to supervise, improper stunt progression, and other professional decisions. Essential for independent coaches.",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Participant accident medical coverage that pays for injuries sustained during cheerleading activities. Covers deductibles, copays, and treatments not covered by personal health insurance.",
    href: "/services#athlete",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "We switched from a general sports policy to Cheerleading Insurance and saved money while getting better coverage. The stunting and tumbling inclusion was a game-changer for our facility.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "As an independent coach, I needed my own professional liability policy. Cheerleading Insurance had me covered in under 10 minutes with a policy that actually understands cheerleading instruction.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "We produce 12 cheer competitions a year. Their event insurance is flexible enough for our one-day qualifiers and our three-day national championships. COIs are instant.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "What types of cheerleading insurance do you offer?",
    answer:
      "We offer comprehensive coverage including general liability (CGL), participant accident medical, coach professional liability, competition event insurance, camp and clinic insurance, team and squad coverage, abuse and molestation coverage, and athlete accident insurance. All policies are specifically designed for cheerleading activities including stunting and tumbling.",
  },
  {
    question: "What does cheerleading general liability cover?",
    answer:
      "Cheerleading general liability (CGL) covers bodily injury to third parties (spectators, visitors) and property damage at your facility or events. It also covers personal and advertising injury. It does not cover injuries to your own athletes during participation — that requires separate participant accident medical coverage.",
  },
  {
    question: "Do I need both general liability and professional liability?",
    answer:
      "Yes. General liability covers bodily injury and property damage claims. Professional liability covers claims related to coaching decisions and professional actions. A comprehensive cheerleading insurance program includes both, plus participant accident medical.",
  },
  {
    question: "What is participant accident medical insurance?",
    answer:
      "Participant accident medical insurance covers medical expenses for athletes injured during cheerleading activities. It pays after the athlete's personal health insurance and covers deductibles, copays, and treatment that health insurance does not cover.",
  },
  {
    question: "Does your coverage include stunting and tumbling?",
    answer:
      "Yes. Unlike standard sports liability policies that may exclude these activities, our cheerleading insurance policies specifically include stunting and tumbling as core covered risks. This is one of the key advantages of working with a cheerleading insurance specialist.",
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

export default function ServicesPage() {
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
        h1="Cheerleading Insurance Services — Full-Spectrum Coverage for Your Program"
        subtitle="From gym liability to competition event insurance, we offer specialized policies designed exclusively for the cheerleading industry."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="Find your state"
        secondaryHref="#states"
        heroImage="/images/hero-action.png"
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
        h2="Why Cheer Programs Choose Us"
        description="Cheerleading Insurance is the only nationwide agency that focuses exclusively on cheerleading. We understand the unique risks of stunting, tumbling, and competition events because it is all we do. Our policies include stunting and tumbling as standard covered activities, with limits up to $10M and instant digital certificates of insurance."
        checks={[
          { text: "Stunting and tumbling included as standard coverage" },
          { text: "USA Cheer & USASF compliant policies" },
          { text: "$1M+ per occurrence CGL with limits up to $10M" },
          { text: "Instant digital certificates of insurance" },
        ]}
        imageSrc="/images/hero-gym.png"
        imageAlt="Modern cheer gym with safety equipment"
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
        eyebrow="Services"
        title="Frequently Asked Questions"
        subtitle="Common questions about our cheerleading insurance coverage options."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="Get a customized insurance quote for your cheer gym, team, competition, or coaching practice. Quotes in minutes from A-rated carriers."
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
