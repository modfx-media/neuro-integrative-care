import { Users, ClipboardX, HeartHandshake, BatteryLow, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import BrainAssessmentButton from "@/components/BrainAssessmentButton";
import { homeDefaults, type HomeContent } from "@/content/defaults/home";

const ICONS: LucideIcon[] = [Users, ClipboardX, HeartHandshake, BatteryLow];

export default function RecognitionSection({
  copy = homeDefaults.recognition,
}: {
  copy?: HomeContent["recognition"];
} = {}) {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="font-mono font-medium text-[13px] uppercase tracking-[0.18em] text-amber">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {copy.body}
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {copy.cards.map((card, i) => {
            const Icon = ICONS[i] ?? Users;
            return (
            <Reveal
              key={card.label}
              as="li"
              delay={140 + i * 90}
              offset={24}
              className="h-full"
            >
              <div className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-amber/20 bg-white p-7 shadow-[0_20px_45px_-30px_rgba(232,160,32,0.45)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-amber/50 hover:shadow-[0_40px_80px_-32px_rgba(232,160,32,0.55)] lg:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-100 bg-gradient-to-r from-amber-b via-amber to-amber-b opacity-70 transition-opacity duration-500 ease-out group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber/50 bg-amber-soft font-mono text-[13px] font-semibold tracking-[0.1em] text-amber-b transition-colors duration-500 group-hover:border-amber group-hover:bg-amber group-hover:text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-amber/40 bg-amber-soft text-amber-b transition-all duration-500 group-hover:border-amber group-hover:bg-amber group-hover:text-ink"
                  >
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="relative mt-6 flex-1">
                  <p className="font-mono font-medium text-[12px] uppercase tracking-[0.16em] text-amber-b">
                    {card.label}
                  </p>
                  <p className="mt-4 font-serif text-[1.2rem] leading-[1.4] text-ink lg:text-[1.3rem]">
                    {card.body}
                  </p>
                </div>
              </div>
            </Reveal>
            );
          })}
        </ul>

        <Reveal delay={560} offset={20} className="mt-16 text-center">
          <p className="mx-auto max-w-2xl font-serif text-[1.35rem] italic leading-relaxed text-ink lg:text-[1.55rem]">
            {copy.closing}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <BrainAssessmentButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
