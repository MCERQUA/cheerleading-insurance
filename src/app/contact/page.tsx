import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { ContactForm } from "@/components/sections/ContactForm";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { StitchCTA } from "@/components/sections/StitchCTA";
import { Footer } from "@/components/sections/Footer";
import { Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Quote | Cheerleading Insurance",
  description:
    "Contact Cheerleading Insurance for a free, no-obligation quote. Call 844-967-5247, email josh@contractorschoiceagency.com, or fill out our online form. Licensed in all 50 states.",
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

const businessHours = [
  { day: "Monday", hours: "8:00 AM — 6:00 PM MST" },
  { day: "Tuesday", hours: "8:00 AM — 6:00 PM MST" },
  { day: "Wednesday", hours: "8:00 AM — 6:00 PM MST" },
  { day: "Thursday", hours: "8:00 AM — 6:00 PM MST" },
  { day: "Friday", hours: "8:00 AM — 6:00 PM MST" },
  { day: "Saturday", hours: "9:00 AM — 1:00 PM MST" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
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

      {/* Section 2: Simple Hero Banner */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight">
            Get in Touch
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            We&apos;re here to help you find the right cheerleading insurance coverage. Reach out today for a free, no-obligation quote.
          </p>
        </div>
      </section>

      {/* Section 3: Contact Form */}
      <ContactForm
        title="Let's Talk About"
        titleAccent=" Your Coverage"
        subtitle="Fill out the form below and one of our cheer insurance specialists will get back to you within one business day — usually much faster."
        email="josh@contractorschoiceagency.com"
        phone="844-967-5247"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
      />

      {/* Section 4: Business Hours */}
      <section className="py-16 md:py-20 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">
              Business Hours
            </h2>
            <p className="mt-2 text-muted-foreground">
              Our cheer insurance specialists are available during the following hours. Online quote requests can be submitted anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {businessHours.map((row) => (
              <div
                key={row.day}
                className="flex items-center justify-between px-5 py-4 bg-card rounded-xl border border-border"
              >
                <span className="font-medium text-sm">{row.day}</span>
                <span
                  className={`text-sm ${
                    row.hours === "Closed"
                      ? "text-muted-foreground"
                      : "text-foreground font-semibold"
                  }`}
                >
                  {row.hours}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            After-hours? Leave us a voicemail at{" "}
            <a
              href="tel:8449675247"
              className="text-primary font-semibold hover:underline"
            >
              844-967-5247
            </a>{" "}
            or submit the form above and we will respond on the next business day.
          </p>
        </div>
      </section>

      {/* Section 5: Trust Signals */}
      <TrustSignals />

      {/* Section 6: Bottom CTA */}
      <StitchCTA
        h2="Ready to protect your cheer program?"
        description="Get a free, no-obligation quote from our cheer insurance specialists. Licensed in all 50 states with A-rated carriers."
        ctaText="Get a Free Quote"
        ctaHref="/contact"
      />

      {/* Section 7: Footer */}
      <Footer
        businessName="Cheerleading Insurance"
        description="Specialized cheerleading insurance coverage for gyms, teams, coaches, and athletes nationwide through Contractors Choice Agency."
        phone="844-967-5247"
        email="josh@contractorschoiceagency.com"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
        links={footerLinks}
      />
    </>
  );
}
