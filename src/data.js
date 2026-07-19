export const profile = {
  firstName: "Taha",
  lastName: "TURKAN",
  // Déposez votre photo dans public/profile.jpg (même nom) pour qu'elle apparaisse.
  photo: "/profile.jpg",
  formationShort: "Étudiant MIAGE",
  searchShort: "Recherche alternance 2026",
  title: "Portfolio",
  subtitle: "Futur étudiant",
  bioLines: [
    "Étudiant admis en L3 MIAGE à Paris Nanterre.",
    "Passionné par le développement web, l'analyse de données et l'IA.",
    "Recherche une alternance (12 mois) pour l'entrée en L3 — rythme 2 jours à l'université / 3 jours en entreprise.",
  ],
  email: "taha78955@gmail.com",
  linkedin: "https://www.linkedin.com/in/taha-turkan",
  github: "https://github.com/Captain78lii",
  phone: "+33 7 69 32 19 84",
  location: "Île-de-France",
  permis: "Permis B — Mobilité Île-de-France",
}

// Texte à compléter par Taha, + déposez les fichiers dans public/ (cv.pdf, lettre-motivation.pdf)
export const whoIAm = {
  paragraphs: [
    "Je m'appelle Taha TURKAN et je suis étudiant en Licence MIAGE (Méthodes Informatiques Appliquées à la Gestion des Entreprises). Cette formation me permet d'acquérir des compétences solides en développement informatique et en gestion des systèmes d'information.",
    "Passionné par la résolution de problèmes et l'exploitation des données, je développe des applications aussi bien en back-end (SQL, PHP, Java) qu'en front-end (JavaScript, HTML/CSS), avec une base solide en algorithmique et en mathématiques appliquées à l'informatique. J'aime concevoir des solutions fiables, performantes et adaptées aux besoins des utilisateurs.",
    "En parallèle de mes études, je finance mon parcours en travaillant comme employé polyvalent en restauration en soirée et livreur le week-end. Ces expériences m'ont permis de développer mon sens de l'organisation, mon autonomie, mon esprit d'équipe et ma capacité à gérer les priorités dans un environnement dynamique.",
    "Je suis actuellement à la recherche d'une alternance de 12 mois à partir de septembre 2026, afin de mettre mes compétences en pratique, d'approfondir mes connaissances et de contribuer à des projets concrets.",
  ],
  highlights: [
    "Taha TURKAN",
    "Licence MIAGE",
    "back-end",
    "front-end",
    "employé polyvalent en restauration",
    "livreur le week-end",
    "sens de l'organisation",
    "autonomie",
    "esprit d'équipe",
    "capacité à gérer les priorités",
    "alternance de 12 mois à partir de septembre 2026",
  ],
  cv: "/cv.pdf",
  coverLetter: "/lettre-motivation.pdf",
}

export const education = {
  // matière → topics : liste de mots-clés affichés au clic (à compléter)
  licence: {
    degree: "Licence MIAGE",
    school: "Université Paris Nanterre",
    years: "2024 — 2027",
    status: "L3 en alternance dès 2026",
    subjects: [
      {
        label: "Analyse et probabilités",
        topics: ["Séries numériques", "Probabilités", "Séries entières", "Fonctions génératrices"],
      },
      {
        label: "Algorithmique et programmation (C)",
        topics: [
          "Fonctions",
          "Pointeurs",
          "Structures",
          "Allocation dynamique",
          "Fichiers",
          "Récursivité",
          "Listes chaînées",
          "Piles & files",
          "Arbres binaires de recherche",
          { label: "Suites récurrentes", upcoming: true },
          { label: "Tris (bulles, sélection)", upcoming: true },
          { label: "Invariants de boucle", upcoming: true },
        ],
      },
      {
        label: "Systèmes d'exploitation",
        topics: [
          "Représentation binaire",
          "Shell (Bash / PowerShell)",
          "Variables d'environnement",
          "Processus & ordonnancement",
          "Gestion mémoire & pagination",
          { label: "Modèle OSI", upcoming: true },
          { label: "Adressage IP (IPv4 / IPv6)", upcoming: true },
          { label: "TCP vs UDP", upcoming: true },
          { label: "NAT", upcoming: true },
          { label: "Couche physique (Shannon)", upcoming: true },
          { label: "Trames Ethernet", upcoming: true },
          { label: "ARP", upcoming: true },
        ],
      },
      {
        label: "Bases de données (SQL)",
        topics: [
          "Langage de définition de données (LDD)",
          "Insertion de données",
          "Tables de vérité & filtres",
          "Jointures",
          "Ensembles & fonctions",
          "Expressions régulières (RegExp)",
          "Agrégation & sous-requêtes",
          { label: "Modèle relationnel", upcoming: true },
          { label: "Algèbre relationnelle", upcoming: true },
          { label: "Calcul relationnel", upcoming: true },
          { label: "Clés primaires & étrangères", upcoming: true },
          { label: "Dépendances fonctionnelles & formes normales", upcoming: true },
          { label: "Vues", upcoming: true },
        ],
      },
      {
        label: "Projet orienté objet (Java)",
        topics: [
          "UML",
          { label: "Diagramme de séquence", upcoming: true },
          "Encapsulation",
          "Héritage",
          "Abstraction",
          "Surcharge",
          "Composition",
          "Copie d'objet",
          "Tableaux",
          "Flux (E/S)",
          "Exceptions",
          { label: "Streams (map / reduce)", upcoming: true },
          { label: "Collections avancées (HashSet, TreeSet)", upcoming: true },
          { label: "Classes abstraites & interfaces", upcoming: true },
          { label: "Polymorphisme", upcoming: true },
          { label: "Diagramme d'état-transition", upcoming: true },
          { label: "GRASP", upcoming: true },
          { label: "OCL", upcoming: true },
        ],
      },
      {
        label: "Programmation web",
        note: "Création de sites statiques, interactifs et dynamiques.",
        topics: ["HTML", "CSS", "JavaScript", "PHP"],
      },
      {
        label: "Compétences numériques — Microsoft 365",
        topics: ["Traitement de texte", "Tableur & formules", "Présentation", "Documents multimédias"],
      },
      {
        label: "Algèbre linéaire pour l'informatique",
        topics: [
          "Opérations sur les matrices",
          "Trace & déterminant",
          "Matrices semblables",
          "Vecteurs",
          "Transformations linéaires",
          "Géométrie vectorielle",
        ],
      },
      {
        label: "Systèmes d'information",
        upcoming: true,
        topics: [
          "Définition & rôle du SI",
          "Structures organisationnelles (Mintzberg)",
          "STT, SIG, SAD, SID",
          "Système de décision / opérant",
          "Intégration des systèmes (ERP, CRM)",
          "MOA / MOE",
          "Cloud (IaaS, PaaS, SaaS)",
          "Modélisation entité-association",
          "Modèle EAV (Entité-Attribut-Valeur)",
          "Pyramide des savoirs (Data → Information → Knowledge → Wisdom)",
          "Critères de qualité de l'information (fiabilité, pertinence, accessibilité)",
          "Gouvernance & sécurité des données",
          "Open Data",
          "Spécifications fonctionnelles (SFG)",
          "DSI (Direction des Systèmes d'Information)",
          "Diagrammes de cas d'utilisation",
          "Tests unitaires (JUnit)",
          "Design patterns",
          "Éthique des SI",
          "Menaces de sécurité (interne/externe, ransomware, ingénierie sociale)",
          "Architectures réseau (client-serveur, peer-to-peer)",
        ],
      },
      {
        label: "Programmation Mobile (Android)",
        upcoming: true,
        topics: [
          "Activity",
          "Fragment",
          "Cycle de vie",
          "Adapter & ListView",
          "notifyDataSetChanged",
          "Listeners",
          "RecyclerView",
          "AsyncTask",
          "Appels API REST / JSON",
          "Géolocalisation",
        ],
      },
      {
        label: "SAS (Statistical Analysis System)",
        upcoming: true,
        topics: [
          "DATA step",
          "Création de tableaux",
          "Boucles",
          "MERGE de tables",
          "PROC SORT",
          "PROC RANK",
          "PROC MEANS",
          "PROC TABULATE",
          "PROC SQL",
          "PROC IML",
          "Macros",
          "ODS",
          "Tests d'hypothèses",
        ],
      },
      {
        label: "PL/SQL",
        upcoming: true,
        topics: [
          "Curseurs paramétrés",
          "Jointures",
          "Boucles FOR",
          "Conditions IF",
          "Exceptions",
          "Triggers",
          "Procédures & fonctions stockées",
          "Packages",
          "Sécurité (GRANT / rôles)",
        ],
      },
      {
        label: "Recherche opérationnelle",
        upcoming: true,
        topics: [
          "Théorie des graphes (Dijkstra, Bellman-Ford)",
          "Programmation linéaire (simplexe)",
          "Problèmes de flot (Ford-Fulkerson)",
        ],
      },
      {
        label: "Droit informatique",
        upcoming: true,
        topics: [
          "Droit d'auteur & propriété intellectuelle",
          "Propriété industrielle",
          "Droit des contrats",
          "Contrats informatiques",
          "Organisation judiciaire",
          "Droit européen & international",
        ],
      },
    ],
    economyNote:
      "Théorie des organisations, Marketing, Comptabilité et analyse financière, Macroéconomie / Microéconomie, Comportement du consommateur",
  },
  bac: {
    degree: "Baccalauréat général (Mathématiques)",
    school: "Lycée Charles de Gaulle — Poissy",
    years: "2024",
    status: "Mention Assez Bien",
  },
}

// du plus récent au plus ancien
export const experiences = [
  {
    role: "Assistant administration des ventes",
    company: "RIF Carrelage",
    location: "Achères",
    dates: "Juillet 2025",
    bullets: [
      "Accueil, conseil, rédaction des devis et suivi des dossiers.",
      "Passation des commandes fournisseurs, gestion des stocks et inventaires.",
      "Mise à jour et optimisation des bases de données clients et produits.",
    ],
  },
  {
    role: "Auto-entrepreneur — Opérateur de livraison",
    company: "Uber Eats",
    location: "Île-de-France",
    dates: "Septembre 2024 — Présent (week-ends)",
    bullets: ["Livraison de commandes, respect des délais."],
    stats: [
      { value: "96%", label: "Note de satisfaction" },
      { value: "892", label: "Courses effectuées" },
    ],
    compliments: [
      { label: "Rapidité et efficacité", count: 56 },
      { label: "Souci du détail", count: 53 },
      { label: "Livraison parfaite", count: 52 },
      { label: "Service chaleureux", count: 48 },
      { label: "Excellente communication", count: 47 },
    ],
  },
  {
    role: "Employé polyvalent",
    company: "Resto Étoile",
    location: "Achères",
    dates: "Mai 2023 — Présent (20h/semaine)",
    bullets: ["Accueil des clients, prise de commandes, tenue de caisse et suivi des ventes quotidiennes."],
  },
]

// icon: identifiant react-icons (voir src/components/TechIcon.jsx)
export const projects = [
  {
    name: "RestoEtoile",
    description:
      "Site de réservation pour le restaurant dans lequel je travaille, en parallèle de mes études — un projet académique transformé en projet professionnel.",
    tech: ["html5", "css3", "javascript", "php", "mysql"],
    code: "https://github.com/Captain78lii/site_RESTO-ETOILE",
    demo: "https://restoetoile.infinityfreeapp.com",
    icon: "utensils",
  },
  {
    name: "Secret",
    description:
      "Jeu de société en ligne de déduction sociale, jouable directement dans le navigateur, avec narration dynamique générée via l'API Google Gemini (fonctionne aussi hors ligne, sans clé API).",
    tech: ["html5", "javascript"],
    code: "https://github.com/Captain78lii/Jeu_de_societe",
    demo: "https://captain78lii.github.io/Jeu_de_societe/",
    icon: "masks",
  },
  {
    name: "Jeu de dames",
    description:
      "Jeu de dames en Python avec interface graphique Tkinter — mode 1 contre 1 ou contre une IA, système d'indices et effets sonores.",
    tech: ["python"],
    code: "https://github.com/Captain78lii/jeu-de-dames",
    icon: "chessboard",
  },
]

// icon: identifiant TechIcon (optionnel — laissez vide pour un badge texte seul)
export const skills = {
  langages: [
    { label: "Python", icon: "python" },
    { label: "Java", icon: "java" },
    { label: "C", icon: "c" },
    { label: "SQL", icon: "sql" },
    { label: "PHP", icon: "php" },
    { label: "Bash", icon: "bash" },
  ],
  web: [
    { label: "HTML", icon: "html5" },
    { label: "CSS", icon: "css3" },
    { label: "JavaScript", icon: "javascript" },
  ],
  bureautique: [
    { label: "Excel", icon: "excel" },
    { label: "Word", icon: "word" },
    { label: "PowerPoint", icon: "powerpoint" },
    { label: "Shopify", icon: "shopify" },
    { label: "LaTeX", icon: "latex" },
    { label: "InFast", icon: "infast", hint: "Logiciel de devis et facturation" },
  ],
  outils: [
    { label: "VS Code", icon: "vscode" },
    { label: "Spyder", icon: "spyder" },
    { label: "MySQL Workbench", icon: "mysql" },
    { label: "Overleaf", icon: "overleaf" },
    { label: "CapCut Pro", icon: "capcut", hint: "Montage vidéo" },
  ],
  softskills: [
    { label: "Esprit d'équipe" },
    { label: "Autonomie" },
    { label: "Rigueur" },
    { label: "Capacité d'adaptation" },
    { label: "Honnête" },
    { label: "Sympa" },
  ],
}

// icon: video | dumbbell | chart | brain | camera | ski | travel | martial (voir src/components/Interests.jsx)
export const passions = [
  { label: "Montage vidéo", icon: "video", hint: "CapCut Pro" },
  { label: "Photographie", icon: "camera" },
  { label: "Musculation", icon: "dumbbell" },
  { label: "Analyse économique & financière", icon: "chart", hint: "Marchés financiers, cours de l'or..." },
  { label: "Intelligence artificielle", icon: "brain" },
  { label: "Ski", icon: "ski" },
  { label: "Voyage", icon: "travel" },
  { label: "Arts martiaux", icon: "martial" },
]

// Déposez chaque photo dans public/interests/ avec le nom de fichier indiqué.
export const highlights = [
  {
    title: "Championnat de pancrace",
    caption: "Participant au championnat de pancrace",
    image: "/interests/pancrace.jpg",
  },
  {
    title: "Ski",
    caption: "",
    image: "/interests/ski.jpg",
  },
]

// Déposez chaque photo dans public/travel/ avec le nom de fichier indiqué.
export const travels = [
  { country: "France", flag: "🇫🇷", image: "/travel/france.jpg" },
  { country: "Italie", flag: "🇮🇹", image: "/travel/italie.jpg" },
  { country: "Grèce", flag: "🇬🇷", image: "/travel/grece.jpg" },
  { country: "Macédoine", flag: "🇲🇰", image: "/travel/macedoine.jpg" },
  { country: "Bosnie-Herzégovine", flag: "🇧🇦", image: "/travel/bosnie.jpg" },
  { country: "Kosovo", flag: "🇽🇰", image: "/travel/kosovo.jpg" },
  { country: "Croatie", flag: "🇭🇷", image: "/travel/croatie.jpg" },
  { country: "Autriche", flag: "🇦🇹", image: "/travel/autriche.jpg" },
  { country: "Suisse", flag: "🇨🇭", image: "/travel/suisse.jpg" },
  { country: "Géorgie", flag: "🇬🇪", image: "/travel/georgie.jpg" },
  { country: "Pays-Bas", flag: "🇳🇱", image: "/travel/pays-bas.jpg" },
  { country: "Belgique", flag: "🇧🇪", image: "/travel/belgique.jpg" },
  { country: "Espagne", flag: "🇪🇸", image: "/travel/espagne.jpg" },
  { country: "Turquie", flag: "🇹🇷", image: "/travel/turquie.jpg" },
]

export const languages = [
  { code: "Fr", name: "Français", level: "Natif", dots: 5 },
  { code: "En", name: "Anglais", level: "B2 — Intermédiaire", dots: 3 },
  { code: "Tr", name: "Turc", level: "Natif", dots: 5 },
]
