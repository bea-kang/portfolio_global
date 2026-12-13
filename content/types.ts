import type { DecisionFlow } from "@/components/CaseStudy";

export type ZigzagCase = {
  number: string;
  title: string;
  period: string;
  background: string[];
  action: (string | DecisionFlow)[];
  results: { label: string; value: string }[];
  resultsNote?: string;
  /** Results are a sentence on where the project stands, not numbers,
   * so they render at body size instead of as big stats. */
  resultsAsText?: boolean;
  lesson: string[];
  media: { src: string; alt: string; caption?: string }[];
  /** "small" shows the shots in a narrower block, all at one height. */
  mediaSize?: "small";
  /** One demo clip, shown above the background. */
  video?: { src: string; caption?: string };
  /** Side-by-side live demo iframes (e.g. A/B landing pages). */
  demoFrames?: { label: string; src: string }[];
  /** External coverage / write-ups about the project. */
  links?: { source: string; title: string; href: string }[];
};

export type UiDict = {
  nav: {
    piyonna: string;
    zigzag: string;
    methinks: string;
    methinksPm: string;
    methinksResearch: string;
    side: string;
  };
  backgroundLabel: string;
  actionLabel: string;
  resultsLabel: string;
  referencesLabel: string;
  lessonLabel: string;
  emailCta: string;
};
