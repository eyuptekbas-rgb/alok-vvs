import type { Metadata } from "next";
import { getCompany } from "@/content";

interface Input {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is (no "| Alok VVS" suffix). */
  absoluteTitle?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
}

/** One place to build page metadata: title, description, canonical, Open Graph, Twitter. */
export function buildMetadata({ title, description, path, absoluteTitle, image }: Input): Metadata {
  const company = getCompany();
  const images = [image ?? {
    url: "/share-image",
    width: 1200,
    height: 630,
    alt: company.name + " — VVS, varme og kloak",
  }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "da_DK",
      siteName: company.name,
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images?.map((i) => i.url) },
  };
}
