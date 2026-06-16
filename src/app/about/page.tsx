import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";
import { Award, Users, MapPin, Linkedin } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "About Us — Cheerleading Insurance Specialists | Cheerleading Insurance",
  description:
    "Cheerleading Insurance by Contractors Choice Agency has provided specialized cheerleading coverage since 2005. Founded by Josh Cotner. Licensed in all 50 states with A-rated carriers. NPN 8608479.",
  openGraph: {
    title: "About Us — Cheerleading Insurance Specialists",
    description:
      "Since 2005, Cheerleading Insurance has been the cheer industry's trusted insurance specialist. Licensed in all 50 states with A-rated carriers.",
    url: "https://cheerinsurance.com/about",
    siteName: "Cheerleading Insurance",
    type: "website",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "About Cheerleading Insurance — 21 Years of Specialized Coverage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — Cheerleading Insurance Specialists",
    description:
      "Since 2005, Cheerleading Insurance has been the cheer industry's trusted insurance specialist.",
    images: ["/og/default.png"],
  },
  alternates: {
    canonical: "https://cheerinsurance.com/about",
  },
};

/* ------------------------------------------------------------------ */
/*  JSON-LD Structured Data — AboutPage + Organization                 */
/* ------------------------------------------------------------------ */
function AboutPageJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Cheerleading Insurance",
    description:
      "Cheerleading Insurance by Contractors Choice Agency has provided specialized cheerleading coverage since 2005. Licensed in all 50 states with A-rated carriers.",
    url: "https://cheerinsurance.com/about",
    mainEntity: {
      "@type": "InsuranceAgency",
      name: "Cheerleading Insurance",
      alternateName: "Contractors Choice Agency",
      url: "https://cheerinsurance.com",
      logo: "https://cheerinsurance.com/logo.png",
      telephone: "+18449675247",
      email: "josh@contractorschoiceagency.com",
      foundingDate: "2005",
      founder: {
        "@type": "Person",
        name: "Josh Cotner",
        jobTitle: "Insurance Agent & Agency Owner",
        sameAs: ["https://linkedin.com/in/joshcotner"],
      },
      employee: {
        "@type": "Person",
        name: "Josh Cotner",
        jobTitle: "Insurance Agent & Agency Owner",
      },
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
      knowsAbout: [
        "Cheerleading Insurance",
        "Cheer Gym Insurance",
        "Competition Event Insurance",
        "Coach Professional Liability",
        "Athlete Accident Medical",
      ],
      sameAs: ["https://linkedin.com/in/joshcotner"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const trustItems = [
  { icon: <Award className="w-6 h-6" />, label: "21+ Years in Business" },
  { icon: <MapPin className="w-6 h-6" />, label: "Licensed in All 50 States" },
  { icon: <Award className="w-6 h-6" />, label: "A-Rated Carrier Partnerships" },
  { icon: <Users className="w-6 h-6" />, label: "NPN 8608479" },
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

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  return (
    <>
      <AboutPageJsonLd />

      {/* Section 1: Navbar */}
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />

      {/* Section 2: Hero */}
      <Hero
        title="About Cheerleading Insurance"
        titleAccent=""
        subtitle="The cheer industry's insurance specialist since 2005. We protect gyms, teams, coaches, and athletes nationwide with coverage built exclusively for competitive cheerleading."
        badge="21+ Years of Specialized Experience"
        primaryCTA="Get a Free Quote"
        primaryHref="/contact"
        secondaryCTA="View Our Coverage"
        secondaryHref="/services"
        phone="844-967-5247"
      />

      {/* Section 3: Our Story */}
      <WhyUs
        h2="Our Story — Built for the Cheer Industry"
        description="Contractors Choice Agency was founded in 2005 by Josh Cotner in Chandler, Arizona. What started as a general specialty insurance practice quickly found its true calling when Josh recognized that cheerleading programs across the country were being drastically underserved. Gym owners were buying generic sports liability policies that excluded stunting and tumbling. Competition producers could not find carriers who understood event-specific risk. Coaches were paying for professional liability coverage that did not account for the realities of cheerleading instruction. Josh built Cheerleading Insurance to solve every one of those problems. Over the past two decades, we have grown from a regional agency into a nationwide practice serving all-star gyms, school programs, competition producers, camp operators, and independent coaches in all 50 states. Our National Producer Number is 8608479, and we work exclusively with A-rated carriers to ensure every claim is backed by rock-solid financial strength."
        checks={[
          { text: "Founded in 2005 by Josh Cotner in Chandler, Arizona" },
          { text: "NPN 8608479 — Licensed insurance producer in all 50 states" },
          { text: "Exclusive focus on cheerleading and youth sports insurance" },
          { text: "A-rated carrier partnerships for maximum financial protection" },
          { text: "USA Cheer and USASF compliant policy structures" },
          { text: "Stunting and tumbling included as standard covered activities" },
        ]}
        imageSrc="/images/home-img0.png"
        imageAlt="Josh Cotner, founder of Cheerleading Insurance, at a cheerleading event"
      />

      {/* Section 4: Trust Signals */}
      <TrustSignals items={trustItems} />

      {/* Section 5: Mission & Values */}
      <section className="py-24 bg-background">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              What Drives Us
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Three core principles guide every policy we write and every client relationship we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1: Industry Expertise */}
            <div className="rounded-2xl border border-border bg-card p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #EB027B 0%, #F76104 100%)" }}>
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">
                Industry Expertise
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We do not dabble in cheerleading insurance — it is all we do. Our team understands the difference between a full-up liberty and a basket toss, and we know exactly which policy forms cover each one. When you call with a question about stunting liability or competition venue requirements, you will speak with someone who knows the cheer industry inside and out. This specialization means fewer coverage gaps, faster quotes, and claims handling by people who understand what happened and why.
              </p>
            </div>

            {/* Value 2: Client-First Service */}
            <div className="rounded-2xl border border-border bg-card p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #EB027B 0%, #F76104 100%)" }}>
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">
                Client-First Service
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Gym owners and coaches do not have time to chase down certificates of insurance or decipher policy language. That is our job. We provide instant digital COIs, same-day quotes during business hours, and direct phone and email access to Josh and his team. When a claim happens — whether it is a twisted ankle at practice or a venue incident at nationals — you reach a real person who already knows your account. We handle the insurance so you can focus on coaching.
              </p>
            </div>

            {/* Value 3: Nationwide Reach */}
            <div className="rounded-2xl border border-border bg-card p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: "linear-gradient(135deg, #EB027B 0%, #F76104 100%)" }}>
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">
                Nationwide Reach
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Cheerleading programs operate in every state, and so do we. Our active insurance license covers all 50 states, so whether your gym is in Texas, your competition series spans the East Coast, or your summer camp recruits athletes from coast to coast, we write a single policy or portfolio that covers every location. Multi-state compliance is built into our process from the start — no separate applications, no gaps between state lines, no surprises when a venue asks for proof of coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Josh Cotner Bio */}
      <section className="py-24 bg-card">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Meet Josh Cotner
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Josh Cotner founded Contractors Choice Agency in 2005 with a clear vision: provide insurance products that are tailored, not generic. After years of working with youth sports organizations, Josh saw that cheerleading programs faced a unique set of liability challenges that most insurance agents did not understand. Stunting, tumbling, and pyramid work create risk profiles that standard sports policies either exclude or dramatically underprice.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Josh built the Cheerleading Insurance practice from the ground up to address those gaps. He holds NPN 8608479 and maintains active licensing in all 50 states, giving his clients seamless coverage regardless of where their programs operate. His approach combines deep technical knowledge of insurance products with a genuine understanding of the cheer industry — from all-star competition rules to the safety standards set by USA Cheer and USASF.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Based in Chandler, Arizona, Josh and his team serve cheer gyms, school programs, competition producers, camp operators, and independent coaches nationwide. Every client gets direct access to Josh and his staff — no call centers, no runarounds, just knowledgeable people who return your call and solve your problem.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="tel:8449675247"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all shadow-md"
                >
                  Call 844-967-5247
                </a>
                <a
                  href="https://linkedin.com/in/joshcotner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="rounded-2xl bg-background border border-border p-8 space-y-6">
                <h3 className="text-xl font-heading font-bold text-foreground">
                  Credentials & Licensing
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>Founder & Owner</strong> — Contractors Choice Agency (est. 2005)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>NPN 8608479</strong> — National Producer Number, registered with NAIC</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>Licensed in All 50 States</strong> — Active insurance producer nationwide</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>A-Rated Carrier Partners</strong> — AM Best rated Excellent or higher</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>21+ Years Experience</strong> — Specializing in cheerleading and youth sports insurance since 2005</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "#F76104" }} />
                    <span className="text-foreground"><strong>USA Cheer & USASF Compliant</strong> — Policies meet governing body requirements</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    12220 E Riggs Rd, Chandler, AZ 85249 &middot; <a href="mailto:josh@contractorschoiceagency.com" className="text-primary hover:underline">josh@contractorschoiceagency.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: CTA */}
      <StitchCTA
        h2="Ready to protect your cheer program?"
        description="Join hundreds of cheer gyms, teams, competition producers, and coaches who trust us for specialized coverage. Get your free quote in minutes."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
      />

      {/* Section 8: Footer */}
      <Footer
        businessName="Cheerleading Insurance"
        description="The nation's leading specialized insurance provider for the competitive cheerleading industry. Licensed in all 50 states with A-rated carriers through Contractors Choice Agency."
        phone="844-967-5247"
        email="josh@contractorschoiceagency.com"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
        links={footerLinks}
      />
    </>
  );
}
