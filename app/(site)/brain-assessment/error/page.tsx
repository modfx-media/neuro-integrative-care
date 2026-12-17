import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BrainAssessmentButton from "@/components/BrainAssessmentButton";
import CMSRoute from "@/components/cms/CMSRoute";
import { withCMSMetadata } from "@/lib/cms/metadata";



export const revalidate = 300;
const metadataFallback: Metadata = {
  title: "Assessment Unavailable",
  robots: { index: false, follow: false },
};

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/brain-assessment/error", metadataFallback);
}

export default async function BrainAssessmentErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error_msg?: string }>;
}) {
  const { error_msg } = await searchParams;
  const expired = error_msg?.toLowerCase().includes("expired");

  return (
    <CMSRoute path={"/brain-assessment/error"}>
    <section className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-2xl px-6 text-center lg:px-10">
        <Reveal
          as="p"
          className="font-mono font-medium text-[13px] uppercase tracking-[0.18em] text-amber"
        >
          Next Step
        </Reveal>
        <Reveal delay={80} className="mt-4">
          <h1 className="font-serif text-4xl text-ink sm:text-5xl">
            We couldn&apos;t open that assessment.
          </h1>
        </Reveal>
        <Reveal as="p" delay={160} className="mt-6 text-lg leading-relaxed text-muted">
          {expired
            ? "That link has expired. Book a free discovery call and the clinic can get you a fresh session."
            : "Something went wrong starting your session. Book a free discovery call, or call the office if you need help right away."}
        </Reveal>
        <Reveal delay={240} className="mt-10">
          <BrainAssessmentButton />
        </Reveal>
      </div>
    </section>
  
    </CMSRoute>);
}
