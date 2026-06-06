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
  title: "Cheerleading Insurance FAQ — Frequently Asked Questions | Cheerleading Insurance",
  description:
    "Answers to common questions about cheerleading insurance coverage, costs, requirements, USASF compliance, claims, and state regulations. Get informed before you buy.",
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
      "Comprehensive facility coverage including general liability, property, and participant medical for cheerleading gyms.",
    href: "/services#cheer-gym",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Affordable liability and accident medical coverage for cheer squads, youth teams, and recreation programs.",
    href: "/services#team-squad",
  },
  {
    title: "Competition & Event",
    description:
      "Event liability for competitions, showcases, and regional cheer events with instant COI generation.",
    href: "/services#competition",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Flexible coverage for summer cheer camps, stunt clinics, and short-term programs.",
    href: "/services#camp",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Errors and omissions protection for cheer coaches, choreographers, and trainers.",
    href: "/services#coach",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Medical coverage for athletes covering deductibles and out-of-pocket treatment costs.",
    href: "/services#athlete",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "I had so many questions about what coverage our gym actually needed. The FAQ section answered most of them, and when I called, Josh walked me through the rest in minutes.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "The FAQ about professional liability versus general liability finally made the distinction clear. Every cheer coach should read this before buying insurance.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "Finding clear answers about event insurance requirements was so easy here. The FAQ about additional insured endorsements saved me hours of back-and-forth with our venues.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "How much does cheerleading insurance cost?",
    answer:
      "Cheerleading insurance costs vary based on coverage type and program size. General liability for a cheer gym typically ranges from $800 to $3,500 per year. Individual athlete coverage starts around $15 to $50 per season. Coach professional liability ranges from $200 to $600 annually. Competition event insurance is typically $300 to $2,000+ depending on the number of participants and venue requirements.",
  },
  {
    question: "Do you need insurance to start a cheer team?",
    answer:
      "Yes. Most venues require proof of general liability insurance before allowing use of their facilities. If you have athletes, you need participant accident medical coverage. If you have coaches, you need professional liability. Most states also have legal requirements for youth sports insurance coverage.",
  },
  {
    question: "What does cheerleading general liability cover?",
    answer:
      "General liability (CGL) covers bodily injury to third parties (spectators, visitors) and property damage at your facility or events. It also covers personal and advertising injury. It does NOT typically cover injuries to your own athletes during participation -- that requires separate participant accident medical coverage.",
  },
  {
    question: "Is stunting and tumbling covered?",
    answer:
      "Yes. Unlike standard sports liability policies that may exclude these activities, our cheerleading insurance policies specifically include stunting and tumbling as core covered risks. Always verify that your policy explicitly includes these high-risk activities.",
  },
  {
    question: "What are the USASF insurance requirements?",
    answer:
      "The U.S. All Star Federation requires member gyms to carry minimum $1,000,000 per occurrence general liability, participant accident medical coverage, professional liability for coaches, and abuse/molestation coverage. USASF-sanctioned events require additional event-specific liability coverage.",
  },
  {
    question: "What are the USA Cheer insurance requirements?",
    answer:
      "USA Cheer requires registered cheer programs and coaches to maintain general liability with minimum limits of $1,000,000 per occurrence, participant accident medical coverage, and professional liability for coaches. USA Cheer membership includes limited insurance coverage, but many programs need additional coverage.",
  },
  {
    question: "What is participant accident medical insurance?",
    answer:
      "Participant accident medical insurance covers medical expenses for athletes injured during cheerleading activities, including practices and competitions. It pays after the athlete's personal health insurance and covers deductibles, copays, and treatment that health insurance does not cover.",
  },
  {
    question: "What is coach professional liability insurance?",
    answer:
      "Coach professional liability insurance protects cheer coaches against claims of negligence, improper instruction, failure to properly supervise, and other professional errors. This is critical because coaches make hundreds of decisions daily about athlete safety, stunt progression, and training techniques.",
  },
  {
    question: "Do I need abuse/molestation coverage for my cheer gym?",
    answer:
      "Yes. Abuse and molestation coverage is increasingly critical for any youth-serving organization. Many competition venues, USASF, and state regulations now require it. This coverage pays for legal defense costs, settlements, and judgments related to allegations of abuse.",
  },
  {
    question: "Are you licensed in my state?",
    answer:
      "Yes. Cheerleading Insurance is licensed and operational in all 50 US States. We understand state-specific insurance regulations and tailor policies to meet local requirements wherever you operate.",
  },
  {
    question: "How quickly can I get a Certificate of Insurance (COI)?",
    answer:
      "Once your payment is processed, your COIs are available immediately for download. We can generate certificates with additional insured endorsements quickly -- often within the same business day.",
  },
  {
    question: "Can I switch my cheerleading insurance mid-year?",
    answer:
      "Yes. You can switch insurance providers at any time. Check your current policy for cancellation terms, ensure there is no gap in coverage during the transition, and make sure your new policy is active before canceling the old one. Cheer Insurance makes switching easy with instant quotes and same-day coverage.",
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

export default function FAQPage() {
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
        h1="Cheerleading Insurance FAQ — Your Questions Answered"
        subtitle="Find answers to the most common questions about cheerleading insurance coverage, costs, requirements, and claims. Still have questions? Call us at 844-967-5247."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="Find your state"
        secondaryHref="#states"
        heroImage="/images/hero-stunt.png"
      />

      {/* Section 2: State Selector */}
      <StateSelector h2="Ready to secure your program?" />

      {/* Section 3: Coverage Types */}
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

      {/* Section 6: FAQ Highlight */}
      <WhyUs
        h2="Comprehensive Cheerleading Insurance Answers"
        description="We have compiled the most frequently asked questions about cheerleading insurance based on real conversations with gym owners, coaches, competition producers, and parents across all 50 states. Our answers draw from 21 years of specialized experience in the cheerleading insurance industry. If your question is not answered below, contact us directly at 844-967-5247."
        checks={[
          { text: "Answers based on real customer questions" },
          { text: "21 years of specialized insurance experience" },
          { text: "Covers costs, requirements, and compliance" },
          { text: "USASF and USA Cheer compliant guidance" },
        ]}
        imageSrc="/images/home-img1.png"
        imageAlt="Cheerleading Insurance FAQ answers"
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
        subtitle="Everything you need to know about cheerleading insurance."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="Still have questions? Call us at 844-967-5247 or request a free quote online. Our cheer insurance specialists are ready to help."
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
