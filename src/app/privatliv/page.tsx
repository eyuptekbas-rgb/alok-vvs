import { getLegalDocument } from "@/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/page/LegalPage";

const doc = getLegalDocument("privatliv");

export const metadata = buildMetadata({ title: doc.title, description: doc.description, path: "/privatliv" });

export default function Page() {
  return <LegalPage slug="privatliv" />;
}
