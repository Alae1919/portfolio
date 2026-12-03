const config = {
  title: "Alae El Haouat | Ingénieur logiciel",
  description: {
    long: "Portfolio d'Alae El Haouat, ingénieur logiciel orienté développement full-stack, intelligence artificielle et cloud/DevOps. Découvrez ses projets en ingénierie logicielle, IA et systèmes.",
    short:
      "Ingénieur logiciel — développement full-stack, IA appliquée et infrastructure cloud.",
  },
  keywords: [
    "Alae El Haouat", "ingénieur logiciel", "software engineer",
    "full-stack", "artificial intelligence", "machine learning",
    "LLM", "multi-agent systems", "DevOps", "cloud", "Java", "Python",
    "React", "Django", "Docker", "AWS"
  ],
  author: "Alae El Haouat",
  tagline: "Ingénieur logiciel · Full-Stack, IA & Cloud",
  // À confirmer avant publication.
  email: "alaeelhaouat5@gmail.com",
  // Remplacer par le domaine définitif au déploiement.
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  githubUsername: "Alae1919",
  githubRepo: "",
  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/alae-el-haouat/",
    instagram: "",
    facebook: "",
    github: "https://github.com/Alae1919",
  },
};
export { config };
