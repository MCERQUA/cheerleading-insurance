import type { Metadata } from "next";
import { headingFont, bodyFont } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cheerinsurance.com"),
  title: {
    default: "Cheerleading Insurance — Protect Your Squad",
    template: "%s | Cheerleading Insurance",
  },
  description:
    "Comprehensive cheerleading insurance coverage for gyms, teams, coaches, and athletes. Licensed in all 50 states. A-rated carriers. Get a free quote today.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cheerinsurance.com",
    siteName: "Cheerleading Insurance",
    title: "Cheerleading Insurance — Protect Your Squad",
    description:
      "Comprehensive cheerleading insurance coverage for gyms, teams, coaches, and athletes in all 50 states.",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "Cheerleading Insurance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheerleading Insurance — Protect Your Squad",
    description:
      "Comprehensive cheerleading insurance coverage for gyms, teams, coaches, and athletes.",
    images: ["/og/default.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": "https://cheerinsurance.com/#organization",
    name: "Cheerleading Insurance",
    alternateName: "Contractors Choice Agency",
    url: "https://cheerinsurance.com",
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
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    priceRange: "$$",
    image: "https://cheerinsurance.com/og/default.png",
    logo: "https://cheerinsurance.com/logo.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} font-sans`}>
      <body className="antialiased">
        <LocalBusinessJsonLd />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
