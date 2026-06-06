import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Cheerleading Insurance",
  description: "Terms of service for Cheerleading Insurance. Read our terms and conditions for using cheerinsurance.com and our insurance services.",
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

export default function TermsPage() {
  return (
    <>
      <Navbar
        businessName="Cheerleading Insurance"
        logoSrc="/logo.png"
        phone="844-967-5247"
        navItems={navItems}
        cta={{ label: "Get a Quote", href: "/contact" }}
      />
      <main className="min-h-screen bg-background">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-24 md:py-32">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
            Terms of Service
          </h1>
          <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
            <p>
              <strong className="text-foreground">Last updated:</strong> June 2026
            </p>
            <p>
              By accessing and using cheerinsurance.com, you agree to be bound by these terms of service. If you do not agree with any part of these terms, you should not use our website.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Services</h2>
            <p>
              Cheerleading Insurance provides insurance quoting and brokerage services for the cheerleading industry. We are an insurance agency operating through Contractors Choice Agency (NPN 8608479), licensed in all 50 states. We are not an insurance carrier. Actual insurance policies are issued by third-party A-rated carriers.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Quotes and Pricing</h2>
            <p>
              Quotes provided through our website are estimates based on the information you supply. Final pricing and coverage terms are subject to underwriting review by the issuing carrier. Quotes are not binding until a policy is issued and premium is paid.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Limitation of Liability</h2>
            <p>
              Cheerleading Insurance provides this website and its content on an "as is" basis. We make no warranties, expressed or implied, regarding the accuracy, completeness, or reliability of the content. We are not liable for any damages arising from your use of this website.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Contact</h2>
            <p>
              For questions about these terms, contact us at josh@contractorschoiceagency.com or call 844-967-5247.
            </p>
          </div>
        </div>
      </main>
      <Footer
        businessName="Cheerleading Insurance"
        description="The nation's leading specialized insurance provider for the competitive cheerleading industry."
        phone="844-967-5247"
        email="josh@contractorschoiceagency.com"
        address="12220 E Riggs Rd, Chandler, AZ 85249"
        links={footerLinks}
      />
    </>
  );
}
