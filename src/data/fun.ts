import type { Text } from "../i18n/utils";

export interface FunPhotoItem {
  /** Image path under public/, e.g. "/images/fun/photo.jpg" */
  src: string;
  alt: Text;
  caption?: Text;
  /** Column placement on desktop to balance portrait heights */
  column: "left" | "right";
}

export const funPhotos: FunPhotoItem[] = [
  {
    src: "/images/fun/dli-nigeria-2026-1.jpg",
    alt: {
      en: "Léonel at Deep Learning Indaba 2026 in Lagos, Nigeria",
      fr: "Léonel au Deep Learning Indaba 2026 à Lagos, au Nigeria",
    },
    caption: {
      en: "Deep Learning Indaba 2026 · Lagos, Nigeria",
      fr: "Deep Learning Indaba 2026 · Lagos, Nigeria",
    },
    column: "left",
  },
  {
    src: "/images/fun/dli-nigeria-2026-2.jpg",
    alt: {
      en: "Poster session at Deep Learning Indaba 2026 in Nigeria",
      fr: "Session poster au Deep Learning Indaba 2026 au Nigeria",
    },
    caption: {
      en: "Poster session · Deep Learning Indaba 2026, Nigeria",
      fr: "Session poster · Deep Learning Indaba 2026, Nigeria",
    },
    column: "left",
  },
  {
    src: "/images/fun/soutenance-2025.jpg",
    alt: {
      en: "Léonel on the day of his engineering thesis defense in 2025",
      fr: "Léonel le jour de sa soutenance de diplôme d'ingénieur en 2025",
    },
    caption: {
      en: "Engineering thesis defense · 2025",
      fr: "Soutenance de diplôme d'ingénieur · 2025",
    },
    column: "right",
  },
  {
    src: "/images/fun/dli-nigeria-2026-3.jpg",
    alt: {
      en: "With a fellow participant at Deep Learning Indaba 2026 in Nigeria",
      fr: "Avec un participant au Deep Learning Indaba 2026 au Nigeria",
    },
    caption: {
      en: "Deep Learning Indaba 2026 · Lagos, Nigeria",
      fr: "Deep Learning Indaba 2026 · Lagos, Nigeria",
    },
    column: "right",
  },
];
