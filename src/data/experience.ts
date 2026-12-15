import type { Text } from "../i18n/utils";

export interface ExperienceItem {
  company: Text;
  role: Text;
  startDate: Text;
  endDate: Text;
  description: Text;
  technologies: string[];
  logo?: string;
  url?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    company: {
      en: "Sèmè City Development Agency (ADSC) — Benin AI Innovation Lab (Benin)",
      fr: "Agence de Développement de Sèmè City (ADSC) — Benin AI Innovation Lab (Bénin)",
    },
    role: {
      en: "AI Innovation Lab Fellow (Intern)",
      fr: "Stagiaire Fellow — Benin AI Innovation Lab",
    },
    startDate: { en: "Dec 2026", fr: "déc. 2026" },
    endDate: { en: "Present", fr: "En cours" },
    description: {
      en: "Selected as a fellow at the Benin AI Innovation Lab to build and publish open-source AI solutions for real-world challenges submitted by public and private organizations in Benin. Contributing across multiple applied problem tracks—including the Boussole project (fine-grained poverty mapping from household surveys, satellite imagery, and open geospatial data, alongside a searchable impact-evaluation base and an AI decision-support agent)—through research synthesis, prototyping, code reviews, and weekly demos.",
      fr: "Sélectionné comme fellow au sein du Benin AI Innovation Lab pour concevoir et publier en open source des solutions d'IA répondant à des problématiques réelles soumises par des organisations publiques et privées au Bénin. Contribution à plusieurs chantiers appliqués — dont le projet Boussole (cartographie fine de l'extrême pauvreté à partir d'enquêtes ménages, d'images satellites et de données géospatiales ouvertes, base interrogeable d'évaluations d'impact et agent d'IA d'aide à la décision) — avec veille scientifique, prototypage, revues de code et démonstrations hebdomadaires.",
    },
    technologies: ["Python", "Machine Learning", "AI Agents", "Geospatial Data", "Open Source"],
    url: "https://www.semecity.bj",
  },
  {
    company: "LKA Services (Bénin)",
    role: {
      en: "Data Scientist Intern (End-of-Studies Internship)",
      fr: "Stagiaire Data Scientist (stage de fin d'études)",
    },
    startDate: { en: "Sep 2025", fr: "sept. 2025" },
    endDate: { en: "Dec 2025", fr: "déc. 2025" },
    description: {
      en: "Designed and developed data processing and analysis solutions. Automated classification processes and contributed to improving data management systems to optimize decision-making.",
      fr: "Conception et développement de solutions de traitement et d'analyse de données. Automatisation de processus de classification et contribution à l'amélioration des systèmes de gestion des données pour optimiser la prise de décision.",
    },
    technologies: ["Data Analysis", "Python", "Automation", "Machine Learning"]
  },
  {
    company: {
      en: "LESCAL (Laboratory for Statistical Studies and Application & Software Design)",
      fr: "LESCAL (Laboratoire d'Études Statistiques et Conception d'Applications et Logiciels)",
    },
    role: { en: "Data Scientist Intern", fr: "Stagiaire Data Scientist" },
    startDate: { en: "Aug 2024", fr: "août 2024" },
    endDate: { en: "Oct 2024", fr: "oct. 2024" },
    description: {
      en: "Contributed to statistical studies and software application design. Analyzed datasets to extract actionable insights and supported the development of data-driven applications.",
      fr: "Participation à des études statistiques et à la conception d'applications logicielles. Analyse de jeux de données pour en tirer des enseignements exploitables et appui au développement d'applications fondées sur les données.",
    },
    technologies: ["Statistics", "Data Conception", "Software Design"]
  }
];
