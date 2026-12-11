// thoda zada ts ho gya idhar
// order = keycap layout, 6 per row
export enum SkillNames {
  JAVA = "java",
  PYTHON = "python",
  CSHARP = "csharp",
  JAVASCRIPT = "javascript",
  TYPESCRIPT = "typescript",
  REACT = "react",
  ANGULAR = "angular",
  NEXTJS = "nextjs",
  DJANGO = "django",
  SPRING = "spring",
  POSTGRES = "postgres",
  PYTORCH = "pytorch",
  TENSORFLOW = "tensorflow",
  DOCKER = "docker",
  AWS = "aws",
  LINUX = "linux",
  GIT = "git",
  REDIS = "redis",
  CELERY = "celery",
  PROMETHEUS = "prometheus",
  GRAFANA = "grafana",
  FASTAPI = "fastapi",
  KUBERNETES = "kubernetes",
  TAILWIND = "tailwind",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: { id: 1, name: "java", label: "Java", shortDescription: "Conception de moteurs et services backend.", color: "#e76f00", icon: "/assets/skills/java-original.svg", keyboardIcon: "/assets/keyboard/logos/java.svg", keyboardColor: "#e76f00" },
  [SkillNames.PYTHON]: { id: 2, name: "python", label: "Python", shortDescription: "IA, automatisation, APIs et data engineering.", color: "#3776ab", icon: "/assets/skills/python-original.svg", keyboardIcon: "/assets/keyboard/logos/python.svg", keyboardColor: "#3776ab" },
  [SkillNames.CSHARP]: { id: 3, name: "csharp", label: "C#", shortDescription: "Programmation orientée objet et écosystème .NET.", color: "#9b4f96", icon: "/assets/skills/csharp-original.svg", keyboardIcon: "/assets/keyboard/logos/csharp.svg", keyboardColor: "#7b3f99" },
  [SkillNames.JAVASCRIPT]: { id: 4, name: "javascript", label: "JavaScript", shortDescription: "Applications web interactives.", color: "#f0db4f", icon: "/assets/skills/javascript-original.svg", keyboardIcon: "/assets/keyboard/logos/js.svg", keyboardColor: "#ff9408" },
  [SkillNames.TYPESCRIPT]: { id: 5, name: "typescript", label: "TypeScript", shortDescription: "Applications robustes et typées.", color: "#3178c6", icon: "/assets/skills/typescript-original.svg", keyboardIcon: "/assets/keyboard/logos/ts.svg", keyboardColor: "#008fd5" },
  [SkillNames.REACT]: { id: 6, name: "react", label: "React", shortDescription: "Interfaces web modernes.", color: "#61dafb", icon: "/assets/skills/react-original.svg", keyboardIcon: "/assets/keyboard/logos/react.svg", keyboardColor: "#00cce8" },
  [SkillNames.ANGULAR]: { id: 7, name: "angular", label: "Angular", shortDescription: "Applications frontend structurées.", color: "#dd0031", icon: "/assets/skills/angularjs-original.svg", keyboardIcon: "/assets/keyboard/logos/angular.svg", keyboardColor: "#dd0031" },
  [SkillNames.NEXTJS]: { id: 8, name: "nextjs", label: "Next.js", shortDescription: "Applications React full-stack.", color: "#ffffff", icon: "/assets/skills/nextjs-original.svg", keyboardIcon: "/assets/keyboard/logos/nextjs.svg", keyboardColor: "#333537" },
  [SkillNames.DJANGO]: { id: 9, name: "django", label: "Django", shortDescription: "APIs et plateformes backend Python.", color: "#092e20", icon: "/assets/skills/django-plain.svg", keyboardIcon: "/assets/keyboard/logos/django.svg", keyboardColor: "#0c4b33" },
  [SkillNames.SPRING]: { id: 10, name: "spring", label: "Spring Boot", shortDescription: "Services backend Java.", color: "#6db33f", icon: "/assets/skills/spring-original.svg", keyboardIcon: "/assets/keyboard/logos/spring.svg", keyboardColor: "#5c9e33" },
  [SkillNames.POSTGRES]: { id: 11, name: "postgres", label: "PostgreSQL", shortDescription: "Modélisation et persistance relationnelle.", color: "#336791", icon: "/assets/skills/postgresql-original.svg", keyboardIcon: "/assets/keyboard/logos/postgres.svg", keyboardColor: "#146888" },
  [SkillNames.PYTORCH]: { id: 12, name: "pytorch", label: "PyTorch", shortDescription: "Entraînement et expérimentation de modèles ML.", color: "#ee4c2c", icon: "/assets/skills/pytorch-original.svg", keyboardIcon: "/assets/keyboard/logos/pytorch.svg", keyboardColor: "#ee4c2c" },
  [SkillNames.TENSORFLOW]: { id: 13, name: "tensorflow", label: "TensorFlow", shortDescription: "Deep learning et expérimentation.", color: "#ff6f00", icon: "/assets/skills/tensorflow-original.svg", keyboardIcon: "/assets/keyboard/logos/tensorflow.svg", keyboardColor: "#ff6f00" },
  [SkillNames.DOCKER]: { id: 14, name: "docker", label: "Docker", shortDescription: "Conteneurisation et environnements reproductibles.", color: "#2496ed", icon: "/assets/skills/docker-original.svg", keyboardIcon: "/assets/keyboard/logos/docker.svg", keyboardColor: "#009fe8" },
  [SkillNames.AWS]: { id: 15, name: "aws", label: "AWS", shortDescription: "Déploiement et services cloud.", color: "#ff9900", icon: "/assets/skills/amazonwebservices-original.svg", keyboardIcon: "/assets/keyboard/logos/aws.svg", keyboardColor: "#ff9208" },
  [SkillNames.LINUX]: { id: 16, name: "linux", label: "Linux", shortDescription: "Administration et environnements de développement.", color: "#ffffff", icon: "/assets/skills/linux-original.svg", keyboardIcon: "/assets/keyboard/logos/linux.svg", keyboardColor: "#333537" },
  [SkillNames.GIT]: { id: 17, name: "git", label: "Git", shortDescription: "Versioning et collaboration.", color: "#f1502f", icon: "/assets/skills/git-original.svg", keyboardIcon: "/assets/keyboard/logos/git.svg", keyboardColor: "#ff4622" },
  [SkillNames.REDIS]: { id: 18, name: "redis", label: "Redis", shortDescription: "Cache et traitement asynchrone.", color: "#dc382d", icon: "/assets/skills/redis-original.svg", keyboardIcon: "/assets/keyboard/logos/redis.svg", keyboardColor: "#dc382d" },
  [SkillNames.CELERY]: { id: 19, name: "celery", label: "Celery", shortDescription: "Tâches asynchrones et pipelines de traitement.", color: "#37814a", icon: "/assets/skills/celery-original.svg", keyboardIcon: "/assets/keyboard/logos/celery.svg", keyboardColor: "#37814a" },
  [SkillNames.PROMETHEUS]: { id: 20, name: "prometheus", label: "Prometheus", shortDescription: "Collecte et exposition de métriques.", color: "#e6522c", icon: "/assets/skills/prometheus-original.svg", keyboardIcon: "/assets/keyboard/logos/prometheus.svg", keyboardColor: "#e6522c" },
  [SkillNames.GRAFANA]: { id: 21, name: "grafana", label: "Grafana", shortDescription: "Dashboards, visualisation et alerting.", color: "#f46800", icon: "/assets/skills/grafana-original.svg", keyboardIcon: "/assets/keyboard/logos/grafana.svg", keyboardColor: "#f46800" },
  [SkillNames.FASTAPI]: { id: 22, name: "fastapi", label: "FastAPI", shortDescription: "APIs Python asynchrones et pipelines IA.", color: "#009688", icon: "/assets/skills/fastapi-original.svg", keyboardIcon: "/assets/keyboard/logos/fastapi.svg", keyboardColor: "#009485" },
  [SkillNames.KUBERNETES]: { id: 23, name: "kubernetes", label: "Kubernetes", shortDescription: "Orchestration de conteneurs (k3s, Helm).", color: "#326ce5", icon: "/assets/skills/kubernetes-original.svg", keyboardIcon: "/assets/keyboard/logos/kubernetes.svg", keyboardColor: "#326ce5" },
  [SkillNames.TAILWIND]: { id: 24, name: "tailwind", label: "Tailwind CSS", shortDescription: "Interfaces rapides et cohérentes.", color: "#38bdf8", icon: "/assets/skills/tailwindcss-original.svg", keyboardIcon: "/assets/keyboard/logos/tailwind.svg", keyboardColor: "#0ea5c6" },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2025", end: "2025" }],
    title: "Ingénieur Développement Web & IA (stage de fin d'études)",
    company: "SISCO — Trappes",
    description: [
      "Conception et développement de deux applications IA pour des clients métiers.",
      "Document AI : application d'extraction documentaire qui remplace la saisie manuelle de factures, bons de commande et contrats. OCR multi-formats (PDF natifs ou scannés, Office, images, pièces jointes e-mail), classification, puis extraction structurée par LLM selon des schémas configurables par entreprise.",
      "Lots multi-documents découpés automatiquement ; fiabilité assurée par des règles de validation métier, une revue humaine des champs incertains et un circuit breaker sur les appels LLM. FastAPI, workers Celery, PostgreSQL, Redis, Next.js, Docker Compose.",
      "Plateforme SaaS d'agents IA : application multi-tenant qui met des agents et workflows Dify à disposition de clients métiers, avec espaces isolés, accès à trois niveaux (SuperAdmin, Admin, Utilisateur), chat avec historique, images et voix. Django, Next.js, PostgreSQL, Docker, mise en production sur Elestio."
    ],
    skills: [SkillNames.PYTHON, SkillNames.FASTAPI, SkillNames.DJANGO, SkillNames.NEXTJS, SkillNames.TYPESCRIPT, SkillNames.CELERY, SkillNames.REDIS, SkillNames.POSTGRES, SkillNames.DOCKER]
  },
  {
    id: 2,
    periods: [{ start: "2022", end: "2025" }],
    title: "Diplôme d'ingénieur en informatique",
    company: "ISTY — Université Paris-Saclay",
    description: [
      "Formation d'ingénieur en informatique, diplômé en 2025.",
      "Projet de fin d'études réalisé à l'école : RecruitAI, plateforme de recrutement assistée par IA (matching CV / offre, questions d'entretien générées, entretien vidéo mené par un avatar IA, évaluation des réponses).",
      "Projet entièrement refait en 2026 : backend Django, pipelines Celery / Redis, frontend React, déploiement AWS avec images Docker construites dans GitHub Actions. En ligne sur recruitai.be avec une démo en un clic."
    ],
    skills: [SkillNames.PYTHON, SkillNames.DJANGO, SkillNames.REACT, SkillNames.CELERY, SkillNames.REDIS, SkillNames.AWS, SkillNames.DOCKER]
  },
  {
    id: 3,
    periods: [{ start: "2024", end: "2024" }],
    title: "Stagiaire Data / Machine Learning — système de recommandation",
    company: "Université Sidi Mohamed Ben Abdellah (USMBA) — Fès",
    description: [
      "Système de recommandation de cours pour une plateforme e-learning, selon les préférences et les interactions de chaque apprenant (juin – août 2024).",
      "Préparation et analyse des données utilisateurs, cours et évaluations.",
      "Implémentation et comparaison de cinq approches : filtrage collaboratif, basé sur le contenu, KNN, hybride et deep learning ; évaluation par précision@k et rappel@k pour choisir le modèle le plus pertinent."
    ],
    skills: [SkillNames.PYTHON, SkillNames.PYTORCH]
  }
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
