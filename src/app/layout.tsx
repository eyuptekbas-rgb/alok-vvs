import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { formatAddress, getCompany, getHomeContent, getNavigation, getServiceGroups } from "@/content";
import { Header } from "@/components/layout/Header";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/seo/structured-data";

// Self-hosted at build time by next/font — no runtime requests to Google.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["600", "700", "800"] });

const company = getCompany();
const home = getHomeContent();

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: { default: home.seo.title, template: `%s | ${company.name}` },
  description: home.seo.description,
  applicationName: company.name,
  formatDetection: { telephone: false },
  openGraph: { type: "website", locale: "da_DK", siteName: company.name },
  robots: { index: true, follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { bottomNav, moreNav } = getNavigation();
  return (
    <html lang="da" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#indhold"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand focus:shadow-lg"
        >
          Spring til indhold
        </a>
        <Header />
        <MobileTopBar />
        <main id="indhold" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <BottomNav
          items={bottomNav}
          companyLinks={moreNav.company}
          legalLinks={moreNav.legal}
          serviceGroups={getServiceGroups().map((g) => ({
            title: g.title,
            href: `/services#${g.id}`,
            count: g.services.length,
            icon: g.services[0].icon,
          }))}
          phone={company.phone}
          email={company.email}
          hours={company.openingHours.display}
          cvr={company.cvr}
          address={formatAddress()}
        />
        <JsonLd data={[localBusinessJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
