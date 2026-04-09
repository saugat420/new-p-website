import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.scaleaxismedia.com"),
  title: "Meta Ads Agency for Lead Generation | Facebook Ads Growth Systems",
  description:
    "ScaleAxis is a Meta Ads agency for business owners who need more qualified leads, lower cost per acquisition, and a scalable Facebook and Instagram ads system.",
  keywords: [
    "Meta Ads Agency",
    "Facebook Ads Agency",
    "Lead Generation Agency",
    "Meta Ads Service",
    "Instagram Ads Agency",
  ],
  openGraph: {
    title: "ScaleAxis | Meta Ads Agency for Predictable Lead Generation",
    description:
      "Premium Meta Ads management, funnel building, landing page optimization, and retargeting systems designed to scale qualified leads.",
    url: "https://www.scaleaxismedia.com",
    siteName: "ScaleAxis",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ScaleAxis Meta Ads Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScaleAxis | Meta Ads Agency for Predictable Lead Generation",
    description:
      "A premium Meta Ads and Facebook Ads agency built to generate qualified leads and scalable growth.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
