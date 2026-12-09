import Reveal from "@/components/Reveal";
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
import { homeDefaults } from "@/content/defaults/home";
import { getPageContent } from "@/lib/cms/page-content";


export const revalidate = 300;
export async function generateMetadata() {
  return withCMSMetadata("/", siteMetadata);
}

export default async function Home() {
  const home = await getPageContent("/", homeDefaults, "home");
  return (
    <CMSRoute path="/">
      <HeroSection
        eyebrow={home.hero.eyebrow}
        subtitle={home.hero.subtitle}
        stats={home.hero.stats}
        secondaryLabel={home.hero.secondaryLabel}
        heading={
          <>
            <Reveal as="span" delay={180} offset={28} className="block">
              {home.hero.line1}
            </Reveal>
            <Reveal as="span" delay={400} offset={28} className="block">
              {home.hero.line2Before}{" "}
              <span className="italic text-amber-b">{home.hero.line2Emphasis}</span>.
            </Reveal>
          </>
        }
      />
      <SixDoorsGrid excludeSlugs={["erchonia"]} doors={home.doors} />
      <ProofCards copy={home.proof} />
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
      <WhyChooseUs copy={home.why} />
      <HowItWorks copy={home.steps} />
      <VirtualProgramBand copy={home.virtual} />
      <RecognitionSection copy={home.recognition} />
      <DoctorTeaser copy={home.doctor} />
      <DoctorVideos copy={home.videos} />
      <FinalCTA copy={home.finalCta} />
      <VisitUsSection copy={home.visit} />
    </CMSRoute>
  );
}
