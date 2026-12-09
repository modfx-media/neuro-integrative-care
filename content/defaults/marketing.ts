import { conditions } from "@/content/conditions";
import { cityLocations } from "@/content/locations";
import { resourceGuides } from "@/content/resources";
import { blogPosts } from "@/content/blog";
import { tools } from "@/content/tools";
import { programs } from "@/content/programs";
import {
  CURRICULUM_CLOSING,
  CURRICULUM_MODEL_NOTE,
  CURRICULUM_TAGLINE,
  FOUNDATIONAL_INTRO,
  FOUNDATIONAL_MODULES,
  FOUNDATIONAL_SUBNOTE,
  FOUNDATIONAL_TIPS,
  PROGRAM_ARC,
} from "@/content/howItWorks";

export type SheetItem = {
  title: string;
  body: string;
  href: string;
  label: string;
  src: string;
  alt: string;
  kicker: string;
};

export type SheetSection = {
  key: string;
  eyebrow: string;
  heading: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  closing: string;
  paragraphs: string[];
  items: SheetItem[];
};

export type Sheet = {
  eyebrow: string;
  heading: string;
  headingEmphasis: string;
  subheading: string;
  body: string;
  closing: string;
  imageSrc: string;
  imageAlt: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  linkLabel: string;
  items: SheetItem[];
  sections: SheetSection[];
  faqs: { question: string; answer: string }[];
};

function item(partial: Partial<SheetItem> & { title: string }): SheetItem {
  return { body: "", href: "", label: "", src: "", alt: "", kicker: "", ...partial };
}

function section(partial: Partial<SheetSection> & { key: string }): SheetSection {
  return {
    eyebrow: "",
    heading: "",
    body: "",
    imageSrc: "",
    imageAlt: "",
    ctaLabel: "",
    ctaHref: "",
    closing: "",
    paragraphs: [],
    items: [],
    ...partial,
  };
}

function sheet(partial: Partial<Sheet>): Sheet {
  return {
    eyebrow: "",
    heading: "",
    headingEmphasis: "",
    subheading: "",
    body: "",
    closing: "",
    imageSrc: "",
    imageAlt: "",
    primaryLabel: "",
    primaryHref: "",
    secondaryLabel: "",
    secondaryHref: "",
    linkLabel: "",
    items: [],
    sections: [],
    faqs: [],
    ...partial,
  };
}

export const conditionsHub: Sheet = sheet({
  eyebrow: "Seven Doors In",
  heading: "Where does your story start?",
  body: "Most of our patients arrive with a physical problem, and discover the real driver was somewhere no one had looked. Start where your symptoms point. The investigation goes deeper from there.",
  linkLabel: "Explore",
  items: conditions.map((condition) =>
    item({
      title: condition.name,
      body: condition.heroLine,
      href: `/conditions/${condition.slug}`,
      label: "Explore",
      alt: condition.cardImageAlt ?? "",
      kicker: condition.slug,
    }),
  ),
});

export const aboutPage: Sheet = sheet({
  eyebrow: "About Dr. Thomas Santucci",
  heading: "Thomas A. Santucci,",
  headingEmphasis: "DC, AFNI.",
  subheading: "Functional Neurology | Neurofeedback Specialist | Regenerative Medicine Innovator",
  body: "Founder & Clinical Director, NeuroIntegrative Care of Los Gatos, Los Gatos, California. 30+ Years Clinical Excellence in Neurometabolic & Functional Medicine.",
  imageSrc: "/images/dr-santucci.webp",
  imageAlt: "Dr. Thomas Santucci",
  sections: [
    section({
      key: "education",
      eyebrow: "Education",
      heading: "From Georgetown to the exam room.",
      items: [
        item({
          kicker: "Georgetown University · 1978",
          title: "Bachelor of Science in Business Administration (BSBA)",
          body: "International Business Policy",
        }),
        item({
          kicker: "Doctor of Chiropractic (DC)",
          title: "Life Chiropractic College West",
          body: "Hayward, California",
        }),
      ],
    }),
    section({
      key: "experience",
      eyebrow: "Professional Experience",
      heading: "Founder & Clinical Director",
      body: "NeuroIntegrative Care of Los Gatos, California (Est. 1996 — 30+ Years)",
      paragraphs: [
        "Built and led a multidisciplinary neurometabolic and functional neurology practice integrating Neurofeedback, Laser Therapy, Regenerative Medicine and advanced Functional Medicine.",
        "Developed and scaled virtual programs: Brain Brightening™ and Mynd Transformation Blueprint for cognitive optimization, longevity, and executive performance.",
        "Personally designed and executed decade-long intensive rehabilitation protocol following severe motor vehicle accident and traumatic brain injury — achieving full cognitive and functional restoration.",
      ],
    }),
    section({
      key: "focus",
      eyebrow: "Clinical Focus Areas",
      heading: "Where his cases concentrate.",
      paragraphs: [
        "Cognitive Decline & Neurodegenerative Support",
        "Metabolic & Toxic Load Recovery",
        "Performance Optimization for Executives & Athletes",
        "Concussion / Post-Concussion Syndrome",
        "Stroke & Vestibular Rehabilitation",
        "Chronic Pain & Spinal Conditions",
        "Autoimmune & Chronic Conditions",
      ],
    }),
    section({
      key: "speaking",
      eyebrow: "Speaking Engagements",
      heading: "Where he's presented.",
      paragraphs: [
        "Ageing Summit – Silicon Valley: Presentation on Alzheimer's Clinical Intervention",
        "Academy of Comprehensive Integrated Medicine (ACIM): Presentation on Integrative Tech",
        "NeuroMetabolic Group: Presentation on Neurofeedback and Complex Neurological Conditions",
        "Pulse PEMF: Medical Training on operational strategies using PEMF in difficult cases",
        "Functional Neurology group presentation on Integrated Multimodal Neurology",
        "Academy of Comprehensive Integrated Medicine: Presentation on Effective Alzheimer's Therapies given to 500 doctor meeting",
      ],
    }),
    section({
      key: "media",
      eyebrow: "Outreach Media",
      heading: "Community reach-out authored by Dr. Santucci.",
      paragraphs: [
        "2000 – Vibrant Health Radio Show in SFO",
        "2018 – Integrative Medicine Radio in Santa Cruz",
        "2022 – New Podcast: The Medical Insider",
      ],
    }),
    section({
      key: "skills",
      eyebrow: "Key Skills",
      paragraphs: [
        "Functional Neurology",
        "Neurofeedback & qEEG",
        "Laser, PEMF & Regenerative Modalities",
        "Root-Cause Functional Medicine",
        "Traumatic Brain Injury Rehabilitation",
        "Clinical Education & Training",
        "Biomarker Interpretation",
        "Patient-Centered Outcome Measurement",
      ],
    }),
    section({
      key: "cta",
      heading: "Ready to have your case seen this way?",
    }),
    section({
      key: "credentials",
      paragraphs: [
        "Doctor of Chiropractic (DC) — Licensed in California",
        "American Functional Neurology Institute (AFNI) Certified",
        "Alzheimer's Recode II Certified Provider",
        "The Listening Program Certified Provider",
        "Board Certified in Neurofeedback (BCN)",
        "Carrick Institute Neurology Programs — Extensive Postgraduate Training",
        "Developmental Delays – Robert Melillo Neurology Training",
        "Functional Medicine Institute — Applying Clinical Excellence Series",
      ],
    }),
  ],
});

export const howPage: Sheet = sheet({
  eyebrow: "Our Approach",
  heading: "Neurometabolic Rejuvenation.",
  body: "The brain and metabolism as one system, investigated with objective testing, rebuilt with non-invasive, drug-free technology.",
  linkLabel: "Explore",
  sections: [
    section({
      key: "philosophy",
      eyebrow: "Our Philosophy",
      paragraphs: [
        "Every neurological symptom, brain fog, imbalance, fatigue, slow concussion recovery, an autoimmune flare, an “idiopathic” diagnosis, has a",
        "metabolic engine",
        "underneath it. Neurons are the most energy-hungry cells in the body, so when energy production, inflammation, detox, blood sugar, or hormones break down, the brain and nervous system are the first to show it. We treat the brain and the metabolism as",
        "one system",
        ", and we use advanced, non-invasive technology, not medication, to find where that system broke down and to retrain, repair, and rebuild it.",
      ],
    }),
    section({
      key: "toolkit",
      eyebrow: "The Investigation Toolkit",
      heading: "Five tools. Non-invasive. Drug-free.",
      body: "Advanced technology used together, matched to what the workup actually surfaces, so structural repair and nervous-system retraining progress at the same time.",
      items: tools.map((tool) =>
        item({
          title: tool.name,
          kicker: tool.kicker,
          body: tool.description,
          href: `/tools/${tool.slug}`,
          label: "Explore",
        }),
      ),
    }),
    section({
      key: "curriculum",
      eyebrow: "How It Works",
      heading: "A 10-week curriculum, built to change how your brain works.",
      body: FOUNDATIONAL_INTRO,
      paragraphs: [CURRICULUM_TAGLINE, CURRICULUM_MODEL_NOTE, FOUNDATIONAL_SUBNOTE, CURRICULUM_CLOSING],
      items: FOUNDATIONAL_MODULES.map((mod) =>
        item({
          kicker: mod.num,
          title: mod.title,
          body: mod.focus,
        }),
      ),
    }),
    section({
      key: "process",
      eyebrow: "The Process",
      heading: "From assessment to treatment plan.",
      body: "qEEG brain mapping and psychological testing feed one treatment plan, reassessed periodically to confirm the plan is working.",
      imageSrc: "/images/brain-assessment/assessment-flow.jpg",
      imageAlt:
        "Flow diagram: patient intake leads to an initial assessment (qEEG brain mapping and psychological testing), which produces a treatment plan of CBT, DBT, VR, biofeedback, or neurofeedback, reassessed periodically over the treatment period",
      items: PROGRAM_ARC.map((phase) => item({ title: phase.weeks, body: phase.description })),
    }),
    section({
      key: "tips",
      eyebrow: "Implementation Tips",
      heading: "This curriculum runs alongside the Virtual Program.",
      body: "Start with the investigation, then layer in the modules that fit your workup, remote or in-clinic.",
      paragraphs: [...FOUNDATIONAL_TIPS],
      ctaLabel: "Explore the Virtual Program",
      ctaHref: "/programs/virtual",
    }),
  ],
});

export const techPage: Sheet = sheet({
  eyebrow: "Our Technology",
  heading: "Non-invasive. Drug-free.",
  body: "The instruments behind the investigation, used together and matched to what your workup actually surfaces.",
  linkLabel: "Explore",
  secondaryLabel: "Part of your care plan",
  items: [
    item({ title: "Violet Laser Therapy", kicker: "Photobiomodulation", href: "/tools/violet-laser", label: "Explore" }),
    item({ title: "qEEG & Neurofeedback", kicker: "qEEG-Guided Training", href: "/tools/neurofeedback", label: "Explore" }),
    item({ title: "Miracle Wave", kicker: "In-Clinic Technology" }),
    item({ title: "Neogen Neuropathy Treatment", kicker: "In-Clinic Technology" }),
    item({ title: "Pulse PEMF", kicker: "In-Clinic Technology" }),
    item({ title: "Thermal Photography", kicker: "In-Clinic Technology" }),
  ],
});

export const programsPage: Sheet = sheet({
  eyebrow: "Programs",
  heading: "Three ways in.",
  body: "Everyone starts the same way. Where it goes from there depends on what your investigation surfaces.",
  sections: [
    section({
      key: "front",
      eyebrow: "The Front Door",
      heading: programs.entryPrograms[0]?.name ?? "",
      body: programs.entryPrograms[0]?.fullCopy ?? programs.entryPrograms[0]?.description ?? "",
      ctaLabel: "Book the Investigation",
      ctaHref: "/start",
      items: (programs.entryPrograms[0]?.includedItems ?? []).map((row) =>
        item({ title: row.title, body: row.description }),
      ),
    }),
    section({
      key: "ways",
      eyebrow: "The Three Ways In",
      heading: "Start with one program. Grow it as the workup calls for.",
      items: programs.entryPrograms.map((program) =>
        item({
          title: program.name,
          body: program.description,
          href: program.slug === "virtual-program" ? "/programs/virtual" : "/start",
          kicker: program.slug,
        }),
      ),
    }),
    section({
      key: "virtual",
      eyebrow: "The Virtual Program",
      heading: "An investigation with many of the same elements as our clinical consultations, anywhere in the country.",
      body: programs.entryPrograms.find((program) => program.slug === "virtual-program")?.description ?? "",
      ctaLabel: "Explore the Virtual Program",
      ctaHref: "/programs/virtual",
    }),
    section({
      key: "travel",
      eyebrow: "Out-of-Town Services",
      heading: "Travel in. Continue the work from home.",
      body: "A dedicated set of remotely-delivered services for patients who travel in: Myndlift Virtual Neurofeedback, Remote Lab Testing and The Listening Program.",
      ctaLabel: "See regenerative services",
      ctaHref: "/out-of-town",
    }),
    section({
      key: "close",
      heading: "Every program starts with the investigation.",
    }),
  ],
});

export const virtualPage: Sheet = sheet({
  eyebrow: "The Virtual Program",
  heading: "Mynd Transformation Blueprint",
  body: "A 30-year neurometabolic method, delivered to your home. National.",
  linkLabel: "Programs",
  sections: [
    section({
      key: "included",
      eyebrow: "What's Included",
      items: (programs.entryPrograms.find((program) => program.slug === "virtual-program")?.whatItIncludes ?? []).map(
        (line) => item({ title: line }),
      ),
    }),
  ],
});

export const travelPage: Sheet = sheet({
  eyebrow: "Out-of-Town Services",
  heading: "Fly in for Detailed Assessment and Regenerative Services. Continue the support from home.",
  body: programs.outOfTownServices.description,
  linkLabel: "Programs",
  closing: "Every workup starts with you, wherever you live.",
  items: programs.outOfTownServices.items.map((row) => item({ title: row.name, body: row.description })),
  sections: [
    section({
      key: "framing",
      paragraphs: ["Continuity", "Access", "Oversight"],
    }),
  ],
});

export const placesPage: Sheet = sheet({
  eyebrow: "Locations We Serve",
  heading: "One clinic in Los Gatos. Patients from all over the Bay.",
  body: "Our practice is based in downtown Los Gatos, but the drive is rarely the deciding factor for patients who've run out of answers elsewhere. Find your city below for the specifics on getting here.",
  closing: "Every workup starts the same way, wherever you're driving from.",
  linkLabel: "Visit This Page",
  items: cityLocations.map((city) =>
    item({
      title: city.name,
      body: city.servingLine,
      href: `/locations/${city.slug}`,
      label: "Visit This Page",
      kicker: city.slug,
    }),
  ),
});

export const storiesPage: Sheet = sheet({
  eyebrow: "Patient Stories",
  heading: "Eight investigations. Eight answers.",
  body: "The workup that finally named the driver, and what changed after it did.",
  sections: [
    section({ key: "videos", eyebrow: "In Their Own Words", heading: "Watch patients describe what changed." }),
    section({ key: "cases", eyebrow: "The Cases", heading: "Eight patients. Eight investigations.", ctaLabel: "Cross-sector case" }),
    section({
      key: "measures",
      eyebrow: "Measured Outcomes",
      heading: "Objective numbers, plainly stated.",
      body: "Strength, range-of-motion, and brain-mapping measurements from individual patients, stated with attribution and timeframe where known. Every entry represents one patient's workup, not a typical or guaranteed result.",
    }),
    section({ key: "words", eyebrow: "In Their Words", heading: "What patients are saying.", ctaLabel: "View all Google reviews" }),
    section({ key: "close", eyebrow: "Disclosure", heading: "Your investigation starts the same way each of these did." }),
  ],
});

export const beginPage: Sheet = sheet({
  eyebrow: "Start Here",
  heading: "Start with the investigation.",
  headingEmphasis: "Everything follows from a real answer.",
  sections: [
    section({
      key: "get",
      eyebrow: "What You Get From Your Investigation",
      heading: "A full consultation with Dr. Santucci.",
      body: "A full consultation with Dr. Santucci. He reviews your complete history, takes your own account seriously as real evidence, isolates the likely causes, and gives you a clinical impression that finally fits. You leave understanding what's actually being investigated and why.",
    }),
    section({
      key: "next",
      eyebrow: "What To Expect Next",
      heading: "From investigation to program.",
      body: "If it's a fit, your investigation moves into testing, brain mapping, lab and toxin panels, to confirm the path. Programs are built around what we find, whether in-clinic or the at-home virtual program.",
      paragraphs: ["Priced after the investigation"],
      ctaLabel: "See the programs",
      ctaHref: "/programs",
    }),
    section({
      key: "note",
      eyebrow: "An Honest Fit Note",
      body: "Complex problems aren't solved in a single appointment.",
    }),
    section({
      key: "book",
      eyebrow: "Ready",
      heading: "Book your investigation.",
      body: "Fill out the form above, or reach us directly.",
      ctaLabel: "Or Call",
    }),
  ],
});

export const journalPage: Sheet = sheet({
  eyebrow: "Blog",
  heading: "Insights on joint pain,",
  headingEmphasis: "nerve health, and drug-free recovery.",
  body: "Articles from our team on what may be driving your symptoms, and the nonsurgical options worth understanding first.",
  items: blogPosts.map((post) =>
    item({
      title: post.title,
      body: post.excerpt,
      href: `/blog/${post.slug}`,
      kicker: post.kicker,
      src: post.heroImage,
      alt: post.heroImageAlt,
      label: post.displayDate,
    }),
  ),
});

export const guidesPage: Sheet = sheet({
  eyebrow: "Resources",
  heading: "Straight answers to the questions patients actually ask.",
  linkLabel: "Read More",
  items: resourceGuides.map((guide) =>
    item({
      title: guide.question,
      kicker: guide.kicker,
      href: `/resources/${guide.slug}`,
      label: "Read More",
    }),
  ),
});

export const assessPage: Sheet = sheet({
  eyebrow: "Free Discovery Call",
  heading: "Start with a conversation, not a form.",
  body: "Book a free discovery call. No prescriptions, no obligation.",
});

export const assessDonePage: Sheet = sheet({
  eyebrow: "Next Step",
  heading: "You've finished the assessment.",
  body: "Your results are scored against your age group and sent to the clinic. If you'd like someone to walk through them with you, book a free discovery call — no obligation.",
});

export const assessErrorPage: Sheet = sheet({
  eyebrow: "Next Step",
  heading: "We couldn't open that assessment.",
  body: "Something went wrong starting your session. Book a free discovery call, or call the office if you need help right away.",
  closing: "That link has expired. Book a free discovery call and the clinic can get you a fresh session.",
});

export const offerPage: Sheet = sheet({
  eyebrow: "Free Discovery Call · NeuroIntegrative Care of Los Gatos",
  heading: "You're not imagining it.",
  headingEmphasis: "fully investigated",
  subheading: "You've just never been",
  body: "Book a free discovery call to start a 30-year, root-cause investigation into the brain, metabolism, and nervous system. Drug-free. No obligation. Limited spots.",
  items: [
    item({ title: "5★", body: "Google Reviews" }),
    item({ title: "30+", body: "Years Treating Patients" }),
    item({ title: "1:1", body: "Doctor-Led Care" }),
  ],
  sections: [
    section({
      key: "signs",
      eyebrow: "Sound Familiar?",
      heading: "The moments you've been calling “just stress.”",
      body: "One moment like this doesn't mean anything on its own. But if more than one sounds familiar, it deserves more than another excuse about stress, sleep, or getting older.",
      closing: "This isn't about assuming the worst. It's about not waiting until the changes become impossible to ignore.",
      items: [
        item({ title: "A word disappears mid-sentence.", body: "You've used it a thousand times. Then it's just gone, and everyone's waiting for you to finish." }),
        item({ title: "“You already asked me that.”", body: "You don't remember asking. They insist you did." }),
        item({ title: "Keys turn up somewhere that makes no sense.", body: "Not just misplaced, you have no memory of putting them there at all." }),
        item({ title: "You forget why you walked into the room.", body: "You stand there trying to remember what you needed, and it's gone." }),
        item({ title: "A familiar road looks unfamiliar.", body: "For a few seconds you can't remember which way to turn, then it comes back." }),
        item({ title: "Mom or Dad seems like a different person.", body: "Repeating stories, forgetting conversations, more withdrawn or anxious than before." }),
      ],
    }),
    section({
      key: "offer",
      eyebrow: "The Offer",
      heading: "Start with a free discovery call.",
      body: "It costs nothing, takes minutes, and turns “something feels off” into data you can actually look at.",
      ctaLabel: "Book a FREE Discovery Call",
      items: [
        item({ title: "A short set of cognitive tasks", body: "Memory, attention, and reasoning, measured rather than guessed." }),
        item({ title: "Scored against your age group", body: "You see where you actually sit, not a vague impression." }),
        item({ title: "Run on a secure platform", body: "Delivered through Creyos, our assessment partner." }),
      ],
    }),
    section({
      key: "flow",
      eyebrow: "How It Works",
      heading: "From assessment to treatment plan.",
      body: "qEEG brain mapping and psychological testing feed one treatment plan, reassessed periodically to confirm the plan is working.",
      imageSrc: "/images/brain-assessment/assessment-flow.jpg",
      imageAlt:
        "Flow diagram: patient intake leads to an initial assessment (qEEG brain mapping and psychological testing), which produces a treatment plan of CBT, DBT, VR, biofeedback, or neurofeedback, reassessed periodically over the treatment period",
      items: PROGRAM_ARC.map((phase) => item({ title: phase.weeks, body: phase.description })),
    }),
    section({
      key: "reviews",
      eyebrow: "Patient Reviews",
      heading: "What patients say after being properly looked at.",
      closing: "Individual results; outcomes vary.",
    }),
    section({
      key: "publications",
      eyebrow: "Publications",
    }),
  ],
});

export const offerVideoPage: Sheet = sheet({
  eyebrow: "Detox Detective Program",
  heading: "Watch This Video to Discover the Detox Detective Program",
  body: "For people experiencing fatigue, brain fog, memory issues, stubborn weight, or other unexplained symptoms despite normal routine labs.",
  closing: "Choose a time on the next page. He accepts only five new patients per month.",
  sections: [
    section({
      key: "approach",
      eyebrow: "Three-Step Approach",
      heading: "Find it. Trace it. Clear it.",
    }),
    section({
      key: "quote",
      body: "I want you to be the detective of your own health.",
      heading: "Can't find it, can't fix it.",
    }),
    section({
      key: "offers",
      eyebrow: "Two Offers",
      heading: "Start with a FREE discovery call",
      items: [
        item({
          kicker: "Free",
          title: "FREE discovery call with Dr. Santucci",
          body: "Discuss symptoms, history, and whether the program is a fit.",
        }),
        item({
          kicker: "Program",
          title: "Detox Detective Program",
          body: "Testing, a one-on-one results review, source investigation, and a personalized plan. He accepts only five new patients per month.",
        }),
      ],
    }),
  ],
});

export const offerThanksPage: Sheet = sheet({
  eyebrow: "You're Booked In",
  heading: "Thank you. We'll be in touch shortly.",
  body: "Your request for a free discovery call has been received. Pick a time below, or we'll reach out if you'd rather we call you.",
  subheading: "Choose a time",
  closing: "Need to reach us sooner?",
  primaryLabel: "669-257-6940",
  primaryHref: "tel:+16692576940",
  items: [
    item({
      title: "We'll call you shortly.",
      body: "A member of our care team reaches out within one business day to confirm your free discovery call.",
    }),
    item({
      title: "Check your inbox.",
      body: "You'll get a confirmation email with everything you need for the call.",
    }),
    item({
      title: "Come ready to talk.",
      body: "No paperwork required yet — just be ready to describe what's been going on.",
    }),
  ],
  sections: [
    section({
      key: "reviews",
      eyebrow: "Patient Reviews",
      heading: "What patients say after being properly looked at.",
      closing: "Individual results; outcomes vary.",
    }),
  ],
});

export const marketingByPath: Record<string, { template: string; content: Sheet }> = {
  "/about/dr-thomas-santucci": { template: "about", content: aboutPage },
  "/conditions": { template: "hub", content: conditionsHub },
  "/how-it-works": { template: "how", content: howPage },
  "/technology": { template: "tech", content: techPage },
  "/programs": { template: "programs", content: programsPage },
  "/programs/virtual": { template: "virtual", content: virtualPage },
  "/out-of-town": { template: "travel", content: travelPage },
  "/locations": { template: "places", content: placesPage },
  "/results": { template: "stories", content: storiesPage },
  "/start": { template: "begin", content: beginPage },
  "/blog": { template: "journal", content: journalPage },
  "/resources": { template: "guides", content: guidesPage },
  "/brain-assessment": { template: "assess", content: assessPage },
  "/brain-assessment/complete": { template: "assessDone", content: assessDonePage },
  "/brain-assessment/error": { template: "assessError", content: assessErrorPage },
  "/free-discovery-call": { template: "offer", content: offerPage },
  "/free-discovery-call/video": { template: "offerVideo", content: offerVideoPage },
  "/free-discovery-call/thank-you": { template: "offerThanks", content: offerThanksPage },
};
