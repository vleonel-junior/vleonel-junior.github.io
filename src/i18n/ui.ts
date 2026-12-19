// Site-wide UI strings. English is the default locale (served at /),
// French lives under /fr/. Article bodies are not translated: each article
// keeps its own language and its page chrome follows that language.

export const languages = {
    en: "English",
    fr: "Français",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ui = {
    en: {
        "site.title": "Léonel VODOUNOU - Mathematical Engineering & AI",
        "site.description":
            "Portfolio of Léonel VODOUNOU, mathematical engineer and aspiring AI researcher specialized in statistics, stochastic modeling and machine learning.",

        "nav.resume": "Resume",
        "nav.projects": "Projects",
        "nav.blog": "Blog",
        "nav.fun": "Fun",
        "nav.menu": "Menu",
        "nav.theme": "Toggle theme",
        "nav.language": "Language",

        "hero.kicker": "Mathematical Engineer · Aspiring AI Researcher",
        "hero.cv": "Download CV",
        "hero.notes": "Read my notes",

        "home.about": "About Me",
        "home.location": "Cotonou, Benin",
        "home.role": "Mathematical Engineering & AI Research",
        "home.bio.1":
            "Hello, I'm Léonel! 🧙‍♂️ I hold a degree in mathematical engineering and modeling, with a background in statistics and stochastic modeling. I am currently a fellow at the <a class='text-accent hover:text-accent-strong hover:underline' href='https://www.semecity.bj' target='_blank' rel='noopener'>Benin AI Innovation Lab</a> of Sèmè City. I am particularly interested in the foundations of machine learning and the questions at the intersection of mathematics and artificial intelligence.",
        "home.bio.2":
            "My work and projects have led me to explore learning models for tabular data, with a particular focus on their interpretability. I enjoy studying methods in depth, understanding their mechanisms, implementing them, and experimenting to better grasp their capabilities and limits.",
        "home.bio.3":
            "More broadly, I am interested in representation learning, <em>world models</em>, and the links between learning, reasoning, and cognition. I aim to explore these questions further through research-oriented graduate studies, with the ambition of contributing to fundamental advances in artificial intelligence.",
        "home.writing": "Writing & Reading Notes",
        "home.series": "Series",
        "home.chapters": "chapters",
        "home.allArticles": "All articles →",
        "home.education": "Education",
        "home.publications": "Publications",
        "home.experience": "Experience",
        "home.projects": "Recent Projects",
        "home.academic": "Academic",
        "home.personal": "Personal",
        "category.academic": "Academic",
        "category.personal": "Personal",
        "home.technologies": "Technologies",
        "home.viewGithub": "View on GitHub",
        "home.allProjects": "View all projects",
        "home.certifications": "Certifications",
        "home.volunteering": "Volunteering",
        "home.community": "Community & events",
        "home.readMoreEvent": "About the event",


        "projects.title": "Projects - Léonel VODOUNOU",
        "projects.description":
            "Projects by Léonel VODOUNOU in applied mathematics, optimization and artificial intelligence.",
        "projects.heading": "Projects",
        "projects.subtitle":
            "A selection of my work in applied mathematics and artificial intelligence.",

        "fun.title": "Fun - Léonel VODOUNOU",
        "fun.description":
            "Moments, conferences, and life outside research.",
        "fun.heading": "fun",
        "fun.subtitle": "moments, conferences, and life outside the screen",
        "fun.empty": "Photos and snapshots coming soon.",

        "blog.title": "Blog - Léonel VODOUNOU",
        "blog.description":
            "Notes on machine learning, LLMs and the math behind them.",
        "blog.heading": "Blog",
        "blog.readingNotes": "Reading notes",
        "blog.series": "Series",
        "blog.seriesOf": "{n}-chapter series",
        "blog.published": "{n} published",
        "blog.by": "By",
        "blog.openNotes": "Open the reading notes",
        "blog.articles": "Articles",
        "blog.readMore": "Read more",
        "blog.minRead": "min read",

        "lang.en": "EN",
        "lang.fr": "FR",
        "lang.writtenIn.en": "In English",
        "lang.writtenIn.fr": "In French",

        "post.authors": "Authors",
        "post.author": "Author",
        "post.affiliations": "Affiliations",
        "post.affiliationValue": "Mathematical Engineering & AI",
        "post.published": "Published",
        "post.readTime": "Read time",
        "post.series": "Series",
        "post.chapter": "Chapter",
        "post.backToBlog": "Back to the blog",
        "post.backToSeries": "Back to contents:",
        "post.readingSeries": "Reading series",
        "post.articleSeries": "Article series",
        "post.viewCode": "Code on GitHub",
        "post.chapters": "Chapters",
        "post.comingSoon": "Coming soon",
        "post.discuss": "Discussion",
        "post.share": "Share",
        "post.linkCopied": "Link copied",

        "toc.title": "Contents",
        "toc.close": "Close",

        "newsletter.title": "Weekly Notes",
        "newsletter.text":
            "Every Sunday, I share what I've been learning: papers, ideas, experiments, and questions that stayed with me.",
        "newsletter.placeholder": "your@email.com",
        "newsletter.subscribe": "Subscribe",
        "newsletter.unsubscribe":
            "You can unsubscribe at any time with a single click.",

        "footer.rights": "All rights reserved.",

        "404.title": "Page not found",
        "404.text": "Sorry, the page you are looking for does not exist or has been moved.",
        "404.back": "Back to home",
    },
    fr: {
        "site.title": "Léonel VODOUNOU - Génie Mathématique & IA",
        "site.description":
            "Portfolio de Léonel VODOUNOU, ingénieur mathématicien et futur chercheur en IA, spécialisé en statistiques, modélisation stochastique et machine learning.",

        "nav.resume": "Parcours",
        "nav.projects": "Projets",
        "nav.blog": "Blog",
        "nav.fun": "Fun",
        "nav.menu": "Menu",
        "nav.theme": "Changer de thème",
        "nav.language": "Langue",

        "hero.kicker": "Ingénieur mathématicien · Futur chercheur en IA",
        "hero.cv": "Télécharger mon CV",
        "hero.notes": "Lire mes notes",

        "home.about": "À propos",
        "home.location": "Cotonou, Bénin",
        "home.role": "Génie mathématique & recherche en IA",
        "home.bio.1":
            "Bonjour, je suis Léonel ! 🧙‍♂️ Je suis diplômé en ingénierie mathématique et modélisation, avec une formation en statistiques et modélisation stochastique. Je suis actuellement fellow au <a class='text-accent hover:text-accent-strong hover:underline' href='https://www.semecity.bj' target='_blank' rel='noopener'>Benin AI Innovation Lab</a> de Sèmè City. Je m'intéresse particulièrement aux fondements de l'apprentissage automatique et aux questions qui se trouvent à la rencontre des mathématiques et de l'intelligence artificielle.",
        "home.bio.2":
            "Mes travaux et projets m'ont notamment amené à explorer les modèles d'apprentissage pour les données tabulaires, avec un intérêt particulier pour leur interprétabilité. J'aime étudier les méthodes en profondeur, comprendre leurs mécanismes, les implémenter et expérimenter pour mieux cerner leurs capacités et leurs limites.",
        "home.bio.3":
            "Plus largement, je m'intéresse à l'apprentissage des représentations, aux modèles du monde (<em>world models</em>) et aux liens entre apprentissage, raisonnement et cognition. Je souhaite approfondir ces questions dans le cadre d'études supérieures orientées recherche, avec l'ambition de contribuer aux avancées fondamentales en intelligence artificielle.",
        "home.writing": "Articles & notes de lecture",
        "home.series": "Série",
        "home.chapters": "chapitres",
        "home.allArticles": "Tous les articles →",
        "home.education": "Formation",
        "home.publications": "Publications",
        "home.experience": "Expérience",
        "home.projects": "Projets récents",
        "home.academic": "Académiques",
        "home.personal": "Personnels",
        "category.academic": "Académique",
        "category.personal": "Personnel",
        "home.technologies": "Technologies",
        "home.viewGithub": "Voir sur GitHub",
        "home.allProjects": "Voir tous les projets",
        "home.certifications": "Certifications",
        "home.volunteering": "Bénévolat",
        "home.community": "Communauté & événements",
        "home.readMoreEvent": "Voir l'événement",


        "projects.title": "Projets - Léonel VODOUNOU",
        "projects.description":
            "Projets de Léonel VODOUNOU en mathématiques appliquées, optimisation et intelligence artificielle.",
        "projects.heading": "Projets",
        "projects.subtitle":
            "Une sélection de mes travaux en mathématiques appliquées et en intelligence artificielle.",

        "fun.title": "Fun - Léonel VODOUNOU",
        "fun.description":
            "Moments, conférences et instants en dehors de la recherche.",
        "fun.heading": "fun",
        "fun.subtitle": "moments, rencontres et instants hors écran",
        "fun.empty": "Photos et souvenirs à venir prochainement.",

        "blog.title": "Blog - Léonel VODOUNOU",
        "blog.description":
            "Des notes sur le machine learning, les LLM et les mathématiques qui se cachent derrière.",
        "blog.heading": "Blog",
        "blog.readingNotes": "Notes de lecture",
        "blog.series": "Séries",
        "blog.seriesOf": "Série de {n} chapitres",
        "blog.published": "{n} publié(s)",
        "blog.by": "Par",
        "blog.openNotes": "Ouvrir les notes de lecture",
        "blog.articles": "Articles",
        "blog.readMore": "Lire la suite",
        "blog.minRead": "min de lecture",

        "lang.en": "EN",
        "lang.fr": "FR",
        "lang.writtenIn.en": "En anglais",
        "lang.writtenIn.fr": "En français",

        "post.authors": "Auteurs",
        "post.author": "Auteur",
        "post.affiliations": "Affiliations",
        "post.affiliationValue": "Génie mathématique & IA",
        "post.published": "Publié le",
        "post.readTime": "Temps de lecture",
        "post.series": "Dossier",
        "post.chapter": "Chapitre",
        "post.backToBlog": "Retour au blog",
        "post.backToSeries": "Retour au sommaire :",
        "post.readingSeries": "Série de lecture",
        "post.articleSeries": "Série d'articles",
        "post.viewCode": "Code sur GitHub",
        "post.chapters": "Chapitres",
        "post.comingSoon": "À venir",
        "post.discuss": "Discussion",
        "post.share": "Partager",
        "post.linkCopied": "Lien copié",

        "toc.title": "Sommaire",
        "toc.close": "Fermer",

        "newsletter.title": "Notes de la semaine",
        "newsletter.text":
            "Chaque dimanche, je partage ce que j'ai appris : articles de recherche, idées, expériences et questions qui me sont restées en tête.",
        "newsletter.placeholder": "vous@email.com",
        "newsletter.subscribe": "S'abonner",
        "newsletter.unsubscribe":
            "Vous pouvez vous désabonner à tout moment en un clic.",

        "footer.rights": "Tous droits réservés.",

        "404.title": "Page introuvable",
        "404.text": "Désolé, la page que vous cherchez n'existe pas ou a été déplacée.",
        "404.back": "Retour à l'accueil",
    },
} as const;

export type UiKey = keyof (typeof ui)["en"];
