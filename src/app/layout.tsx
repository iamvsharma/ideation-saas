import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ideation-saas.vercel.app"),
  title: {
    default: "IdeationSaaS | Validate Startup Ideas Fast",
    template: "%s | IdeationSaaS",
  },
  description: "Stop building things nobody wants. Validate your startup and product ideas in 5 minutes by launching waitlists, capturing user feedback, and analyzing conversion metrics.",
  keywords: [
    "startup validation",
    "idea validation MVP",
    "landing page builder",
    "validate SaaS idea",
    "market validation tool",
    "waitlist signup",
    "conversion rate tracking",
    "answer engine optimization",
    "AEO",
    "SEO",
  ],
  authors: [{ name: "IdeationSaaS Team" }],
  creator: "IdeationSaaS",
  publisher: "IdeationSaaS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "IdeationSaaS | Validate Startup Ideas Fast",
    description: "Launch waitlists, capture feedback, and verify demand in 5 minutes.",
    url: "https://ideation-saas.vercel.app",
    siteName: "IdeationSaaS",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "IdeationSaaS Landing Page Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IdeationSaaS | Validate Startup Ideas Fast",
    description: "Launch waitlists, capture feedback, and verify demand in 5 minutes.",
    creator: "@ideationsaas",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ideation-saas.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-canvas-soft text-ink">
        {children}
      </body>
    </html>
  );
}
