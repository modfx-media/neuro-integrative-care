import { CheckCircle2, Mail, PhoneCall } from "lucide-react";
import Reveal from "@/components/Reveal";
import BookingWidget from "@/components/lp/BookingWidget";
import { offerThanksPage, type Sheet } from "@/content/defaults/marketing";

// Confirmation copy shown after the GHL lead form on the brain-assessment
// funnel is submitted. No claims beyond "we received your request" — the
// actual call/booking confirmation comes from the care team, not this page.
const PHONE_DISPLAY = "669-257-6940";
const PHONE_HREF = "tel:+16692576940";

const STEP_ICONS = [PhoneCall, Mail, CheckCircle2];

export default function ThankYouSection({ copy = offerThanksPage }: { copy?: Sheet } = {}) {
  return (
    <section className="bg-ink py-24 text-paper lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal
          as="p"
          className="font-mono font-medium text-[13px] uppercase tracking-[0.18em] text-amber-b"
        >
          {copy.eyebrow}
        </Reveal>
        <h1 className="mt-6 font-serif text-4xl leading-tight tracking-tight text-paper sm:text-5xl">
          <Reveal as="span" delay={120} offset={24} className="block">
            {copy.heading}
          </Reveal>
        </h1>
        <Reveal
          as="p"
          delay={260}
          offset={16}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/75"
        >
          {copy.body}
        </Reveal>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[600px] px-6">
        <p className="mb-3 text-center font-mono font-medium text-[12px] uppercase tracking-[0.16em] text-amber-b">
          {copy.subheading}
        </p>
        <div className="overflow-hidden rounded-2xl bg-white px-8 py-8 shadow-[0_24px_48px_-28px_rgba(11,18,32,0.55)] ring-1 ring-white/10 sm:px-10 sm:py-10">
          <BookingWidget />
        </div>
      </div>

      <Reveal
        delay={380}
        offset={20}
        className="mx-auto mt-14 grid max-w-5xl gap-6 px-6 sm:grid-cols-3 lg:px-10"
      >
        {copy.items.map((step, index) => {
          const Icon = STEP_ICONS[index] ?? PhoneCall;
          return (
          <div
            key={step.title}
            className="rounded-2xl border border-rule-d bg-ink-2 p-6 text-left"
          >
            <Icon size={22} className="text-amber-b" aria-hidden="true" />
            <p className="mt-4 font-serif text-lg leading-tight text-paper">
              {step.title}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-paper/70">
              {step.body}
            </p>
          </div>
          );
        })}
      </Reveal>

      <Reveal delay={500} className="mt-14 text-center">
        <p className="text-sm text-paper/70">
          {copy.closing}{" "}
          <a
            href={copy.primaryHref || PHONE_HREF}
            className="font-medium text-amber-b underline-offset-4 hover:underline"
          >
            Call {copy.primaryLabel || PHONE_DISPLAY}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
