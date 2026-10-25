import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: {
    default: "Alok VVS — Autoriseret VVS-installatør & Kloakmester",
    template: "%s | Alok VVS",
  },
  description:
    "Alok VVS er din autoriserede VVS-installatør og kloakmester. Vi tilbyder professionelle VVS-løsninger, varmeservice, kloakarbejde og akut VVS til private og erhverv.",
  keywords: [
    "VVS",
    "VVS-installatør",
    "kloakmester",
    "badeværelse",
    "fjernvarme",
    "gulvvarme",
    "akut VVS",
    "kloakservice",
    "Alok VVS",
  ],
  openGraph: {
    type: "website",
    locale: "da_DK",
    siteName: "Alok VVS",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da" className={geist.variable}>
      <body className="font-[family-name:var(--font-geist)] bg-white text-slate-900 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
