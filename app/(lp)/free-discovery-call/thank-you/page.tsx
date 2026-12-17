import type { Metadata } from "next";
import ThankYouLeadTracker from "@/components/analytics/ThankYouLeadTracker";
import ThankYouSection from "@/components/lp/ThankYouSection";
import PatientReviewsSection from "@/components/lp/PatientReviewsSection";
import CMSRoute from "@/components/cms/CMSRoute";
import { withCMSMetadata } from "@/lib/cms/metadata";
import { offerThanksPage } from "@/content/defaults/marketing";
import { getPageContent } from "@/lib/cms/page-content";



export const revalidate = 300;
// Confirmation destination for the free-discovery-call funnel's lead
// form. Noindexed for the same reason as the offer page itself: it's a
// funnel-only step, not a page meant to rank on its own.
const metadataFallback: Metadata = {
  title: "Thank You",
  description: "Your free discovery call request has been received.",
  robots: { index: false, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/free-discovery-call/thank-you", metadataFallback);
}

export default async function BrainAssessmentThankYouPage() {
  const copy = await getPageContent("/free-discovery-call/thank-you", offerThanksPage, "sheet");
  return (
    <CMSRoute path={"/free-discovery-call/thank-you"}>
    <>
      <ThankYouSection copy={copy} />
      <PatientReviewsSection />
      <ThankYouLeadTracker />
    </>
  
    </CMSRoute>);
}
