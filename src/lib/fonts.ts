import { Inter, Outfit } from "next/font/google";

// Cheerleading Insurance — Bold, energetic, athletic
// Heading: Outfit (bold, modern, athletic feel)
// Body: Inter (clean, highly readable)

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const headingFont = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
