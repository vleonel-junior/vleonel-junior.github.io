import type { Text } from "../i18n/utils";

export interface FunPhotoItem {
  /** Image path under public/, e.g. "/images/fun/photo.jpg" */
  src: string;
  alt: Text;
  caption?: Text;
  /** Layout width in the 3-column desktop grid */
  span?: 1 | 2;
  /** CSS object-position class for balanced framing */
  objectPosition?: string;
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
    span: 1,
    objectPosition: "object-top",
  },
  {
    src: "/images/fun/dli-nigeria-2026-2.jpg",
    alt: {
      en: "Poster session (GP-145) at Deep Learning Indaba 2026 in Nigeria",
      fr: "Session poster (GP-145) au Deep Learning Indaba 2026 au Nigeria",
    },
    caption: {
      en: "Poster session · Deep Learning Indaba 2026, Nigeria",
      fr: "Session poster · Deep Learning Indaba 2026, Nigeria",
    },
    span: 1,
    objectPosition: "object-top",
  },
  {
    src: "/images/fun/dli-nigeria-2026-poster-gp63.jpg",
    alt: {
      en: "Poster session (GP-63) at Deep Learning Indaba 2026 in Nigeria",
      fr: "Session poster (GP-63) au Deep Learning Indaba 2026 au Nigeria",
    },
    caption: {
      en: "Poster session · Deep Learning Indaba 2026, Nigeria",
      fr: "Session poster · Deep Learning Indaba 2026, Nigeria",
    },
    span: 1,
    objectPosition: "object-top",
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
    span: 1,
    objectPosition: "object-top",
  },
  {
    src: "/images/fun/dli-nigeria-2026-discussion.jpg",
    alt: {
      en: "Group discussion at Deep Learning Indaba 2026 in Nigeria",
      fr: "Échanges en groupe au Deep Learning Indaba 2026 au Nigeria",
    },
    caption: {
      en: "Group discussions · Deep Learning Indaba 2026, Nigeria",
      fr: "Échanges en groupe · Deep Learning Indaba 2026, Nigeria",
    },
    span: 2,
    objectPosition: "object-[center_35%]",
  },
];
