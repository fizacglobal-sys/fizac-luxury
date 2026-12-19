import { Montserrat } from "next/font/google";
import type { Metadata } from "next";
import { headers } from "next/headers"; // Native Next.js utility to intercept headers
import Header from "../../components/ui/Header";
import Footer from "../../components/ui/Footer"; // Imports your global footer
import "../globals.css";

// Configure the geometric luxury font matching high-fashion aesthetics
const luxuryFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-luxury",
});

const SITE_URL = "https://www.fizacglobal.com";
const LOGO_URL = encodeURI(`${SITE_URL}/images/img/fizac logo.PNG`);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FIZAC GLOBAL | Official Luxury House",
    template: "%s | FIZAC GLOBAL",
  },
  description:
    "Explore exquisite collections of Fashion, Haute Parfumerie, Luxury Footwear, Craftsmanship, and Contemporary Design from Fizac Global.",
  verification: {
    google: "BgrAs6bEYItXSV4uw-UtWP9_6DIv811p9Rcw3kp46_0",
  },
  icons: {
    icon: encodeURI("/images/img/fizac logo.PNG"),
    apple: encodeURI("/images/img/fizac logo.PNG"),
  },
  openGraph: {
    type: "website",
    siteName: "FIZAC GLOBAL",
    title: "FIZAC GLOBAL | Official Luxury House",
    description:
      "Explore exquisite collections of Fashion, Haute Parfumerie, Luxury Footwear, Craftsmanship, and Contemporary Design.",
    url: SITE_URL,
    images: [
      {
        url: LOGO_URL,
        alt: "FIZAC GLOBAL Official Logo",
      },
    ],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // 1. Safely extract the active URL market code (e.g., 'ng', 'us')
  const { locale } = await params;

  // 2. Fetch the localization strings injected from your middleware
  const headerList = await headers();
  const activeCurrency = headerList.get("x-market-currency") || "NGN";
  const activeRegion = headerList.get("x-market-region") || "Nigeria";

  // 3. Structured data (JSON-LD) so Google links FIZAC brand + logo + site
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FIZAC GLOBAL",
    alternateName: "FIZAC",
    url: SITE_URL,
    logo: LOGO_URL,
  };

  return (
    <html lang={locale || "en"}>
      <body
        className={`${luxuryFont.className} bg-white text-black min-h-screen antialiased pt-16 flex flex-col justify-between`}
      >
        {/* Google Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <div>
          {/* 4. Pass market parameters into your main header block */}
          <Header
            activeCurrency={activeCurrency}
            activeRegion={activeRegion}
            currentLocale={locale}
          />
          {children}
        </div>

        {/* 5. Pass matching market parameters into your global footer */}
        <Footer
          activeCurrency={activeCurrency}
          activeRegion={activeRegion}
          currentLocale={locale}
        />
      </body>
    </html>
  );
}