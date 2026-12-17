import type { Field } from "payload";

function show(template: string) {
  return {
    condition: (data: { template?: string | null } | undefined) => data?.template === template,
  };
}

const text = (name: string, label?: string): Field => ({
  name,
  type: "text",
  ...(label ? { label } : {}),
});

const area = (name: string, label?: string): Field => ({
  name,
  type: "textarea",
  ...(label ? { label } : {}),
});

const strings = (name: string, label?: string): Field => ({
  name,
  label,
  type: "array",
  fields: [{ name: "value", type: "textarea", required: true }],
});

const pair = (name: string, label: string, fields: Field[]): Field => ({
  name,
  label,
  type: "array",
  fields,
});

function section(name: string, label: string): Field {
  return {
    name,
    label,
    type: "group",
    fields: [text("heading"), strings("paragraphs", "Paragraphs")],
  };
}

export const pageTemplateField: Field = {
  name: "template",
  type: "select",
  admin: { position: "sidebar" },
  options: [
    { label: "Home", value: "home" },
    { label: "Article", value: "article" },
    { label: "Sector", value: "sector" },
    { label: "City condition", value: "city" },
    { label: "Location", value: "location" },
    { label: "Tool", value: "tool" },
    { label: "City service", value: "service" },
    { label: "Resource", value: "resource" },
    { label: "About", value: "about" },
    { label: "Conditions hub", value: "hub" },
    { label: "How it works", value: "how" },
    { label: "Technology", value: "tech" },
    { label: "Programs", value: "programs" },
    { label: "Virtual program", value: "virtual" },
    { label: "Out of town", value: "travel" },
    { label: "Locations hub", value: "places" },
    { label: "Results", value: "stories" },
    { label: "Start", value: "begin" },
    { label: "Blog index", value: "journal" },
    { label: "Resources hub", value: "guides" },
    { label: "Brain assessment", value: "assess" },
    { label: "Assessment complete", value: "assessDone" },
    { label: "Assessment error", value: "assessError" },
    { label: "Discovery offer", value: "offer" },
    { label: "Discovery video", value: "offerVideo" },
    { label: "Discovery thank you", value: "offerThanks" },
  ],
};

const SHEET_TEMPLATES = new Set([
  "about",
  "hub",
  "how",
  "tech",
  "programs",
  "virtual",
  "travel",
  "places",
  "stories",
  "begin",
  "journal",
  "guides",
  "assess",
  "assessDone",
  "assessError",
  "offer",
  "offerVideo",
  "offerThanks",
]);

const sheetItemFields: Field[] = [
  text("title"),
  area("body"),
  text("href"),
  text("label"),
  text("src"),
  text("alt"),
  text("kicker"),
];

export const pageContentField: Field = {
  name: "content",
  type: "group",
  label: "Designed page content",
  fields: [
    {
      name: "home",
      type: "group",
      admin: show("home"),
      fields: [
        {
          name: "hero",
          type: "group",
          fields: [
            text("eyebrow"),
            text("line1"),
            text("line2Before"),
            text("line2Emphasis"),
            area("subtitle"),
            text("secondaryLabel"),
            pair("stats", "Stats", [text("value"), text("label")]),
          ],
        },
        { name: "doors", type: "group", fields: [text("heading"), area("body")] },
        {
          name: "proof",
          type: "group",
          fields: [text("eyebrow"), text("heading"), text("imageSrc"), text("imageAlt")],
        },
        {
          name: "why",
          type: "group",
          fields: [
            text("eyebrow"),
            text("heading"),
            pair("items", "Items", [text("title"), area("body")]),
          ],
        },
        {
          name: "steps",
          type: "group",
          fields: [
            text("eyebrow"),
            area("heading"),
            text("imageSrc"),
            text("imageAlt"),
            pair("items", "Steps", [text("number"), text("title"), area("body")]),
          ],
        },
        {
          name: "virtual",
          type: "group",
          fields: [
            text("eyebrow"),
            text("heading"),
            area("body"),
            text("primaryLabel"),
            text("primaryHref"),
            text("secondaryLabel"),
            text("secondaryHref"),
            text("tertiaryLabel"),
            text("tertiaryHref"),
            text("imageSrc"),
            text("imageAlt"),
          ],
        },
        {
          name: "recognition",
          type: "group",
          fields: [
            text("eyebrow"),
            area("heading"),
            area("body"),
            area("closing"),
            pair("cards", "Cards", [text("label"), area("body")]),
          ],
        },
        {
          name: "doctor",
          type: "group",
          fields: [
            text("eyebrow"),
            text("imageSrc"),
            text("imageAlt"),
            area("quoteBefore"),
            area("quoteEmphasis"),
            text("linkLabel"),
            text("linkHref"),
            pair("credentials", "Credentials", [text("value"), text("label")]),
          ],
        },
        {
          name: "videos",
          type: "group",
          fields: [
            text("eyebrow"),
            text("heading"),
            pair("items", "Videos", [text("id"), text("title")]),
          ],
        },
        { name: "finalCta", type: "group", fields: [text("line1"), text("line2")] },
        {
          name: "visit",
          type: "group",
          fields: [
            text("eyebrow"),
            text("heading"),
            area("body"),
            strings("highlights"),
            text("addressLine1"),
            text("addressLine2"),
            text("phone"),
            text("hoursLine1"),
            text("hoursLine2"),
            text("mapBadge"),
            text("mapTitle"),
          ],
        },
      ],
    },
    {
      name: "article",
      type: "group",
      admin: show("article"),
      fields: [
        text("name"),
        area("h1"),
        text("metaTitle"),
        area("metaDescription"),
        text("heroKicker"),
        area("heroLead"),
        area("ctaHeading"),
        section("going", "What's going on"),
        section("invest", "How we investigate"),
        section("treat", "How we treat"),
        pair("faqs", "FAQs", [text("question"), area("answer")]),
      ],
    },
    {
      name: "sector",
      type: "group",
      admin: show("sector"),
      fields: [
        text("name"),
        area("heroLine"),
        area("whatWeInvestigate"),
        text("heroImage"),
        text("galleryImage"),
        text("galleryImageAlt"),
        text("cardImageAlt"),
        area("dismissals"),
        pair("steps", "Workup", [text("number"), text("title"), area("body")]),
      ],
    },
    {
      name: "city",
      type: "group",
      admin: show("city"),
      fields: [
        area("h1"),
        area("localIntro"),
        text("metaTitle"),
        area("metaDescription"),
        text("kicker"),
        text("name"),
        area("ctaHeading"),
        section("going", "What's going on"),
        section("treat", "How we treat"),
      ],
    },
    {
      name: "location",
      type: "group",
      admin: show("location"),
      fields: [
        text("name"),
        area("h1"),
        text("metaTitle"),
        area("metaDescription"),
        area("intro"),
        text("servingLine"),
        area("driveNote"),
      ],
    },
    {
      name: "tool",
      type: "group",
      admin: show("tool"),
      fields: [
        text("name"),
        text("kicker"),
        area("description"),
        area("metaDescription"),
        pair("gallery", "Gallery", [text("src"), text("alt"), area("caption")]),
        text("resourceHref"),
        text("resourceLabel"),
        pair("explainers", "Explainers", [text("title"), area("body")]),
      ],
    },
    {
      name: "service",
      type: "group",
      admin: show("service"),
      fields: [area("h1"), area("localIntro"), text("metaTitle"), area("metaDescription"), area("description")],
    },
    {
      name: "resource",
      type: "group",
      admin: show("resource"),
      fields: [
        area("question"),
        text("metaTitle"),
        area("metaDescription"),
        text("kicker"),
        strings("intro"),
        text("answerHeading"),
        strings("answerParagraphs"),
        pair("links", "Related links", [text("label"), text("href")]),
        area("ctaHeading"),
      ],
    },
    {
      name: "sheet",
      type: "group",
      label: "Page copy",
      admin: {
        condition: (data) => SHEET_TEMPLATES.has(String((data as { template?: string } | undefined)?.template ?? "")),
      },
      fields: [
        text("eyebrow"),
        area("heading"),
        area("headingEmphasis"),
        area("subheading"),
        area("body"),
        area("closing"),
        text("imageSrc"),
        text("imageAlt"),
        text("primaryLabel"),
        text("primaryHref"),
        text("secondaryLabel"),
        text("secondaryHref"),
        text("linkLabel"),
        pair("items", "Items", sheetItemFields),
        pair("sections", "Sections", [
          text("key"),
          text("eyebrow"),
          area("heading"),
          area("body"),
          text("imageSrc"),
          text("imageAlt"),
          text("ctaLabel"),
          text("ctaHref"),
          area("closing"),
          strings("paragraphs"),
          pair("items", "Items", sheetItemFields),
        ]),
        pair("faqs", "FAQs", [text("question"), area("answer")]),
      ],
    },
  ],
};

export const postContentField: Field = {
  name: "content",
  type: "group",
  label: "Designed post content",
  fields: [
    text("kicker"),
    area("excerpt"),
    text("heroImage"),
    text("heroImageAlt"),
    strings("intro"),
    pair("sections", "Sections", [
      text("heading"),
      pair("blocks", "Blocks", [text("type"), area("text"), strings("items")]),
    ]),
    area("ctaHeading"),
    area("ctaLead"),
    text("ctaLabel"),
    text("ctaHref"),
  ],
};
