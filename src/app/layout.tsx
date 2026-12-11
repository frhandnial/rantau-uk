import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : "http://localhost:3000";

const description =
  "Rantau UK connects Malaysians living in Britain: students, families, professionals and 42 community associations. Festival Rantau 2027, Sat 12 – Sun 13 June. Demo content — fictional organisation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rantau UK — Malaysian Diaspora Network UK (demo)",
  description,
  applicationName: "Rantau UK (demo)",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Rantau UK (demo)",
    title: "Rantau UK — Far from home, close at heart.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Rantau UK — Far from home, close at heart.",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1033",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      // the welcome-screen script adds a class before React starts
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
