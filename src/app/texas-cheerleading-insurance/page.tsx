import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { StitchHero as Hero } from "@/components/sections/StitchHero";
import { CoverageGrid as FeatureGrid } from "@/components/sections/CoverageGrid";
import { TrustSignals as TrustBar } from "@/components/sections/TrustSignals";
import { WhyUs as WhyChooseUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Texas Cheerleading Insurance — TX Cheer Coverage | Cheerleading Insurance",
  description:
    "Specialized cheerleading insurance for Texas gyms, high school squads, all-star programs, coaches, and competition producers. UIL-aligned coverage. Licensed in all 50 states. Get a free Texas quote today.",
  openGraph: {
    title: "Texas Cheerleading Insurance — TX Cheer Coverage | Cheerleading Insurance",
    description:
      "Specialized cheerleading insurance for Texas gyms, high school squads, all-star programs, coaches, and competition producers. UIL-aligned coverage from A-rated carriers.",
    url: "https://cheerinsurance.com/texas-cheerleading-insurance",
    siteName: "Cheerleading Insurance",
    type: "website",
  },
  alternates: {
    canonical: "https://cheerinsurance.com/texas-cheerleading-insurance",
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
    title: "All-Star Gyms",
    description:
      "Comprehensive facility coverage for Texas all-star cheer gyms including general liability, participant medical, and stunt-specific protection.",
    href: "/services#cheer-gym",
  },
  {
    title: "High School Squads",
    description:
      "Coverage aligned with UIL requirements for Texas high school cheerleading programs and spirit squads.",
    href: "/services#team-squad",
  },
  {
    title: "Independent Coaches",
    description:
      "Professional liability and accident medical for freelance cheer coaches and choreographers across Texas.",
    href: "/services#coach",
  },
  {
    title: "Event Insurance",
    description:
      "Liability and medical coverage for cheer competitions, showcases, and camps held anywhere in Texas.",
    href: "/services#competition",
  },
];

const testimonials = [
  {
    name: "Coach Maria Delgado",
    role: "Head Coach, Austin Elite Cheer, Austin, TX",
    text: "We needed coverage that met UIL standards and also protected our competitive all-star athletes. Cheerleading Insurance delivered a policy that covers both programs seamlessly. Their team understood Texas requirements from day one.",
    rating: 5,
  },
  {
    name: "James Walker",
    role: "Gym Owner, Dallas Spirit Athletics, Dallas, TX",
    text: "After shopping around with three other providers, Cheerleading Insurance gave us the best combination of price and coverage for our 200-athlete facility. Their stunt-specific liability endorsement was exactly what our gym needed.",
    rating: 5,
  },
  {
    name: "Amber Richardson",
    role: "Competition Producer, Lone Star Cheer Classic, Houston, TX",
    text: "We host over 3,000 athletes at our annual Houston event. Cheerleading Insurance handled every venue requirement, named additional insured certificates, and provided next-day turnaround on policy changes. They know Texas competition production inside and out.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "Is cheerleading insurance required for Texas high school programs?",
    answer:
      "Yes. Texas high school cheerleading programs operating under the University Interscholastic League (UIL) are required to carry liability insurance that meets minimum coverage thresholds. Most Texas school districts also require supplemental participant accident medical coverage for all spirit squad members. Our policies are specifically designed to satisfy UIL insurance requirements and individual school district compliance standards across the state.",
  },
  {
    question: "What are the UIL insurance requirements for Texas cheerleading?",
    answer:
      "The UIL requires that all sanctioned activities, including cheerleading and spirit squads, carry general liability insurance with minimum limits typically set at $1 million per occurrence. Many Texas school districts also require additional insured endorsements naming the district, and some mandate participant accident medical coverage for each athlete. Our UIL-aligned policies include all required endorsements, certificates of insurance for school districts, and participant accident medical to ensure full compliance.",
  },
  {
    question: "How much does cheer gym insurance cost in Texas?",
    answer:
      "Cheer gym insurance costs in Texas vary based on your facility size, number of athletes, types of programs offered (recreational, all-star, tumble classes), and coverage limits. A typical Texas all-star gym with 100 to 200 athletes can expect to pay between $2,500 and $6,000 annually for a comprehensive general liability and participant accident medical package. Smaller studios or independent training facilities may pay less. Contact us for a free, customized Texas quote tailored to your specific program.",
  },
  {
    question: "Do Texas all-star gyms need special stunt liability coverage?",
    answer:
      "Yes. Standard general liability policies often exclude or limit coverage for high-risk cheerleading activities such as stunting, tumbling, and pyramid building. Texas all-star gyms should carry a policy that explicitly includes stunt-specific liability endorsements covering basket tosses, extended stunts, and advanced tumbling passes. Our policies are written with these endorsements as standard inclusions, not optional riders, so your gym is protected during every practice and competition.",
  },
  {
    question: "Can Texas cheer coaches get individual professional liability insurance?",
    answer:
      "Yes. Independent cheer coaches and choreographers in Texas can purchase individual professional liability insurance that covers claims arising from instruction errors, failure to supervise, and improper technique guidance. This coverage is essential for freelance coaches who work with multiple gyms, school programs, or private training sessions across Texas. Policies start around $200 per year and can be bound the same day you apply.",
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
  name: "Texas Cheerleading Insurance",
  description:
    "Specialized cheerleading insurance for Texas gyms, high school squads, all-star programs, coaches, and competition producers. UIL-aligned coverage from A-rated carriers.",
  provider: {
    "@type": "InsuranceAgency",
    name: "Cheerleading Insurance",
    alternateName: "Contractors Choice Agency",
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
      "@type": "State",
      name: "Texas",
    },
    url: "https://cheerinsurance.com",
  },
  serviceType: "Cheerleading Insurance",
  areaServed: {
    "@type": "State",
    name: "Texas",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Texas Cheerleading Insurance Coverage",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "All-Star Gym Insurance",
          description:
            "Comprehensive facility coverage for Texas all-star cheer gyms including general liability, participant medical, and stunt-specific protection.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "High School Squad Insurance",
          description:
            "Coverage aligned with UIL requirements for Texas high school cheerleading programs and spirit squads.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Independent Coach Insurance",
          description:
            "Professional liability and accident medical for freelance cheer coaches and choreographers across Texas.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cheer Event Insurance",
          description:
            "Liability and medical coverage for cheer competitions, showcases, and camps held anywhere in Texas.",
        },
      },
    ],
  },
};

const faqJsonLd = {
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

export default function TexasCheerleadingInsurancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />

      <Hero
        h1="Texas Cheerleading Insurance — Protecting the Spirit of the Lone Star State"
        subtitle="Specialized insurance for Texas cheer gyms, high school squads, all-star programs, and competition producers. UIL-aligned coverage. Licensed in all 50 states."
        ctaText="Get a Texas Quote"
        ctaHref="/contact"
        heroImage="/images/texas-cheerleading-insurance-img0.png"
      />

      <TrustBar />

      <FeatureGrid
        h2="Elite Coverage for Texas Athletics"
        subtitle="Specialized protection designed for the unique demands of Texas cheerleading programs."
        ctaText="Learn More"
        cards={coverageCards}
      />

      <WhyChooseUs
        h2="Texas-Grade Safety Compliance"
        description="We understand Texas-specific cheerleading requirements, from UIL regulations to the state's unique athletic association rules. Our policies are built to meet and exceed every compliance standard in the Lone Star State."
        checks={[
          { text: "UIL-aligned coverage for high school programs" },
          { text: "Texas concussion protocol compliance" },
          { text: "State-specific safety certifications covered" },
          { text: "NCAA-compliant coverage for college programs" },
        ]}
        imageSrc="/images/texas-cheerleading-insurance-img1.png"
        imageAlt="Texas cheerleading athletes performing at competition"
      />

      <Testimonials
        label="Testimonials"
        title="Trusted by "
        titleAccent="Lone Star Legends"
        testimonials={testimonials}
      />

      <FAQ
        eyebrow="Texas Cheer FAQ"
        title="Texas Cheerleading Insurance FAQ"
        subtitle="Answers to common questions about cheerleading insurance requirements, costs, and coverage options in Texas."
        faqs={faqs}
      />

      <ContactForm
        title="Get Your Texas"
        titleAccent=" Cheerleading Quote"
        subtitle="Whether you run an all-star gym in Dallas, coach a UIL high school squad in Austin, or produce competitions in Houston, we have a Texas-specific policy ready for you. Reach out today for a free, no-obligation quote."
        email="josh@contractorschoiceagency.com"
        phone="844-967-5247"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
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
