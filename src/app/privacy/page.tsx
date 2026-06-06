import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Cheerleading Insurance",
  description: "Privacy policy for Cheerleading Insurance. Learn how we collect, use, and protect your personal information.",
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

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <div className="prose prose-invert max-w-none text-muted-foreground space-y-6">
            <p>
              <strong className="text-foreground">Last updated:</strong> June 2026
            </p>
            <p>
              Cheerleading Insurance ("we," "us," or "our") operates the website cheerinsurance.com. This privacy policy describes how we collect, use, and protect your personal information when you visit our website or use our services.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, including your name, email address, phone number, business name, and insurance-related details when you request a quote or contact us through our website.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">How We Use Your Information</h2>
            <p>
              We use your information to provide insurance quotes, process coverage applications, communicate with you about your policy, and improve our services. We do not sell or rent your personal information to third parties.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
            <h2 className="text-2xl font-heading font-bold text-foreground">Contact Us</h2>
            <p>
              If you have questions about this privacy policy, contact us at josh@contractorschoiceagency.com or call 844-967-5247.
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
