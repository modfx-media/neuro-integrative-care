import { Microscope, BrainCircuit, ShieldOff, MapPin, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import BrainAssessmentButton from "@/components/BrainAssessmentButton";
import { homeDefaults, type HomeContent } from "@/content/defaults/home";

const ICONS: LucideIcon[] = [Microscope, BrainCircuit, ShieldOff, MapPin];

// Differentiators only — restates language already used elsewhere on the
// site (Hero stat bar, DoctorTeaser, compliance copy), no new claims.
// showCta lets landing pages add a booking button after the grid; off by
// default so the homepage's usage is unchanged. centered does the same for the
// section header and the four items, which landing pages center (and the
// header is enlarged to match their other section titles).
export default function WhyChooseUs({
  showCta = false,
  centered = false,
  copy = homeDefaults.why,
}: {
  showCta?: boolean;
  centered?: boolean;
  copy?: HomeContent["why"];
} = {}) {
  return (
    <section className="bg-amber-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal
          className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
        >
          <p className="font-mono font-medium text-[13px] uppercase tracking-[0.18em] text-amber">
            {copy.eyebrow}
          </p>
          <h2
            className={`mt-4 font-serif leading-tight tracking-tight text-ink ${
              centered
                ? "text-[2.75rem] sm:text-[3.5rem]"
                : "text-4xl sm:text-5xl"
            }`}
          >
            {copy.heading}
          </h2>
        </Reveal>

        <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {copy.items.map((item, i) => {
            const Icon = ICONS[i] ?? Microscope;
            return (
            <Reveal
              key={item.title}
              as="li"
              delay={140 + i * 80}
              offset={20}
              className={centered ? "text-center" : ""}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full bg-white text-amber shadow-[0_1px_2px_rgba(11,18,32,0.06)] ${
                  centered ? "mx-auto" : ""
                }`}
              >
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {item.body}
              </p>
            </Reveal>
            );
          })}
        </ul>

        {showCta && (
          <Reveal delay={420} className="mt-16 flex justify-center">
            <BrainAssessmentButton />
          </Reveal>
        )}
      </div>
    </section>
  );
}
