import ClosedNote from "@/components/fellowship/ClosedNote";
import { fellowshipClosedMeta, normalizeFellowshipLang } from "@/content/site";
import { sanitizeFellowshipSource } from "@/lib/fellowshipInterest";

export const metadata = fellowshipClosedMeta();

export default async function GlobalFellowshipClosedPage({ searchParams }) {
  const params = await searchParams;
  return (
    <ClosedNote
      path="/global-fellowship"
      lang={normalizeFellowshipLang(params?.lang)}
      source={sanitizeFellowshipSource(params?.src)}
    />
  );
}
