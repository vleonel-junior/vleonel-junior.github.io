import type { Text } from "../i18n/utils";

// Events attended and communities joined. Kept apart from certifications:
// these show involvement in the AI ecosystem, not validated skills.
export interface CommunityItem {
    title: Text;
    organization: Text;
    period: Text;
    description: Text;
    /** Proof: certificate, badge or public page */
    proof?: { href: string; label: Text };
    /** Logo banner shown under the date, 480 x 240 */
    banner?: string;
}

export const communityData: CommunityItem[] = [
    {
        title: { en: "Quantum Africa member", fr: "Membre de Quantum Africa" },
        organization: {
            en: "Quantum Africa · Pan-African Quantum Network",
            fr: "Quantum Africa · Réseau panafricain des technologies quantiques",
        },
        period: { en: "Dec 2026", fr: "Déc. 2026" },
        description: {
            en: "Member of Quantum Africa, a pan-African non-profit network uniting quantum researchers, enthusiasts, and builders to expand research, education, and collaborations shaping Africa's quantum ecosystem.",
            fr: "Membre de Quantum Africa, le réseau panafricain à but non lucratif qui réunit chercheurs, passionnés et acteurs de l'écosystème pour développer la recherche, l'éducation et les collaborations autour des technologies quantiques en Afrique.",
        },
        banner: "/images/community/quantum-africa.png",
    },
    {
        title: "Deep Learning IndabaX Bénin 2026",
        organization: {
            en: "IndabaX Benin Republic · In-person participant",
            fr: "IndabaX Bénin · Participant en présentiel",
        },
        period: { en: "Sep 2026", fr: "Sept. 2026" },
        description: {
            en: "Took part in person in the three days of the Benin edition of the Deep Learning Indaba, the gathering of the African machine learning community (September 10 to 12, 2026).",
            fr: "Participation en présentiel aux trois jours de l'édition béninoise du Deep Learning Indaba, le rendez-vous de la communauté africaine du machine learning (du 10 au 12 septembre 2026).",
        },
        proof: {
            href: "/documents/indabax-benin-2026-certificat.pdf",
            label: { en: "Certificate of participation", fr: "Certificat de participation" },
        },
        banner: "/images/community/indabax-benin-2026.png",
    },
    {
        title: "Deep Learning Indaba 2026",
        organization: {
            en: "Pan-Atlantic University, Lagos (Nigeria) · In-person participant",
            fr: "Pan-Atlantic University, Lagos (Nigeria) · Participant en présentiel",
        },
        period: { en: "Aug 2026", fr: "Août 2026" },
        description: {
            en: "Took part in the annual Deep Learning Indaba (August 1 to 6, 2026), the flagship pan-African machine learning gathering, whose 2026 theme was sovereign intelligence: Africa building and understanding its own AI systems, data and research.",
            fr: "Participation au Deep Learning Indaba annuel (du 1er au 6 août 2026), le grand rassemblement panafricain du machine learning, dont le thème 2026 était l'intelligence souveraine : une Afrique qui construit et comprend ses propres systèmes d'IA, ses données et sa recherche.",
        },
        proof: {
            href: "/documents/deep-learning-indaba-2026-certificat.pdf",
            label: { en: "Certificate of attendance", fr: "Attestation de présence" },
        },
        banner: "/images/community/deep-learning-indaba-2026.png",
    },
    {
        title: { en: "Cohere Labs community member", fr: "Membre de la communauté Cohere Labs" },
        organization: "Cohere Labs · Open Science Initiative",
        period: { en: "2026", fr: "2026" },
        description: {
            en: "Member of Cohere Labs' open science community. I regularly attend the courses and sessions the community organizes on the research topics I work on.",
            fr: "Membre de la communauté open science de Cohere Labs. Je suis régulièrement les cours et sessions organisés par la communauté sur les sujets de recherche qui m'intéressent.",
        },
        proof: {
            href: "/images/community/cohere-labs-community-member.webp",
            label: { en: "Member badge", fr: "Badge de membre" },
        },
        banner: "/images/community/cohere-labs.webp",
    },
];
