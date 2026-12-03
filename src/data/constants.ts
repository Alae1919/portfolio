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
  [SkillNames.JAVA]: { id: 1, name: "java", label: "Java", shortDescription: "Conception de moteurs et services backend.", color: "#e76f00", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  [SkillNames.PYTHON]: { id: 2, name: "python", label: "Python", shortDescription: "IA, automatisation, APIs et data engineering.", color: "#3776ab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  [SkillNames.CSHARP]: { id: 3, name: "csharp", label: "C#", shortDescription: "Programmation orientée objet et écosystème .NET.", color: "#9b4f96", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
  [SkillNames.JAVASCRIPT]: { id: 4, name: "javascript", label: "JavaScript", shortDescription: "Applications web interactives.", color: "#f0db4f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", keyboardIcon: "/assets/keyboard/logos/js.svg", keyboardColor: "#ff9408" },
  [SkillNames.TYPESCRIPT]: { id: 5, name: "typescript", label: "TypeScript", shortDescription: "Applications robustes et typées.", color: "#3178c6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", keyboardIcon: "/assets/keyboard/logos/ts.svg", keyboardColor: "#008fd5" },
  [SkillNames.REACT]: { id: 6, name: "react", label: "React", shortDescription: "Interfaces web modernes.", color: "#61dafb", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", keyboardIcon: "/assets/keyboard/logos/react.svg", keyboardColor: "#00cce8" },
  [SkillNames.ANGULAR]: { id: 7, name: "angular", label: "Angular", shortDescription: "Applications frontend structurées.", color: "#dd0031", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
  [SkillNames.NEXTJS]: { id: 8, name: "nextjs", label: "Next.js", shortDescription: "Applications React full-stack.", color: "#ffffff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", keyboardIcon: "/assets/keyboard/logos/nextjs.svg", keyboardColor: "#333537" },
  [SkillNames.DJANGO]: { id: 9, name: "django", label: "Django", shortDescription: "APIs et plateformes backend Python.", color: "#092e20", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
  [SkillNames.SPRING]: { id: 10, name: "spring", label: "Spring Boot", shortDescription: "Services backend Java.", color: "#6db33f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  [SkillNames.POSTGRES]: { id: 11, name: "postgres", label: "PostgreSQL", shortDescription: "Modélisation et persistance relationnelle.", color: "#336791", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", keyboardIcon: "/assets/keyboard/logos/postgres.svg", keyboardColor: "#146888" },
  [SkillNames.PYTORCH]: { id: 12, name: "pytorch", label: "PyTorch", shortDescription: "Entraînement et expérimentation de modèles ML.", color: "#ee4c2c", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  [SkillNames.TENSORFLOW]: { id: 13, name: "tensorflow", label: "TensorFlow", shortDescription: "Deep learning et expérimentation.", color: "#ff6f00", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  [SkillNames.DOCKER]: { id: 14, name: "docker", label: "Docker", shortDescription: "Conteneurisation et environnements reproductibles.", color: "#2496ed", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", keyboardIcon: "/assets/keyboard/logos/docker.svg", keyboardColor: "#009fe8" },
  [SkillNames.AWS]: { id: 15, name: "aws", label: "AWS", shortDescription: "Déploiement et services cloud.", color: "#ff9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", keyboardIcon: "/assets/keyboard/logos/aws.svg", keyboardColor: "#ff9208" },
  [SkillNames.LINUX]: { id: 16, name: "linux", label: "Linux", shortDescription: "Administration et environnements de développement.", color: "#ffffff", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg", keyboardIcon: "/assets/keyboard/logos/linux.svg", keyboardColor: "#333537" },
  [SkillNames.GIT]: { id: 17, name: "git", label: "Git", shortDescription: "Versioning et collaboration.", color: "#f1502f", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", keyboardIcon: "/assets/keyboard/logos/git.svg", keyboardColor: "#ff4622" },
  [SkillNames.REDIS]: { id: 18, name: "redis", label: "Redis", shortDescription: "Cache et traitement asynchrone.", color: "#dc382d", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
  [SkillNames.CELERY]: { id: 19, name: "celery", label: "Celery", shortDescription: "Tâches asynchrones et pipelines de traitement.", color: "#37814a", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/celery/celery-original.svg" },
  [SkillNames.PROMETHEUS]: { id: 20, name: "prometheus", label: "Prometheus", shortDescription: "Collecte et exposition de métriques.", color: "#e6522c", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg" },
  [SkillNames.GRAFANA]: { id: 21, name: "grafana", label: "Grafana", shortDescription: "Dashboards, visualisation et alerting.", color: "#f46800", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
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
    title: "Stagiaire ingénieur — Développement logiciel & IA",
    company: "SISCO",
    description: [
      "Développement d'une plateforme SaaS permettant d'exposer des agents IA et des workflows aux entreprises.",
      "Contribution au développement full-stack avec Django, Next.js, PostgreSQL et Docker.",
      "Développement d'une application de traitement documentaire combinant OCR, extraction structurée et tâches asynchrones avec Celery."
    ],
    skills: [SkillNames.PYTHON, SkillNames.JAVASCRIPT, SkillNames.TYPESCRIPT, SkillNames.NEXTJS, SkillNames.DJANGO, SkillNames.POSTGRES, SkillNames.DOCKER, SkillNames.CELERY]
  },
  {
    id: 2,
    periods: [{ start: "2025", end: "2025" }],
    title: "Diplôme d'ingénieur en informatique",
    company: "ISTY — Université Paris-Saclay",
    description: [
      "Formation d'ingénieur en informatique, diplômé en 2025.",
      "Projet de fin d'études : analyse comparative de systèmes de recommandation traditionnels et deep learning pour les plateformes e-learning, à partir de données d'interactions et de notes utilisateurs."
    ],
    skills: [SkillNames.JAVA, SkillNames.PYTHON, SkillNames.PYTORCH, SkillNames.TENSORFLOW, SkillNames.POSTGRES]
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
