import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Blog — Cheerleading Insurance Insights & Guides",
  description:
    "Expert articles on cheerleading insurance coverage, gym risk management, USASF requirements, competition event insurance, coach liability, and cost guides. Stay informed with Cheerleading Insurance.",
};

const navItems = [
  { label: "Coverage", href: "/services" },
  { label: "Resources", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const blogPosts = [
  {
    title: "What to Know About Cheerleading Insurance",
    date: "June 2026",
    description:
      "A comprehensive guide to understanding cheerleading insurance requirements, coverage types, and how to choose the right policy for your program.",
    href: "/blog/what-to-know-about-cheerleading-insurance",
  },
  {
    title: "How Much Does Cheer Gym Insurance Cost in 2026?",
    date: "June 2026",
    description:
      "Breaking down the real costs of cheer gym insurance based on gym size, athlete count, coverage limits, and state requirements. Learn what factors drive your premium and how to get the most competitive rate for your facility.",
    href: "/blog",
  },
  {
    title: "USASF Insurance Requirements: What Your Gym Needs to Know",
    date: "May 2026",
    description:
      "A complete breakdown of the U.S. All Star Federation insurance mandates for member gyms, including minimum liability limits, required participant accident medical coverage, and the documentation you need to maintain compliance year-round.",
    href: "/blog",
  },
  {
    title: "Competition Event Insurance: A Complete Guide for Producers",
    date: "May 2026",
    description:
      "Everything competition producers need to know about event liability coverage, from venue additional insured requirements and COI turnaround times to multi-state event policies and catastrophic injury endorsements.",
    href: "/blog",
  },
  {
    title: "Coach Professional Liability: Why Every Cheer Coach Needs Coverage",
    date: "April 2026",
    description:
      "Why independent cheer coaches, choreographers, and tumbling instructors need their own professional liability policy. Understand what general liability does not cover and how errors and omissions insurance protects your career.",
    href: "/blog",
  },
  {
    title: "Texas Cheerleading Insurance: UIL Requirements and Compliance",
    date: "April 2026",
    description:
      "Navigating Texas-specific cheerleading insurance requirements including UIL rules, school district mandates, and the coverage minimums Texas cheer programs must carry for practices, games, and competitions.",
    href: "/blog",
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
            Cheerleading Insurance Blog
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Expert insights, guides, and industry news for cheer gym owners, coaches, and athletes.
          </p>
        </div>
      </section>

      {/* Section 3: Blog Post Cards */}
      <section className="py-24 bg-background">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl relative overflow-hidden group hover:border-primary transition-all"
              >
                <div
                  className="absolute top-0 left-0 w-0 group-hover:w-full transition-all duration-500 h-1"
                  style={{
                    background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
                  }}
                />
                <div className="p-8">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <CalendarDays className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                    {post.description}
                  </p>
                  <Link
                    href={post.href}
                    className="text-primary font-bold inline-flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: CTA */}
      <StitchCTA
        h2="Have Questions About Coverage?"
        description="Our specialists can help you understand your insurance needs."
        ctaText="Talk to a Specialist"
        ctaHref="/contact"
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
