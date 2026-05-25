import type { Metadata } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import Script from "next/script";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | 3B Consulting SARL",
    default: "3B Consulting SARL | Banking Technology Consultancy, Luxembourg",
  },
  description:
    "3B Consulting SARL is a boutique banking technology consultancy based in Luxembourg, specialising in Temenos implementation, digital transformation, and IT architecture for EU banks.",
  openGraph: {
    siteName: "3B Consulting SARL",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerifDisplay.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        {/* Plausible analytics — PLACEHOLDER: update domain when live */}
        <Script
          defer
          data-domain="3bconsulting.lu"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
