import HeroSection from "@/components/home/HeroSection";
import SixDoorsGrid from "@/components/home/SixDoorsGrid";
import ProofCards from "@/components/home/ProofCards";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import GoogleReviewsMarquee from "@/components/home/GoogleReviewsMarquee";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import VirtualProgramBand from "@/components/home/VirtualProgramBand";
import RecognitionSection from "@/components/home/RecognitionSection";
import DoctorTeaser from "@/components/home/DoctorTeaser";
import DoctorVideos from "@/components/home/DoctorVideos";
import FinalCTA from "@/components/home/FinalCTA";
import VisitUsSection from "@/components/home/VisitUsSection";
import CMSRoute from "@/components/cms/CMSRoute";
import { withCMSMetadata } from "@/lib/cms/metadata";
import { siteMetadata } from "@/components/cms/DocumentShell";

export async function generateMetadata() {
  return withCMSMetadata("/", siteMetadata);
}

export const revalidate = 3600;

export default function Home() {
  return (
    <CMSRoute path="/">
      <HeroSection />
      <SixDoorsGrid excludeSlugs={["erchonia"]} />
      <ProofCards />
      <GoogleReviews>
        {({ reviews, meta }) => (
          <GoogleReviewsMarquee
            items={reviews.map((review) => ({
              name: review.name,
              quote: review.quote,
              when: review.relativeTime,
            }))}
            rating={meta.rating}
            reviewCount={meta.reviewCount}
            reviewsUrl={meta.reviewsUrl}
          />
        )}
      </GoogleReviews>
      <WhyChooseUs />
      <HowItWorks />
      <VirtualProgramBand />
      <RecognitionSection />
      <DoctorTeaser />
      <DoctorVideos />
      <FinalCTA />
      <VisitUsSection />
    </CMSRoute>
  );
}
