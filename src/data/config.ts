const config = {
  title: "Alae El Haouat | Ingénieur logiciel Full-Stack & IA",
  description: {
    long: "Portfolio d'Alae El Haouat, ingénieur logiciel orienté développement full-stack, intelligence artificielle et cloud/DevOps. Découvrez ses projets en ingénierie logicielle, IA et systèmes.",
    short:
      "Ingénieur logiciel Full-Stack & IA. Extraction de documents par IA, recrutement assisté par IA, échecs 3D en ligne : découvrez mes projets.",
  },
  keywords: [
    "Alae El Haouat", "ingénieur logiciel", "software engineer",
    "full-stack", "artificial intelligence", "machine learning",
    "LLM", "multi-agent systems", "DevOps", "cloud", "Java", "Python",
    "React", "Django", "Docker", "AWS"
  ],
  author: "Alae El Haouat",
  tagline: "Ingénieur logiciel · Full-Stack, IA & Cloud",
  email: "alaeelhaouat5@gmail.com",
  // Remplacer par le domaine définitif au déploiement.
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  githubUsername: "Alae1919",
  githubRepo: "",
  get ogImg() {
    // ?v= : à changer quand l'image change, LinkedIn garde l'ancienne en cache.
    return this.site + "/assets/seo/og-image.png?v=2";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/alae-el-haouat-9247551a1/",
    instagram: "",
    facebook: "",
    github: "https://github.com/Alae1919",
  },
};
export { config };
