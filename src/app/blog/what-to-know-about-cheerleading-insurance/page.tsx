import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "What to Know About Cheerleading Insurance | Cheerleading Insurance",
  description:
    "Learn the essentials of cheerleading insurance: coverage types for gyms, coaches, athletes and events, cost factors, USASF requirements, and how to get the right policy.",
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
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
  "@type": "BlogPosting",
  headline: "What to Know About Cheerleading Insurance",
  datePublished: "2026-06-06",
  author: {
    "@type": "Organization",
    name: "Cheerleading Insurance",
  },
  publisher: {
    "@type": "Organization",
    name: "Cheerleading Insurance",
  },
  description:
    "Learn the essentials of cheerleading insurance: coverage types for gyms, coaches, athletes and events, cost factors, USASF requirements, and how to get the right policy.",
};

export default function WhatToKnowAboutCheerleadingInsurance() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />

      <main className="pt-24 pb-16 px-4 md:px-8 max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link href="/blog" className="hover:text-foreground transition-colors">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">What to Know About Cheerleading Insurance</span>
        </nav>

        {/* Article */}
        <article>
          {/* H1 */}
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-foreground leading-tight mb-6">
            What to Know About Cheerleading Insurance
          </h1>

          {/* Meta line */}
          <p className="text-sm text-muted-foreground mb-10">
            Published June 6, 2026 by Cheerleading Insurance
          </p>

          {/* Intro */}
          <div className="space-y-6 text-foreground/90 leading-relaxed text-lg">
            <p>
              Cheerleading is one of the most physically demanding activities in youth and
              competitive sports, with athletes performing stunts, tumbling passes, and
              pyramids that carry real injury risk. Whether you run an all-star gym, coach a
              high school squad, or organize competitions, having the right cheerleading
              insurance in place is not optional&mdash;it is a foundational part of running a
              safe and compliant program. This guide walks through the essential coverage
              types, cost considerations, and requirements you need to understand before
              purchasing a policy.
            </p>
          </div>

          {/* Section 1 */}
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-14 mb-5">
            Why Cheerleading Insurance Is Different from General Sports Insurance
          </h2>
          <div className="space-y-5 text-foreground/90 leading-relaxed">
            <p>
              Standard sports liability policies are written with low-impact activities in
              mind. Cheerleading involves aerial stunts, partner lifts, basket tosses, and
              advanced tumbling&mdash;all of which carry a higher severity of potential
              injury than most recreational sports. A general sports insurance policy may
              exclude stunt-related claims entirely or impose sublimits that leave your gym
              underinsured when a serious incident occurs.
            </p>
            <p>
              Specialized cheerleading insurance is underwritten with those unique risks in
              mind. Carriers that write cheer policies understand the difference between a
              Level 1 forward roll and a Level 5 full-twisting layout, and they price
              coverage accordingly. This specificity means fewer surprise exclusions and
              smoother claims processing when you need it most. If you are evaluating your
              current coverage, our{" "}
              <Link href="/services" className="text-primary hover:underline">
                services page
              </Link>{" "}
              provides a full breakdown of the policy types available.
            </p>
          </div>

          {/* Section 2 */}
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-14 mb-5">
            Core Coverage Types Every Cheer Program Needs
          </h2>
          <div className="space-y-5 text-foreground/90 leading-relaxed">
            <p>
              A properly structured cheerleading insurance program typically includes
              several layers of coverage working together. The two most critical are
              Commercial General Liability (CGL) and Participant Accident Medical.
            </p>
            <p>
              <strong className="text-foreground">General Liability (CGL)</strong> protects
              your gym or organization against third-party claims of bodily injury and
              property damage. If a parent trips in your lobby, or a spectator is injured at
              a competition you produce, CGL responds. Most venues and governing bodies
              require at least $1 million per occurrence in CGL coverage, and many programs
              carry higher limits.
            </p>
            <p>
              <strong className="text-foreground">Participant Accident Medical</strong>{" "}
              covers medical expenses for athletes injured during sanctioned practices,
              competitions, or events&mdash;regardless of fault. This is essential because
              CGL does not cover injuries to your own participants. Without participant
              accident coverage, an injured athlete&rsquo;s family would need to file a
              liability claim to recover medical costs, creating adversarial situations that
              accident medical avoids entirely.
            </p>
            <p>
              Beyond those core policies, many programs also carry{" "}
              <strong className="text-foreground">Abuse and Molestation Coverage</strong>,
              which is increasingly required by venues and governing bodies for youth-serving
              organizations, and{" "}
              <strong className="text-foreground">Coach Professional Liability</strong>,
              which protects instructors against claims of negligent teaching or failure to
              supervise. You can learn more about the team behind these offerings on our{" "}
              <Link href="/about" className="text-primary hover:underline">
                about page
              </Link>
              .
            </p>
          </div>

          {/* Section 3 */}
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-14 mb-5">
            Who Needs Cheerleading Insurance?
          </h2>
          <div className="space-y-5 text-foreground/90 leading-relaxed">
            <p>
              The short answer: anyone involved in running, coaching, or producing
              cheerleading activities. That includes all-star gym owners, recreational
              cheer programs, high school and college cheer coaches, competition event
              producers, camp and clinic operators, and even independent coaches offering
              private lessons.
            </p>
            <p>
              All-star gyms affiliated with the U.S. All Star Federation (USASF) must carry
              insurance that meets the organization&rsquo;s minimum coverage requirements,
              including specified liability limits and participant accident medical. School
              programs may have district-mandated minimums, and competition venues almost
              always require the event producer to name them as an additional insured on a
              valid Certificate of Insurance (COI).
            </p>
            <p>
              Even independent cheer coaches who rent floor time at a gym or offer private
              tumbling sessions should carry their own professional liability policy. The
              gym&rsquo;s insurance typically does not extend to independent contractors, and
              a single allegation of negligent instruction can jeopardize a coaching career.
            </p>
          </div>

          {/* Section 4 */}
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-14 mb-5">
            How Much Does Cheerleading Insurance Cost?
          </h2>
          <div className="space-y-5 text-foreground/90 leading-relaxed">
            <p>
              Cheerleading insurance cost depends on several factors: the type of program,
              number of participants, coverage limits, your state, and whether you need
              short-term event coverage or an annual policy. A small recreational cheer
              program with 30 athletes will have a very different premium than a
              multi-location all-star gym with 400 competitive athletes.
            </p>
            <p>
              For gyms, general liability policies typically start with per-occurrence
              limits of $1 million and aggregate limits of $2 million. Adding participant
              accident medical, abuse and molestation coverage, and property insurance
              increases the premium but closes critical gaps. Event-specific policies for
              competitions and camps are often available as short-term endorsements, which
              can be more cost-effective for producers who only run a few events per year.
            </p>
            <p>
              The most effective way to determine your exact cost is to request a quote
              tailored to your program&rsquo;s specifics. Because we work exclusively with
              cheerleading, we can provide accurate pricing quickly without the back-and-forth
              that generalist agencies require. Visit our{" "}
              <Link href="/faq" className="text-primary hover:underline">
                FAQ page
              </Link>{" "}
              for answers to common questions about coverage requirements and policy details.
            </p>
          </div>

          {/* Section 5 */}
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mt-14 mb-5">
            Choosing the Right Cheerleading Insurance Provider
          </h2>
          <div className="space-y-5 text-foreground/90 leading-relaxed">
            <p>
              Not all insurance agencies understand the cheer industry. Many gyms and
              coaches come to us after discovering that their previous policy excluded
              stunting, tumbling, or competition travel&mdash;often only finding out when
              filing a claim. When evaluating a provider, ask whether they have experience
              writing cheerleading-specific policies, whether they are licensed in your
              state, and whether their carriers hold A-rated financial strength
              classifications.
            </p>
            <p>
              Cheerleading Insurance, operated through Contractors Choice Agency, has been
              serving the cheer community since 2005. We are licensed in all 50 states and
              work exclusively with A-rated carriers. Our team understands USASF and USA
              Cheer compliance requirements, and we provide certificates of insurance and
              additional insured endorsements quickly so you never miss a deadline. Because
              this is all we do, we can quote, bind, and deliver your policy faster than a
              generalist agency that needs to research cheer-specific risk factors from
              scratch.
            </p>
          </div>

          {/* Closing */}
          <div className="mt-14 pt-10 border-t border-border">
            <p className="text-lg text-foreground/90 leading-relaxed mb-2">
              Getting the right cheerleading insurance does not have to be complicated. The
              key is working with a provider who understands the sport, knows the governing
              body requirements, and can bundle the right coverages for your specific
              program. If you are ready to secure coverage or just want to compare your
              current policy, reach out today.
            </p>
          </div>
        </article>

        {/* Bottom CTA block */}
        <div className="mt-12 rounded-2xl bg-card p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
            Get a Free Cheerleading Insurance Quote
          </h3>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Protect your gym, team, or event with coverage built specifically for
            cheerleading. No obligation, fast turnaround.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:8449675247"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Call 844-967-5247
            </a>
          </div>
        </div>
      </main>

      <StitchCTA
        h2="Ready to protect your cheer program?"
        description="Get a free, no-obligation quote tailored to your gym, team, or event. Coverage built exclusively for cheerleading."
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
