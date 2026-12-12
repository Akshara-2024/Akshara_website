import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { site } from "@/content/site";
import { schoolJsonLd } from "@/lib/jsonld";
import "./globals.css";

const display = Baloo_2({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} | Montessori Preschool & Daycare in Alapakkam, Chennai`,
    template: `%s | ${site.name}, Alapakkam`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["preschool in Alapakkam", "play school Alapakkam", "daycare Alapakkam Chennai", "Montessori preschool Chennai", "kindergarten Alapakkam", "after school activities Alapakkam"],
  openGraph: { type: "website", locale: "en_IN", siteName: site.fullName, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FFF9EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-star focus:px-5 focus:py-3 focus:font-bold focus:text-ink">
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
          <MobileActionBar />
        </MotionProvider>
        <JsonLd data={schoolJsonLd()} />
      </body>
    </html>
  );
}
