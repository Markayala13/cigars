import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ageGateScript } from "@/components/sites/donluis/content";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const description =
  "Don Luis Cigars offers handmade cigars and live cigar rolling for weddings, corporate events, and private celebrations. Phoenix, Arizona, crafting cigars by hand since 1999.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the deployed origin so social links resolve to it
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Handmade Cigars & Live Cigar Rolling in Phoenix, Arizona | Don Luis Cigars",
  description,
  icons: {
    icon: [{ url: "/sites/donluis/img/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: "Don Luis Cigars | Handmade Cigars & Live Cigar Rolling",
    description: "Handmade cigars and live cigar rolling for weddings, corporate events, and private celebrations in Phoenix, Arizona.",
    siteName: "Don Luis Cigars",
  },
  twitter: {
    card: "summary",
    title: "Don Luis Cigars | Handmade Cigars & Live Cigar Rolling",
    description: "Handmade cigars and live cigar rolling for weddings, corporate events, and private celebrations in Phoenix, Arizona.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0c0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // "no-js" is removed on mount; until then scroll-reveal content stays visible
    <html lang="en" className={`${display.variable} ${body.variable} no-js`} suppressHydrationWarning>
      <head>
        {/* Shows the 21+ age gate before first paint unless the visitor already confirmed */}
        <script dangerouslySetInnerHTML={{ __html: ageGateScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
