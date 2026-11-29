export interface QuizQuestion {
  /** Stable key; never reuse a key for a different question. */
  id: string;
  /** Short eyebrow label shown above the prompt, e.g. "Interest Rates". */
  label: string;
  prompt: string;
  options: string[];
}

/** Hex colours (#RRGGBB). Applied as CSS variables at runtime. */
export interface ThemeColors {
  background: string;
  surface: string;
  border: string;
  primary: string;
  /** Text and icons placed on top of `primary`. */
  onPrimary: string;
  text: string;
  muted: string;
}

export interface BrandImage {
  /** Path under /public, e.g. "/events/acme/logo.svg". */
  src: string;
  alt: string;
}

export interface EventBrand {
  colors: ThemeColors;
  /** Full logo for the welcome screen and share card. */
  logo: BrandImage;
  /** Compact mark for headers and the favicon. */
  logoMark: BrandImage;
  /** Optional decorative image, faded into the background. */
  motif?: string;
  /** CSS font-family stack. */
  fontFamily: string;
  /** Stylesheet that loads the font, e.g. a Google Fonts URL. */
  fontStylesheet?: string;
}

export interface EventCopy {
  welcomeTitle: string;
  welcomeBody: string;
  startLabel: string;
  resultTitle: string;
  resultBody: string;
  /** Optional closing call to action on the results page. */
  resultCta?: { label: string; href?: string };
  tvTitle: string;
  tvBody: string;
  tvJoinPrompt: string;
}

export interface EventConfig {
  /** URL slug, also the partition key for stored responses. */
  id: string;
  name: string;
  brand: EventBrand;
  copy: EventCopy;
  questions: QuizQuestion[];
  /** Demo events allow the same device to vote repeatedly. */
  allowMultipleSubmissions: boolean;
}

export interface WordCount {
  text: string;
  count: number;
}

export type SubmitStatus = "accepted" | "duplicate";
