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
  title: "Cheerleading Insurance Blog — Resources & Guides | Cheerleading Insurance",
  description:
    "Expert articles on cheerleading insurance, gym risk management, USASF requirements, state regulations, and cost guides. Stay informed with Cheerleading Insurance.",
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const blogCards = [
  {
    title: "What to Know About Cheerleading Insurance",
    description:
      "A practical guide to cheerleading insurance coverage types, cost factors, USASF requirements, and how to choose the right policy for your gym, team, or event.",
    href: "/blog/what-to-know-about-cheerleading-insurance",
  },
  {
    title: "How Much Does Cheer Gym Insurance Cost?",
    description:
      "A complete breakdown of cheerleading insurance costs by gym size, coverage type, and state. Learn what factors affect your premium and how to get the best rates.",
    href: "/blog#cheer-gym-cost",
  },
  {
    title: "USASF Insurance Requirements for 2026",
    description:
      "Everything you need to know about the U.S. All Star Federation insurance mandates for member gyms, including minimum limits and required coverage types.",
    href: "/blog#usasp-requirements",
  },
  {
    title: "USA Cheer Coverage Requirements Explained",
    description:
      "Understanding the national governing body insurance standards for registered cheer programs and coaches. What coverage limits are required and how to comply.",
    href: "/blog#usa-cheer-requirements",
  },
  {
    title: "General Liability vs. Participant Accident Medical",
    description:
      "Learn the key differences between general liability and participant accident coverage for cheerleading. Why your gym needs both for comprehensive protection.",
    href: "/blog#liability-vs-accident",
  },
  {
    title: "Coach Professional Liability: What It Covers",
    description:
      "Why every cheer coach needs professional liability insurance. Understanding errors and omissions coverage and how it protects your career and finances.",
    href: "/blog#coach-liability",
  },
  {
    title: "Competition Event Insurance Guide",
    description:
      "How to insure cheerleading competitions, showcases, and regional events. Venue requirements, additional insured endorsements, and COI best practices.",
    href: "/blog#event-insurance",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "The articles on this blog helped me understand exactly what coverage our gym needed before I even called for a quote. Very informative and specific to cheerleading.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "I send the USASF requirements article to every new coach I hire. It breaks down the insurance mandates in plain language that anyone can understand.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "Their competition insurance guide saved us from a major coverage gap at one of our venues. The resources here are written by people who actually know the cheer industry.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "What topics does the Cheerleading Insurance blog cover?",
    answer:
      "Our blog covers cheerleading insurance costs, USASF and USA Cheer requirements, state-specific regulations, general liability versus participant accident medical, coach professional liability, competition event insurance, camp and clinic coverage, risk management, and claims processes.",
  },
  {
    question: "How often do you publish new articles?",
    answer:
      "We publish new articles regularly covering the latest changes in cheerleading insurance requirements, industry regulations, and best practices for risk management in cheer programs.",
  },
  {
    question: "Can I request a specific topic?",
    answer:
      "Yes! If you have a question about cheerleading insurance that we have not covered, contact us at 844-967-5247 or josh@contractorschoiceagency.com. We are happy to address specific topics in future articles.",
  },
  {
    question: "Is the information on this blog applicable to my state?",
    answer:
      "Yes. We are licensed in all 50 states and our articles address nationwide cheerleading insurance topics. Where state-specific regulations apply, we note them clearly in the article.",
  },
  {
    question: "Can I share your articles with my gym parents?",
    answer:
      "Absolutely. Our articles are written to be accessible to gym owners, coaches, parents, and athletes. We encourage you to share them with anyone who needs to understand cheerleading insurance.",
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

export default function BlogPage() {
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
        h1="Cheerleading Insurance Blog — Expert Resources & Guides"
        subtitle="Stay informed with expert articles on cheerleading insurance requirements, costs, risk management, and industry best practices."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
        secondaryCTA="Find your state"
        secondaryHref="#states"
        heroImage="/images/hero-gym.png"
      />

      {/* Section 2: State Selector */}
      <StateSelector h2="Ready to secure your program?" />

      {/* Section 3: Blog Article Grid */}
      <CoverageGrid
        h2="Latest Articles"
        subtitle="Expert guides and resources for cheerleading insurance."
        ctaText="Read More"
        cards={blogCards}
      />

      {/* Section 4: Trust Signals */}
      <TrustSignals />

      {/* Section 5: How It Works */}
      <HowItWorks h2="Get Protected in Three Simple Steps" />

      {/* Section 6: Why Us / Content Highlight */}
      <WhyUs
        h2="Expert Insurance Resources for Cheer Programs"
        description="Our blog is written by insurance professionals who specialize exclusively in cheerleading. Every article is grounded in real-world experience insuring cheer gyms, competition events, coaches, and athletes across all 50 states. Whether you are researching USASF requirements, comparing general liability to participant accident coverage, or learning about state-specific regulations, our resources are designed to help you make informed insurance decisions."
        checks={[
          { text: "Written by cheerleading insurance specialists" },
          { text: "Covers all 50 state requirements" },
          { text: "USASF and USA Cheer compliance guides" },
          { text: "Real cost data and pricing breakdowns" },
        ]}
        imageSrc="/images/home-img0.png"
        imageAlt="Cheerleading Insurance blog resources"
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
        eyebrow="Blog"
        title="Frequently Asked Questions"
        subtitle="Common questions about our cheerleading insurance resources."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="After reading our guides, take the next step. Get a free, no-obligation quote tailored to your cheerleading insurance needs."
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
