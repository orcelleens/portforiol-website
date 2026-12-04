export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  role: string;
  status: string;
  statusTone: 'live' | 'demo' | 'proto' | 'dev';
  description: string;
  outcome: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  previewType: 'trendbites' | 'browser' | 'hydra';
  frameTitle: string;
  image?: string;
  imageAlt?: string;
}

export interface BusinessOutcomeTab {
  id: string;
  pill: string;
  headline: string;
  summary: string;
  deliverables: string[];
  tools: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  tag: string;
  items: string[];
  note?: string;
}

export const BUSINESS_OUTCOMES: BusinessOutcomeTab[] = [
  {
    id: 'product',
    pill: 'Produit & Lancement',
    headline: 'Passer d’une idée à une V1 utilisable et claire pour tes utilisateurs',
    summary:
      'Je structure l’interface, les comptes utilisateurs et la base de données pour livrer un produit web cohérent, rapide et prêt à être testé sur le marché.',
    deliverables: [
      'Pages rapides et adaptées mobile dès le départ',
      'Authentification, paiements et données sécurisées',
      'Parcours simples qui réduisent la friction à l’inscription',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Clerk', 'Vercel'],
  },
  {
    id: 'growth',
    pill: 'SEO & Analytics',
    headline: 'Mesurer l’usage réel et rendre le produit trouvable naturellement',
    summary:
      'Un produit utile doit aussi être mesurable et indexable. J’intègre les bases SEO techniques et la télémétrie d’événements pour prendre des décisions sur de vraies données.',
    deliverables: [
      'SEO technique : structure sémantique, balises Open Graph et performances web',
      'Suivi analytique produit et entonnoirs avec PostHog',
      'Lecture claire des actions clés plutôt que des suppositions',
    ],
    tools: ['SEO technique', 'Core Web Vitals', 'Open Graph', 'PostHog', 'Search Console'],
  },
  {
    id: 'automation',
    pill: 'Automatisation & API',
    headline: 'Connecter tes outils et automatiser les tâches manuelles répétitives',
    summary:
      'Je relie des services tiers, des APIs de données et des alertes automatisées pour faire circuler l’information fiable sans intervention humaine constante.',
    deliverables: [
      'Workflows n8n entre formulaires, bases de données et notifications',
      'Intégration d’APIs tierces (extraction, recherche, courriel, Slack)',
      'Traitements assistés par IA encadrés et reproductibles',
    ],
    tools: ['n8n', 'APIs REST', 'Apify', 'YouTube Data API', 'Resend', 'Groq / LLM'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trendbites',
    slug: 'trendbites',
    name: 'TrendBites',
    category: 'SaaS · FoodTech & Acquisition',
    role: 'Conception, produit, SEO et développement',
    status: 'En ligne',
    statusTone: 'live',
    description:
      "Relie des recettes populaires sur TikTok et YouTube aux rabais des circulaires d'épicerie canadiennes selon le code postal, avec suivi analytique PostHog et monétisation Polar.",
    outcome: 'Aide les ménages à décider quoi cuisiner selon les rabais locaux près de chez eux.',
    stack: [
      'React',
      'Vite',
      'TypeScript',
      'Supabase',
      'Clerk',
      'PostHog',
      'Flipp',
      'Polar',
      'Vercel',
    ],
    url: 'https://trendbites.org',
    urlLabel: 'Visiter trendbites.org',
    previewType: 'trendbites',
    frameTitle: 'trendbites.org',
  },
  {
    id: 'specwatch',
    slug: 'specwatch',
    name: 'SpecWatch',
    category: 'SaaS · Outils développeurs',
    role: 'Architecture produit et développement',
    status: 'Démo et dépôt public',
    statusTone: 'demo',
    description:
      "Surveille les évolutions de spécifications et documentations d'API (OpenAPI, GraphQL, AsyncAPI, Postman), classe les changements par sévérité et facilite le suivi avant qu'une intégration ne casse.",
    outcome: 'Réduit le risque de régression silencieuse liée aux changements d’API tierces.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'Groq', 'Resend', 'Vercel'],
    url: 'https://specwatch-taupe.vercel.app',
    urlLabel: 'Voir la démo',
    repoUrl: 'https://github.com/orcelleens/specwatch',
    repoLabel: 'Code sur GitHub',
    previewType: 'browser',
    frameTitle: 'specwatch-taupe.vercel.app',
    image: 'assets/specwatch-preview.png',
    imageAlt: "Interface publique de SpecWatch affichant un diff OpenAPI et l'alerte de changement critique",
  },
  {
    id: 'flowcase',
    slug: 'flowcase',
    name: 'Flowcase',
    category: 'SaaS · Démonstration produit',
    role: 'Prototypage produit et interface',
    status: 'Prototype en développement',
    statusTone: 'proto',
    description:
      'Explore la transformation de démonstrations produit en parcours cliquables guidés par étapes et points interactifs, sans montage vidéo lourd.',
    outcome: 'Permet à un visiteur de tester un produit directement dans un lien partageable.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM'],
    previewType: 'browser',
    frameTitle: 'flowcase · prototype',
    image: 'assets/flowcase-preview.png',
    imageAlt: "Aperçu de Flowcase présentant la création de démonstrations interactives étape par étape",
  },
  {
    id: 'hydra',
    slug: 'hydra',
    name: 'Hydra',
    category: 'Exploration Shopify · Dev',
    role: 'Intégration Liquid en boutique de test',
    status: 'Dev local (hors production)',
    statusTone: 'dev',
    description:
      'Travaux d’exploration en boutique de développement Shopify sur la structure de sections Liquid et les métachamps produit, sans mise en production client.',
    outcome: 'Base technique pour comprendre la personnalisation de thèmes e-commerce.',
    stack: ['Shopify (dev)', 'Liquid', 'HTML', 'CSS', 'JavaScript'],
    previewType: 'hydra',
    frameTitle: 'sandbox-dev · sections/product-card.liquid',
  },
];

export const APPROACH_STEPS = [
  'Cerner l’objectif business ou produit avant de choisir la pile technique.',
  'Concevoir une architecture simple, rapide et optimisée pour le SEO.',
  'Livrer une première version testable et mesurer l’usage réel (analytics).',
  'Automatiser les flux répétitifs et relier les APIs fiablement.',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    tag: 'tech',
    items: ['React', 'Next.js', 'Vite', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'growth',
    title: 'SEO, Analytics & Produit',
    tag: 'business',
    items: [
      'SEO technique',
      'Balises Open Graph',
      'Performance web',
      'PostHog (Analytics)',
      'Suivi de conversion',
      'Polar',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Données',
    tag: 'tech',
    items: ['Supabase', 'PostgreSQL', 'Drizzle ORM', 'Clerk', "Politiques d'accès (RLS)"],
  },
  {
    id: 'automation',
    title: 'Automatisation & APIs',
    tag: 'business',
    items: ['Workflows n8n', 'Intégration API', 'Apify', 'YouTube Data API', 'Flipp', 'Resend'],
  },
  {
    id: 'ai-dev',
    title: 'IA & Livraison',
    tag: 'tech',
    items: ['Intégration LLM (Groq, Claude)', 'Conception de prompts', 'Git et GitHub', 'Vercel', 'Tests et lint'],
  },
  {
    id: 'ecommerce',
    title: 'Exploration E-commerce',
    tag: 'exploration',
    items: ['Shopify (dev)', 'Liquid', 'Métachamps produit'],
    note: 'Pratiqué en boutique de développement uniquement (hors production).',
  },
];

export const TOOLS = [
  'GitHub',
  'VS Code',
  'Vercel',
  'Supabase',
  'PostHog',
  'n8n',
  'Claude',
  'Gemini',
];

export const CERTIFICATIONS = [
  {
    id: 'vercel-react-foundations',
    title: 'React Foundations for Next.js',
    issuer: 'Vercel',
    issuedDate: '10 juillet 2026',
    credentialId: 'react-foundations',
    verifyUrl:
      'https://nextjs.org/learn/certificate?course=react-foundations&user=166823&certId=react-foundations-166823-1783715836011',
    previewImage: 'assets/react-foundations-cert.png',
    summary:
      'Architecture React moderne, composants serveur/client, passage de React vers Next.js et fondamentaux de rendu.',
  },
  {
    id: 'scrimba-react',
    title: 'Certification React',
    issuer: 'Scrimba',
    issuedDate: null,
    credentialId: 'Parcours React interactif',
    repoUrl: 'https://github.com/orcelleens/Scrimba-project-Tanzie',
    repoLabel: 'Voir le projet React Tenzies sur GitHub',
    summary:
      'Maîtrise pratique des composants, gestion d’état, hooks React, effets secondaires et interfaces dynamiques.',
  },
];

export const CONTACT_CHANNELS = {
  email: 'orcelleens@gmail.com',
  discord: 'orcel0106',
  linkedin: 'https://www.linkedin.com/in/orcel-tambo-ngouffo-4a7b88354/',
  instagram: 'https://www.instagram.com/orcelleens/',
  github: 'https://github.com/orcelleens',
  location: 'Québec, Canada',
};
