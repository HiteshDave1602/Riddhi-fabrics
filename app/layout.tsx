import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { OutboundTracker } from "@/components/layout/OutboundTracker";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Each page sets its own title + description from the brief; these are fallbacks.
  title: "Filter Bag & Filter Cloth Manufacturer in Vapi, Gujarat | Riddhi Fabrics",
  description:
    "Custom filter press cloth, centrifuge bags, Nutsche bags, FBD bags and dust collector bags, made in Vapi since 1985. No minimum order. Urgent orders delivered quickly.",
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#073F20",
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior="smooth": Next 16 only turns off the CSS smooth scrolling (globals.css)
    // during route changes when this is present – without it, each new page opened at the old
    // scroll position and slowly animated up, stopping half-way if anything interrupted it.
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ScrollToTop />
        <JsonLd data={localBusinessSchema()} />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-brand px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
        <OutboundTracker />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
