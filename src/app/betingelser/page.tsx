import { getLegalDocument } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const doc = getLegalDocument("betingelser");

export const metadata = buildMetadata({ title: doc.title, description: doc.description, path: "/betingelser" });

export default function Page() {
  return <LegalPage slug="betingelser" />;
}
