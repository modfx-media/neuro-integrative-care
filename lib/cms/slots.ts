import type { BlogPost } from "@/content/blog";
import type { ConditionArticle } from "@/content/conditionArticles";
import type { Condition } from "@/content/conditions";
import type { CityLocation } from "@/content/locations";
import type { CityConditionCopy } from "@/content/pseo/cityConditionCopy";
import type { CityServiceCopy } from "@/content/pseo/cityServiceCopy";
import type { ResourceGuide } from "@/content/resources";
import type { SectorPageContent } from "@/content/sectorPageContent";
import type { Tool } from "@/content/tools";

export function toArticleSlot(article: ConditionArticle) {
  return {
    name: article.name,
    h1: article.h1,
    metaTitle: article.metaTitle,
    metaDescription: article.metaDescription,
    heroKicker: article.heroKicker,
    heroLead: article.heroLead,
    ctaHeading: article.ctaHeading,
    going: article.whatsGoingOn,
    invest: article.howWeInvestigate,
    treat: article.howWeTreat,
    faqs: article.faqs,
  };
}

export function applyArticle(article: ConditionArticle, slot: ReturnType<typeof toArticleSlot>): ConditionArticle {
  return {
    ...article,
    name: slot.name,
    h1: slot.h1,
    metaTitle: slot.metaTitle,
    metaDescription: slot.metaDescription,
    heroKicker: slot.heroKicker,
    heroLead: slot.heroLead,
    ctaHeading: slot.ctaHeading,
    whatsGoingOn: slot.going,
    howWeInvestigate: slot.invest,
    howWeTreat: slot.treat,
    faqs: slot.faqs,
  };
}

export function toSectorSlot(condition: Condition, sector: SectorPageContent) {
  return {
    name: condition.name,
    heroLine: condition.heroLine,
    whatWeInvestigate: condition.whatWeInvestigate,
    heroImage: condition.heroImage ?? "",
    galleryImage: condition.galleryImage ?? "",
    galleryImageAlt: condition.galleryImageAlt ?? "",
    cardImageAlt: condition.cardImageAlt ?? "",
    dismissals: sector.dismissals,
    steps: sector.workupSteps,
  };
}

export function applySector(
  condition: Condition,
  sector: SectorPageContent,
  slot: ReturnType<typeof toSectorSlot>,
) {
  return {
    condition: {
      ...condition,
      name: slot.name,
      heroLine: slot.heroLine,
      whatWeInvestigate: slot.whatWeInvestigate,
      heroImage: slot.heroImage || condition.heroImage,
      galleryImage: slot.galleryImage || condition.galleryImage,
      galleryImageAlt: slot.galleryImageAlt || condition.galleryImageAlt,
      cardImageAlt: slot.cardImageAlt || condition.cardImageAlt,
    },
    sector: {
      dismissals: slot.dismissals,
      workupSteps: slot.steps,
    } satisfies SectorPageContent,
  };
}

export function toCitySlot(copy: CityConditionCopy, article: ConditionArticle) {
  return {
    h1: copy.h1,
    localIntro: copy.localIntro,
    metaTitle: copy.metaTitle,
    metaDescription: copy.metaDescription,
    kicker: article.heroKicker,
    name: article.name,
    ctaHeading: article.ctaHeading,
    going: article.whatsGoingOn,
    treat: article.howWeTreat,
  };
}

export function toLocationSlot(city: CityLocation) {
  return {
    name: city.name,
    h1: city.h1,
    metaTitle: city.metaTitle,
    metaDescription: city.metaDescription,
    intro: city.intro,
    servingLine: city.servingLine,
    driveNote: city.driveNote,
  };
}

export function applyLocation(city: CityLocation, slot: ReturnType<typeof toLocationSlot>): CityLocation {
  return { ...city, ...slot };
}

export function toToolSlot(tool: Tool) {
  return {
    name: tool.name,
    kicker: tool.kicker,
    description: tool.description,
    metaDescription: tool.metaDescription,
    gallery: (tool.gallery ?? []).map((item) => ({
      src: item.src,
      alt: item.alt,
      caption: item.caption,
    })),
    resourceHref: tool.resource?.href ?? "",
    resourceLabel: tool.resource?.label ?? "",
    explainers: tool.explainer ?? [],
  };
}

export function applyTool(tool: Tool, slot: ReturnType<typeof toToolSlot>): Tool {
  return {
    ...tool,
    name: slot.name,
    kicker: slot.kicker,
    description: slot.description,
    metaDescription: slot.metaDescription,
    gallery: slot.gallery.length
      ? slot.gallery.map((item, index) => ({
          ...item,
          width: tool.gallery?.[index]?.width ?? 0,
          height: tool.gallery?.[index]?.height ?? 0,
        }))
      : tool.gallery,
    resource:
      slot.resourceHref || slot.resourceLabel
        ? { href: slot.resourceHref || tool.resource?.href || "", label: slot.resourceLabel || tool.resource?.label || "" }
        : tool.resource,
    explainer: slot.explainers.length ? slot.explainers : tool.explainer,
  };
}

export function toServiceSlot(copy: CityServiceCopy, tool: Tool) {
  return {
    h1: copy.h1,
    localIntro: copy.localIntro,
    metaTitle: copy.metaTitle,
    metaDescription: copy.metaDescription,
    description: tool.description,
  };
}

export function toResourceSlot(guide: ResourceGuide) {
  return {
    question: guide.question,
    metaTitle: guide.metaTitle,
    metaDescription: guide.metaDescription,
    kicker: guide.kicker,
    intro: guide.intro,
    answerHeading: guide.answerHeading,
    answerParagraphs: guide.answerParagraphs,
    links: guide.relatedLinks,
    ctaHeading: guide.ctaHeading,
  };
}

export function applyResource(guide: ResourceGuide, slot: ReturnType<typeof toResourceSlot>): ResourceGuide {
  return {
    ...guide,
    question: slot.question,
    metaTitle: slot.metaTitle,
    metaDescription: slot.metaDescription,
    kicker: slot.kicker,
    intro: slot.intro,
    answerHeading: slot.answerHeading,
    answerParagraphs: slot.answerParagraphs,
    relatedLinks: slot.links,
    ctaHeading: slot.ctaHeading,
  };
}

export function toPostSlot(post: BlogPost) {
  return {
    kicker: post.kicker,
    excerpt: post.excerpt,
    heroImage: post.heroImage,
    heroImageAlt: post.heroImageAlt,
    intro: post.intro ?? [],
    sections: post.sections.map((section) => ({
      heading: section.heading ?? "",
      blocks: section.blocks.map((block) => ({
        type: block.type,
        text: block.text ?? "",
        items: block.items ?? [],
      })),
    })),
    ctaHeading: post.ctaHeading,
    ctaLead: post.ctaLead,
    ctaLabel: post.ctaLinkLabel,
    ctaHref: post.ctaLinkHref,
  };
}

export function applyPost(post: BlogPost, slot: ReturnType<typeof toPostSlot>): BlogPost {
  return {
    ...post,
    kicker: slot.kicker,
    excerpt: slot.excerpt,
    heroImage: slot.heroImage,
    heroImageAlt: slot.heroImageAlt,
    intro: slot.intro,
    sections: slot.sections.map((section) => ({
      heading: section.heading || undefined,
      blocks: section.blocks.map((block) => ({
        type: block.type === "list" ? "list" : "paragraph",
        text: block.text || undefined,
        items: block.items.length ? block.items : undefined,
      })),
    })),
    ctaHeading: slot.ctaHeading,
    ctaLead: slot.ctaLead,
    ctaLinkLabel: slot.ctaLabel,
    ctaLinkHref: slot.ctaHref,
  };
}
