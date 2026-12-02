/** Typed access to the JSON files the family edits in the Studio. */
import homeJson from './home.json';
import scenariosJson from './scenarios.json';
import albumJson from './album.json';
import factsJson from './facts.json';
import resourcesJson from './resources.json';
import teamJson from './team.json';
import anywhereJson from './anywhere.json';
import aboutJson from './about.json';
import survivorsJson from './survivors.json';
import getInvolvedJson from './get-involved.json';
import isrJson from './isr.json';
import pediatriciansJson from './pediatricians.json';
import checklistJson from './checklist.json';
import quizJson from './quiz.json';
import flyerJson from './flyer.json';
import eventsPageJson from './events-page.json';
import waterWatcherJson from './water-watcher.json';
import { review } from '../lib/review';

export interface Fact {
  stat: string;
  label: string;
  detail?: string;
  /** Home page only: show this one big, with the picture of children. */
  feature?: boolean;
  /** Home page only: a small picture over the number ("ages", "homes" or "fence"). */
  picture?: string;
  link?: string;
  linkText?: string;
  source: string;
  sourceUrl: string;
}
export interface Resource {
  name: string;
  url: string;
  description: string;
}
export interface AnywherePlace {
  icon: string;
  title: string;
  text: string;
  tip?: string;
  source?: string;
  sourceUrl?: string;
  source2?: string;
  sourceUrl2?: string;
  link?: string;
  linkLabel?: string;
}
export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  photoAlt?: string;
}
/** Dad's ISR story box. The Studio drops empty fields when it saves, so most of these are optional. */
export interface IsrBox {
  programName: string;
  blurb: string;
  /** Why we recommend ISR specifically (shown in the home page ISR section). */
  stance?: string;
  disclosure?: string;
  photo?: string;
  photoAlt?: string;
}

export const home = homeJson;
export type AlbumPhoto = { photo?: string; alt?: string; caption?: string; wide?: boolean; focus?: string };
export type AlbumVideo = { title?: string; date?: string; url?: string; caption?: string };
/** Photos & videos: the fold-away albums on About, Events, Adam's Story and Survivors & Families. */
export const album: {
  videosTitle?: string; videosText?: string; videos?: AlbumVideo[];
  villageTitle?: string; villageText?: string; village?: AlbumPhoto[];
  family?: AlbumPhoto[];
} = albumJson;
/** "Where will the kids be?" on the home page: three checks for each place. */
export const scenarios: { id: string; label: string; fact?: string; source?: string; sourceUrl?: string; checks: string[]; link?: string; linkText?: string }[] = scenariosJson;
export const headline: Fact[] = factsJson.headline ?? [];
export const factGroups: { title: string; intro?: string; facts: Fact[] }[] = factsJson.groups ?? [];
/** Survivors & Families shows The Facts page's "Nonfatal drowning" numbers, so each number is typed once. */
export const nonfatal: Fact[] = factGroups.find((g) => /nonfatal/i.test(g.title))?.facts ?? [];
export const survivorResources: Resource[] = resourcesJson.survivor ?? [];
export const resourceGroups: { title: string; items: Resource[] }[] = resourcesJson.groups ?? [];
export const team: TeamMember[] = teamJson ?? [];
export const about: { photo?: string; photoAlt?: string; caption?: string } = aboutJson;
/** Photos on Survivors & Families and Get Involved (edited in the Studio). */
export const survivorsPhotos: {
  photo?: string; photoAlt?: string; caption?: string;
  photo2?: string; photo2Alt?: string; caption2?: string;
  lifePhotos?: { photo?: string; alt?: string; caption?: string }[];
  momentsTitle?: string; momentsText?: string;
  moments?: { photo?: string; alt?: string; caption?: string; wide?: boolean; focus?: string }[];
  siblingPhoto?: string; siblingPhotoAlt?: string; siblingCaption?: string;
} = survivorsJson;
export const getInvolvedPhoto: { photo?: string; photoAlt?: string; caption?: string } = getInvolvedJson;
export const isr: IsrBox = isrJson;
/** "What pediatricians say" box on the ISR page and the home page. */
export const pediatricians: {
  title?: string;
  summary?: string;
  points?: string[];
  source?: string;
  sourceUrl?: string;
  policyUrl?: string;
} = pediatriciansJson;
export const anywhere: Omit<typeof anywhereJson, 'places'> & { places: AnywherePlace[] } = anywhereJson;
/** Printable home water safety checklist (/checklist). The Studio drops empty lists, so they default to []. */
export const checklist = {
  title: checklistJson.title ?? 'Home water safety checklist',
  intro: checklistJson.intro ?? '',
  sections: (checklistJson.sections ?? []).map((s: { title: string; items?: string[] }) => ({ title: s.title, items: s.items ?? [] })),
  sitterTitle: checklistJson.sitterTitle ?? 'For babysitters and grandparents',
  sitterIntro: checklistJson.sitterIntro ?? '',
  sitterItems: (checklistJson.sitterItems ?? []) as string[],
  sitterBlanks: (checklistJson.sitterBlanks ?? []) as string[],
};

export interface QuizQuestion {
  question: string;
  choices: string[];
  answer: string;
  explain: string;
  source: string;
  sourceUrl: string;
}
const quizData = quizJson as Partial<{
  title: string;
  intro: string;
  questions: Partial<QuizQuestion>[];
  certificateTitle: string;
  certificateText: string;
}>;
/**
 * Water safety quiz (/quiz). A question only shows when its answer matches one of its choices
 * word for word, so a typo in the Studio skips that question instead of marking every answer wrong.
 */
export const quiz = {
  title: quizData.title || 'How water safe is your family?',
  intro: quizData.intro ?? '',
  certificateTitle: quizData.certificateTitle || 'Water Safety Champion',
  certificateText: quizData.certificateText ?? '',
  questions: (quizData.questions ?? [])
    .map((q) => ({
      question: q.question?.trim() ?? '',
      choices: (q.choices ?? []).map((c) => c?.trim() ?? '').filter(Boolean),
      answer: q.answer?.trim() ?? '',
      explain: q.explain ?? '',
      source: q.source ?? '',
      sourceUrl: q.sourceUrl ?? '',
    }))
    .filter((q) => {
      const ok = q.question && q.choices.length > 1 && q.choices.includes(q.answer);
      if (!ok && q.question) console.warn(`[quiz] Skipping "${q.question}": its answer doesn't match any of its choices.`);
      return ok;
    }),
};

/** Printable flyer and handout cards for pediatricians, daycares and sitters (/flyer). */
const flyerData = flyerJson as Partial<typeof flyerJson>;
export const flyer = {
  title: flyerData.title || 'Drowning is silent. Layer up.',
  intro: flyerData.intro ?? '',
  facts: (flyerData.facts ?? []) as Fact[],
  layersTitle: flyerData.layersTitle || 'No single layer is enough. Stack them.',
  layers: (flyerData.layers ?? []) as { name: string; text: string }[],
  storyTitle: flyerData.storyTitle || 'Why our family cares',
  story: flyerData.story ?? '',
  quote: flyerData.quote ?? '',
  quoteBy: flyerData.quoteBy ?? '',
  qrLabel: flyerData.qrLabel ?? '',
  cardTitle: flyerData.cardTitle || 'Check the water first.',
  cardLead: flyerData.cardLead || 'No single layer is enough, so layer up:',
  cardItems: (flyerData.cardItems ?? []) as string[],
};

/** The "Want us at your school…" box on the Events page. Shows when no upcoming event has a real place yet. */
export const eventsPage: { inviteTitle?: string; inviteText?: string } = eventsPageJson;

/** "Last reviewed" and "At a glance" for The Facts (Studio → Statistics). */
export const factsReview = review(factsJson);
/** "Last reviewed" for Survivors & Families (Studio → Pages → Survivors & Families). */
export const survivorsReview = review(survivorsJson);

/** The "Remind me every May" sign-up on the Water Watcher page. Shows only when the newsletter form is set up. */
export const waterWatcher: { reminderTitle?: string; reminderText?: string } = waterWatcherJson;
