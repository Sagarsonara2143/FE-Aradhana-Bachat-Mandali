import type { Localized } from "@/lib/localize";

export type PlanType = "RD" | "Term" | "DT" | "SN";

export type PlanTable = {
  title: Localized;
  columns: Localized<string[]>;
  rows: (string | number)[][];
  /** Optional footnote rendered under the table. */
  note?: Localized;
};

export type Plan = {
  slug: string;
  name: string;
  type: PlanType;
  tagline: Localized;
  shortDescription: Localized;
  benefits: Localized<string[]>;
  /** Longer overview shown on the detail page. */
  overview?: Localized;
  eligibility?: Localized<string[]>;
  notes?: Localized<string[]>;
  table?: PlanTable;
};

export type GalleryImage = {
  id: string;
  title: Localized;
  category?: Localized;
  /** Public path or remote URL. */
  src: string;
  width: number;
  height: number;
};

export type EventItem = {
  slug: string;
  title: Localized;
  /** ISO date string. */
  date: string;
  excerpt: Localized;
  image?: string;
  /** Full body paragraphs shown on the detail page. */
  content?: Localized<string[]>;
};

export type LegalDocument = {
  id: string;
  title: Localized;
  category: Localized;
  fileUrl: string;
  updatedAt?: string;
};

export type VideoItem = {
  id: string;
  title: Localized;
  /** YouTube video id or full embed URL. */
  youtubeId?: string;
  videoUrl?: string;
  thumbnail?: string;
};
