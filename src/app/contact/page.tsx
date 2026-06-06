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
  title: "Contact Cheerleading Insurance — Get a Free Quote | Cheerleading Insurance",
  description:
    "Contact Cheerleading Insurance for a free quote. Call 844-967-5247 or fill out our online form. Licensed in all 50 states. Quotes in minutes from A-rated carriers.",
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
      "Comprehensive facility coverage including general liability, property, and participant medical for cheerleading training gyms.",
    href: "/services#cheer-gym",
  },
  {
    title: "Competition & Event",
    description:
      "One-day or multi-day event liability for cheerleading competitions, showcases, and regional events.",
    href: "/services#competition",
  },
  {
    title: "Coach Professional Liability",
    description:
      "Personal liability protection for independent cheer coaches, choreographers, and trainers.",
    href: "/services#coach",
  },
  {
    title: "Team & Squad Insurance",
    description:
      "Affordable coverage for independent cheer squads, youth teams, and recreational programs.",
    href: "/services#team-squad",
  },
  {
    title: "Camp & Clinic Insurance",
    description:
      "Flexible policies for summer cheer camps, stunt clinics, and short-term training programs.",
    href: "/services#camp",
  },
  {
    title: "Athlete Accident Insurance",
    description:
      "Medical coverage for individual athletes to help cover deductibles and out-of-pocket costs.",
    href: "/services#athlete",
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Gym Owner, Elite Cheer Texas",
    text: "I called Cheerleading Insurance and had a comprehensive quote for our gym within 30 minutes. Their team understood exactly what coverage we needed for our all-star program.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Head Coach, Florida Spirits",
    text: "The response time was incredible. I submitted the form online and got a call back the same day with a tailored policy that covered all my coaching activities.",
    rating: 5,
  },
  {
    name: "Lindsey Wu",
    role: "Event Coordinator, West Coast Nationals",
    text: "Working with Josh and the team was effortless. They handled our multi-state event insurance needs and had COIs ready for every venue on our tour.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "How do I get a cheerleading insurance quote?",
    answer:
      "You can get a quote three ways: call us at 844-967-5247, fill out our online contact form above, or email josh@contractorschoiceagency.com. Most quotes are returned the same day.",
  },
  {
    question: "How long does it take to get a quote?",
    answer:
      "Standard cheer gym insurance quotes are typically returned same-day. Complex competition or multi-location policies may take 1-2 business days. We shop multiple A-rated carriers to find you the best coverage at the most competitive price.",
  },
  {
    question: "What information do I need for a quote?",
    answer:
      "For a gym quote, you will need your business name, address, number of athletes, types of activities (stunting, tumbling), and your current coverage details if switching. For event quotes, you will need the event date, venue, expected attendance, and venue insurance requirements.",
  },
  {
    question: "Can I get insurance online?",
    answer:
      "Yes. You can get a quote, compare coverage options, and purchase your policy entirely online. For more complex policies, our specialists are available by phone at 844-967-5247 to guide you through the process.",
  },
  {
    question: "What are your business hours?",
    answer:
      "We are available Monday through Friday 8am to 6pm MST, and Saturday 9am to 1pm MST. You can submit quote requests online 24/7 and we will respond on the next business day.",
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

export default function ContactPage() {
  return (
    <>
      {/* Section 1: Hero with Contact Focus */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <StitchHero
        h1="Contact Cheerleading Insurance — Get Your Free Quote Today"
        subtitle="Call us at 844-967-5247 or fill out the form below. Our cheer insurance specialists are ready to help you find the right coverage."
        ctaText="Call 844-967-5247"
        ctaHref="tel:8449675247"
        secondaryCTA="Find your state"
        secondaryHref="#states"
        heroImage="/images/hero-action.png"
      />

      {/* Section 2: State Selector */}
      <StateSelector h2="Ready to secure your program?" />

      {/* Section 3: Coverage Quick Links */}
      <CoverageGrid
        h2="Coverage You Can Request"
        subtitle="Select a coverage type below to learn more, or request a custom quote."
        ctaText="Learn More"
        cards={coverageCards}
      />

      {/* Section 4: Trust Signals */}
      <TrustSignals />

      {/* Section 5: How It Works */}
      <HowItWorks h2="Get Protected in Three Simple Steps" />

      {/* Section 6: Contact Form Section */}
      <WhyUs
        h2="Get in Touch With Our Team"
        description="Fill out the form to request your free cheerleading insurance quote. Our specialists will contact you within one business day with a tailored coverage proposal. You can also reach us directly at 844-967-5247 or josh@contractorschoiceagency.com."
        checks={[
          { text: "Free quotes with no obligation" },
          { text: "Same-day response for standard policies" },
          { text: "Licensed specialists in all 50 states" },
          { text: "24/7 online quote request available" },
        ]}
        imageSrc="/images/home-img1.png"
        imageAlt="Cheerleading Insurance contact and quote request"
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
        eyebrow="Contact"
        title="Frequently Asked Questions"
        subtitle="Common questions about getting a quote and reaching our team."
        faqs={faqs}
      />

      {/* Section 9: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your program?"
        description="Call us at 844-967-5247 or request a quote online. Free, no-obligation quotes from A-rated carriers."
        ctaText="Get Started"
        ctaHref="tel:8449675247"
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
