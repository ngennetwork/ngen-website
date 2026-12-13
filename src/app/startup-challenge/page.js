import ClosedNote from "@/components/fellowship/ClosedNote";
import { fellowshipClosedMeta, normalizeFellowshipLang } from "@/content/site";

export const metadata = fellowshipClosedMeta();

/** The Hong Kong flyer QR code. Same note as /global-fellowship. */
export default async function StartupChallengeClosedPage({ searchParams }) {
  const params = await searchParams;
  return <ClosedNote path="/startup-challenge" lang={normalizeFellowshipLang(params?.lang)} />;
}
