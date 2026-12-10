import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Sora } from "next/font/google";
import { SocialProofToast } from "@/components/SocialProofToast";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.bootcampName} | Become an AI Video Creator in 10 Days`,
  description: `Phone se AI videos banao, dollars mein kamao. 10 recorded modules, a lifetime WhatsApp community and mentor guidance. Launch price ${SITE_CONFIG.pricePkrFormatted}.`,
  openGraph: {
    title: `${SITE_CONFIG.bootcampName} | ${SITE_CONFIG.tagline}`,
    description: `Learn to make the AI video ads, UGC and faceless content brands pay for. Launch price ${SITE_CONFIG.pricePkrFormatted}.`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.bootcampName} | Become an AI Video Creator in 10 Days`,
    description: `${SITE_CONFIG.tagline}. Launch price ${SITE_CONFIG.pricePkrFormatted}.`,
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
      className={`${sora.variable} ${plusJakarta.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
        <SocialProofToast />
        <WhatsAppFab />
      </body>
    </html>
  );
}
