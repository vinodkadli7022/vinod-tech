import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { PROFILE, SITE_URL } from "@/lib/content";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

const name = `${PROFILE.firstName} ${PROFILE.lastName}`;
const title = `${name} | Full-Stack & AI Engineer`;
const description = "Vinodkumar Kadli is a full-stack and AI engineer in Bengaluru building AI agents, evaluated content pipelines, full-stack products, and interactive web games.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${name}` },
  description,
  authors: [{ name }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: name,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#f8f9f3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
