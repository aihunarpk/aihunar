import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans, Sora } from "next/font/google";
import { SocialProofToast } from "@/components/SocialProofToast";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MetaPixelEvents } from "@/components/MetaPixelEvents";
import { META_PIXEL_ID, SITE_CONFIG } from "@/lib/site-config";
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
  other: {
    "facebook-domain-verification": "zfm05ztjhmxxf1e2jcs9lu4q2vj87g",
  },
  title: `${SITE_CONFIG.bootcampName} | Become an AI Video Creator in 14 Days`,
  description: `Phone se AI videos banao, dollars mein kamao. 16 recorded modules, a lifetime WhatsApp community and mentor guidance. Launch price ${SITE_CONFIG.pricePkrFormatted}.`,
  openGraph: {
    title: `${SITE_CONFIG.bootcampName} | ${SITE_CONFIG.tagline}`,
    description: `Learn to make the AI video ads, UGC and faceless content brands pay for. Launch price ${SITE_CONFIG.pricePkrFormatted}.`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.bootcampName} | Become an AI Video Creator in 14 Days`,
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
        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {/* End Meta Pixel Code */}
        <MetaPixelEvents />
        {children}
        <SocialProofToast />
        <WhatsAppFab />
      </body>
    </html>
  );
}
