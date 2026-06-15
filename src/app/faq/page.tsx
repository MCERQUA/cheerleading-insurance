import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { FAQ } from "@/components/sections/FAQ";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "FAQ — Cheerleading Insurance Questions Answered",
  description:
    "Comprehensive answers to the most common cheerleading insurance questions. Coverage requirements, costs, USASF compliance, coach liability, participant accident medical, and claims. Call 844-967-5247.",
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const faqs = [
  {
    question: "What does cheerleading insurance cover?",
    answer:
      "Cheerleading insurance provides a bundle of coverages designed for the unique risks of the sport. General liability (CGL) protects against third-party bodily injury and property damage claims at your facility or events. Participant accident medical covers treatment costs for athletes injured during practices, competitions, or sanctioned activities. Coach professional liability insures against claims of negligent instruction or failure to supervise. Most policies also include abuse and molestation coverage, which is increasingly required by venues and governing bodies for youth-serving organizations. Additional endorsements can cover property damage to your gym, equipment theft, and cyber liability.",
  },
  {
    question: "How much does cheerleading insurance cost?",
    answer:
      "Cheerleading insurance costs depend on your program type, number of participants, coverage limits, and the state where you operate. A general liability policy for a small cheer gym with 30 to 50 athletes typically runs $1,200 to $3,000 per year with $1 million per occurrence limits. Larger all-star facilities with 200 or more competitive athletes can expect premiums between $3,000 and $7,000 annually for comprehensive coverage. Individual coach professional liability policies start around $200 to $600 per year. Competition event insurance ranges from $300 for a single-day local event to over $5,000 for a multi-day national competition with thousands of attendees.",
  },
  {
    question: "Do I need insurance for my cheer gym?",
    answer:
      "Yes. Nearly every state requires cheerleading facilities to carry commercial general liability insurance, and most landlords will not lease you space without proof of coverage. If your gym is affiliated with USASF or USA Cheer, those organizations mandate specific minimum coverage levels including general liability, participant accident medical, and abuse and molestation coverage. Even without an affiliation, a single lawsuit from an injured spectator or a damaged rental property can cost tens of thousands of dollars in legal fees alone. Operating without insurance puts your business assets and personal finances at serious risk.",
  },
  {
    question: "Is cheerleading stunting covered by general liability insurance?",
    answer:
      "Standard commercial general liability policies often exclude high-hazard activities like stunting, tumbling, and basket tosses. Specialized cheerleading insurance policies from carriers that underwrite the sport will explicitly include stunting and tumbling as covered activities. It is critical to verify that your policy does not contain an exclusion for aerial stunts or cheerleading-specific skills, as many general sports liability policies do. Always request written confirmation from your broker that stunting, tumbling, pyramids, and basket tosses are included before binding coverage.",
  },
  {
    question: "What are the USASF insurance requirements for cheer gyms?",
    answer:
      "The U.S. All Star Federation requires member gyms to carry a minimum of $1,000,000 per occurrence in commercial general liability with a $2,000,000 aggregate limit. Gyms must also maintain participant accident medical coverage for all registered athletes, professional liability insurance for all coaches, and abuse and molestation coverage. USASF also requires that the insurance carrier hold an A-rating from AM Best or equivalent, and gyms must be able to produce a Certificate of Insurance naming USASF as an additional insured upon request. Failure to maintain compliant coverage can result in loss of membership and ineligibility to compete at sanctioned events.",
  },
  {
    question: "Do cheer coaches need professional liability insurance?",
    answer:
      "Yes. Coaches make dozens of safety-critical decisions every practice, from approving stunt progressions to determining whether an athlete is fit to tumble. If a parent alleges that a coach negligently instructed a stunt that resulted in injury, the coach can be named individually in a lawsuit even if the gym has its own general liability policy. Professional liability, also called errors and omissions insurance, covers legal defense costs, settlements, and judgments arising from claims of negligent instruction, improper supervision, or failure to follow safety protocols. Independent contractors and private lesson instructors especially need their own policy, as the gym insurance typically does not extend to non-employees.",
  },
  {
    question: "What is participant accident medical coverage?",
    answer:
      "Participant accident medical coverage pays for medical treatment when an athlete is injured during a covered cheerleading activity, regardless of who is at fault. It acts as secondary coverage, meaning it kicks in after the athlete's personal health insurance has paid its portion. It covers deductibles, copays, coinsurance, and treatment that the primary insurer denies. Typical policies provide benefit limits of $25,000 to $100,000 per injured participant with a deductible ranging from $0 to $250. This coverage is essential because general liability will not pay for injuries to your own athletes, and without it families must file a liability claim to recover medical costs.",
  },
  {
    question: "How quickly can I get a certificate of insurance?",
    answer:
      "Once your policy is bound and payment is processed, certificates of insurance are available immediately for download through our online portal. Standard COIs with additional insured endorsements for a single venue are typically generated the same business day. For complex requests involving multiple venues, specialized wording requirements, or endorsement modifications, turnaround is usually within 24 hours. We understand that competition venues, landlords, and event producers often require COIs on short notice, and our cheer-specific process is designed to move faster than a generalist agency.",
  },
  {
    question: "Does cheerleading insurance cover competitions and events?",
    answer:
      "Yes. Competition and event insurance is a specialized policy that covers bodily injury to spectators and participants, property damage to the venue, and personal and advertising injury arising from the event. Event producers can purchase single-event policies for a specific competition date or annual policies that cover all events in a calendar year. Coverage typically includes additional insured endorsements for each venue, and policies can be endorsed for multi-day events, travel competitions, and events held across state lines. Most venues require a minimum of $1,000,000 per occurrence and will need to be named as an additional insured on the COI before granting access.",
  },
  {
    question: "What states do you provide cheerleading insurance in?",
    answer:
      "Cheerleading Insurance, operated through Contractors Choice Agency, is licensed to write policies in all 50 US states. We hold active insurance licenses in every jurisdiction and understand the state-specific regulations that affect your coverage, from Texas UIL requirements for school programs to California's additional insured statutes. Whether your gym is in Florida, your competition tour spans six states, or your coaches operate across state lines, we can provide seamless coverage with no gaps. Our NPN is 8608479 and all policies are placed with A-rated carriers.",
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

function FAQPageJsonLd() {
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

export default function FAQPage() {
  return (
    <>
      <FAQPageJsonLd />
      {/* Section 1: Navbar */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />

      {/* Section 2: Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(150,53,154,0.5) 50%, rgba(238,15,136,0.7) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-1"
          style={{
            background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white mb-6 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about cheerleading insurance — from coverage requirements to costs and claims.
          </p>
        </div>
      </section>

      {/* Section 3: FAQ Accordion */}
      <FAQ
        eyebrow="FAQ"
        title="Cheerleading Insurance Questions"
        subtitle="Detailed answers to the questions gym owners, coaches, and event producers ask most often."
        faqs={faqs}
      />

      {/* Section 4: Contact Form */}
      <ContactForm
        title="Still Have Questions About"
        titleAccent=" Cheer Insurance?"
        subtitle="Our cheerleading insurance specialists are ready to help. Fill out the form or call us directly — we respond to all inquiries within one business day."
        fields={[
          { name: "name", label: "Name", type: "text", required: true, placeholder: "Your full name" },
          { name: "email", label: "Email", type: "email", required: true, placeholder: "your@email.com" },
          { name: "phone", label: "Phone", type: "tel", required: false, placeholder: "(844) 967-5247" },
          { name: "program", label: "Program Type", type: "text", required: false, placeholder: "e.g. All-star gym, school squad, event producer" },
          { name: "message", label: "Your Question", type: "textarea", required: true, placeholder: "Tell us what you need help with..." },
        ]}
      />

      {/* Section 5: Footer */}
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
