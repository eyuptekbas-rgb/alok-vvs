import { getLegalDocument } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const doc = getLegalDocument("cookies");

export const metadata = buildMetadata({ title: doc.title, description: doc.description, path: "/cookies" });

export default function Page() {
  return <LegalPage slug="cookies" />;
}
