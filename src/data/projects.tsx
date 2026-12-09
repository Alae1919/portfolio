import SlideShow from "@/components/slide-show";
import ProjectVideo from "@/components/project-video";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots/alae";
const CHESS = `${BASE_PATH}/rexchess`;
const RAI = `${BASE_PATH}/recruitai`;
const AD = `${BASE_PATH}/autodoc`;

// Real captures. REXCHESS: the app screens come from chessmind.eu (tools/demo-video/portfolio.mjs
// in the chess repo), the landing acts from a build of its main branch. RecruitAI: the demo
// recording in its repo (frontend/recrutai/public/assets).
const CHESS_APP = [
  "08-prod-partie-3d.webp",
  "09-prod-partie-2d-analyse.webp",
  "10-prod-indice.webp",
  "11-prod-en-ligne-chat.webp",
  "12-prod-victoire.webp",
  "13-prod-profil.webp",
  "07-prod-accueil.webp",
];
const CHESS_LANDING = [
  "02-landing-64-cases.webp",
  "03-landing-un-coup.webp",
  "04-landing-recherche.webp",
  "05-landing-consequence.webp",
  "06-landing-finale.webp",
];
const CHESS_SHOTS = [...CHESS_APP, ...CHESS_LANDING];
// AUTO-DOC: the Next.js frontend (design « Papier & encre »), run locally with fictitious
// documents only: no real client data. Next.js dev badge painted out.
const AD_SHOTS = [
  "01-documents-clair.webp",
  "02-documents-sombre.webp",
  "01-tableau-de-bord-clair.webp",
  "03-revue-champ-encadre.webp",
  "04-decoupage-manuel.webp",
  "05-pdf-decoupe-sombre.webp",
];
const RAI_SHOTS = [
  "01-offres.webp",
  "02-questions.webp",
  "03-profil-ia.webp",
  "04-entretien-ia.webp",
  "05-entretiens-notes.webp",
  "06-evaluation.webp",
];


// What each screenshot shows (alt text for screen readers and for search engines).
const ALT: Record<string, string> = {
  "02-landing-64-cases.webp": "Page d’accueil REXCHESS, acte I : un roi sous un projecteur, « 64 squares. Infinite possibilities. »",
  "03-landing-un-coup.webp": "Acte II : une main joue un cavalier, « You see a move. »",
  "04-landing-recherche.webp": "Acte III : les branches de la recherche du moteur dessinées sur l’échiquier",
  "05-landing-consequence.webp": "Acte IV : l’échiquier en perspective, « Every move has a consequence. »",
  "06-landing-finale.webp": "Acte V : deux rois face à face et le bouton « Play now »",
  "07-prod-accueil.webp": "Choix de l’adversaire : IA à six niveaux, partie locale ou en ligne, options de jeu",
  "08-prod-partie-3d.webp": "Partie contre l’IA en 3D sur chessmind.eu : échiquier sur un bureau, barre d’évaluation à gauche",
  "09-prod-partie-2d-analyse.webp": "Partie contre l’IA sur l’échiquier 2D avec l’évaluation en temps réel et la notation des coups",
  "10-prod-indice.webp": "Le bouton Indice : le moteur suggère un coup, case de départ et cases possibles en surbrillance",
  "11-prod-en-ligne-chat.webp": "Partie en ligne entre deux joueurs, avec le chat ouvert",
  "12-prod-victoire.webp": "Fin de partie en ligne : « Victoire, échec et mat, +16 Elo »",
  "13-prod-profil.webp": "Profil joueur : parties jouées, taux de victoire, Elo actuel et historique récent",
  "01-documents-clair.webp": "AUTO-DOC, liste des documents en mode clair : vue « À traiter », PDF découpés avec leurs parties repliées sous l’original, lignes à valider ou à corriger",
  "02-documents-sombre.webp": "La même liste des documents en mode sombre",
  "01-tableau-de-bord-clair.webp": "Tableau de bord : le pipeline de l’OCR à l’export, avec l’étape de validation en goulot",
  "03-revue-champ-encadre.webp": "Revue plein écran : le champ sélectionné (nom de voie) est encadré sur le PDF, file « À valider : 6 sur 10 » et raccourcis clavier",
  "04-decoupage-manuel.webp": "Découpage manuel d’un PDF de 5 pages : un clic entre deux pages ajoute une coupure, 3 documents seront créés",
  "05-pdf-decoupe-sombre.webp": "Un PDF découpé en 3 documents, en mode sombre : chaque partie avec son modèle d’extraction et ses lignes extraites",
  "supply-agent-ebay-fr.webp": "Supply Agent dans le terminal : requête structurée, une offre retenue et quatre annonces écartées avec leur raison",
  "01-offres.webp": "RecruitAI, espace recruteur : tableau des offres avec candidatures, présélectionnés et score moyen de correspondance",
  "02-questions.webp": "Questions d’entretien générées par l’IA pour une offre, versionnées et verrouillables",
  "03-profil-ia.webp": "Liste des candidats d’une offre et fiche candidat : score de correspondance et évaluation de l’IA",
  "04-entretien-ia.webp": "Entretien vidéo mené par Nora, l’avatar IA photoréaliste, avec la transcription en direct",
  "05-entretiens-notes.webp": "Liste des entretiens côté recruteur, notés par l’IA",
  "06-evaluation.webp": "Évaluation d’un entretien : note globale, note par réponse et décision modifiable",
};
const alts = (files: string[]) => files.map((f) => ALT[f] ?? "Capture d’écran du projet");

// Internship work: the app isn’t public, so the cover stays an illustration.
const IllustrationNote = () => (
  <p className="mt-6 text-center font-mono text-sm text-muted-foreground">
    Projet réalisé en stage : le visuel de couverture est une illustration, pas une capture de l’application.
  </p>
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => (
  <div className="my-4 mb-8 flex flex-wrap items-center gap-3">
    {live && (
      <Link className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" rel="noopener noreferrer" target="_blank" href={live}>
        Voir le projet <ArrowUpRight className="h-4 w-4" />
      </Link>
    )}
    {repo && (
      <Link className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm" rel="noopener noreferrer" target="_blank" href={repo}>
        Code source <ArrowUpRight className="h-4 w-4" />
      </Link>
    )}
  </div>
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const tech = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-semibold tracking-tight">{mark}</span>,
});

const T = {
  java: tech("Java", "JAVA"),
  python: tech("Python", "PY"),
  angular: tech("Angular", "NG"),
  three: tech("Three.js", "3D"),
  spring: tech("Spring Boot", "SB"),
  postgres: tech("PostgreSQL", "PG"),
  docker: tech("Docker", "DK"),
  aws: tech("AWS", "AWS"),
  github: tech("GitHub Actions", "CI"),
  grafana: tech("Grafana", "GF"),
  prometheus: tech("Prometheus", "PR"),
  loki: tech("Loki", "LO"),
  pytorch: tech("PyTorch", "PT"),
  llama: tech("llama.cpp", "LL"),
  gguf: tech("GGUF", "Q"),
  django: tech("Django", "DJ"),
  next: tech("Next.js", "N"),
  react: tech("React", "R"),
  celery: tech("Celery", "CY"),
  redis: tech("Redis", "RD"),
  ocr: tech("OCR", "OCR"),
  embeddings: tech("Embeddings / NLP", "NLP"),
  llm: tech("LLM", "AI"),
  pythoncli: tech("Python CLI", "CLI"),
  fastapi: tech("FastAPI", "FA"),
  ollama: tech("Ollama", "OL"),
  ebay: tech("API eBay", "API"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

// Order: the projects with a live demo first.
const projects: Project[] = [
  {
    id: "chessmind",
    category: "Software engineering · IA",
    title: "REXCHESS — moteur d’échecs & plateforme 3D",
    src: `${CHESS}/08-prod-partie-3d.webp`,
    screenshots: CHESS_SHOTS,
    skills: {
      frontend: [T.angular, T.three],
      backend: [T.java, T.spring, T.postgres, T.docker, T.aws, T.github, T.grafana, T.prometheus, T.loki],
    },
    github: "https://github.com/Alae1919/chess-project",
    live: "https://chessmind.eu/",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Un moteur d’échecs Java enrichi par un évaluateur NNUE, intégré à une plateforme web 3D déployée en production.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <ProjectVideo
            src={`${CHESS}/demo.mp4`}
            poster={`${CHESS}/demo-poster.jpg`}
            caption="Démo (1 min 46) : inscription, partie contre l’IA sur l’échiquier 3D avec analyse en temps réel et indices, partie en ligne entre deux navigateurs, profil."
          />
          <SlideShow images={CHESS_APP.map((f) => `${CHESS}/${f}`)} alts={alts(CHESS_APP)} />
          <TypographyH3 className="my-4 mt-8">Moteur de jeu & recherche</TypographyH3>
          <p className="mb-3 font-mono">
            Développement d’un moteur Java basé sur les bitboards et une recherche alpha-bêta. Optimisations intégrées : Principal Variation Search, Iterative Deepening, Zobrist Hashing, Late Move Reductions, Null-Move Pruning et Quiescence Search.
          </p>
          <p className="mb-3 font-mono">
            Six niveaux de jeu, calibrés en faisant jouer chaque niveau contre Stockfish bridé : d’environ 1100 à environ 2900 Elo, sur l’échelle de Stockfish.
          </p>
          <p className="mb-3 font-mono">
            Entraînement d’un évaluateur NNUE avec PyTorch sur environ 19 millions de positions Lichess annotées par Stockfish, puis intégration au moteur Java. Les tests comparatifs internes ont mesuré un gain de +145 Elo par rapport à l’évaluation classique du moteur ; ce résultat n’est pas une cote Elo absolue ni une comparaison externe.
          </p>
          <SlideShow images={CHESS_LANDING.map((f) => `${CHESS}/${f}`)} alts={alts(CHESS_LANDING)} />
          <p className="mb-3 text-center font-mono text-sm text-muted-foreground">
            La page d’accueil raconte la recherche du moteur en cinq actes ; les coups et les branches affichés proviennent d’une trace réelle du moteur.
          </p>
          <TypographyH3 className="my-4 mt-8">Plateforme full-stack & déploiement</TypographyH3>
          <p className="mb-3 font-mono">
            Interface Angular / Three.js avec échiquier 3D, API Spring Boot, authentification JWT, communication WebSocket, matchmaking et classement Elo. Persistance PostgreSQL et déploiement Docker sur AWS avec automatisation GitHub Actions, OIDC et SSM.
          </p>
          <p className="mb-3 font-mono">
            Mise en place de l’observabilité avec Prometheus, Grafana Cloud et Loki : métriques, logs, tableaux de bord, alerting et tests de résilience.
          </p>
          <p className="mt-6 text-center font-mono text-sm text-muted-foreground">
            REXCHESS est en ligne sur chessmind.eu.
          </p>
        </div>
      );
    },
  },
  {
    id: "recruitai",
    category: "AI application · SaaS",
    title: "RecruitAI — plateforme de recrutement augmentée",
    src: `${RAI}/04-entretien-ia.webp`,
    screenshots: RAI_SHOTS,
    skills: {
      frontend: [T.react],
      backend: [T.python, T.django, T.postgres, T.celery, T.redis, T.aws, T.llm],
    },
    live: "https://recruitai.be/",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Plateforme de recrutement intégrant matching de CV, génération de questions et analyse d’entretiens.
          </TypographyP>
          <ProjectVideo
            src={`${RAI}/demo.mp4`}
            poster={`${RAI}/demo-poster.jpg`}
            caption="Démo complète (2 min 46) : offre rédigée par l’IA, génération des questions, candidats et matching de CV, entretien mené par Nora, l’avatar IA photoréaliste (Simli), puis réponses et évaluation."
          />
          <TypographyH3 className="my-4 mt-8">Matching & analyse</TypographyH3>
          <p className="mb-3 font-mono">
            Développement d’une application full-stack avec backend Django / Python, frontend React, base PostgreSQL et traitements asynchrones. Le produit rapproche les profils des offres et facilite l’analyse des candidatures.
          </p>
          <SlideShow images={RAI_SHOTS.slice(0, 3).map((f) => `${RAI}/${f}`)} alts={alts(RAI_SHOTS.slice(0, 3))} />
          <TypographyH3 className="my-4 mt-8">Fonctionnalités IA</TypographyH3>
          <p className="mb-3 font-mono">
            Génération de questions d’entretien, traitement de vidéos, transcription audio et évaluation des réponses. Intégration de Whisper avec une possibilité d’exécution locale en solution de repli.
          </p>
          <SlideShow images={RAI_SHOTS.slice(3).map((f) => `${RAI}/${f}`)} alts={alts(RAI_SHOTS.slice(3))} />
          <p className="mb-3 font-mono">
            Déploiement sur AWS (EC2, base PostgreSQL sur RDS) avec Docker et automatisation CI/CD.
          </p>
        </div>
      );
    },
  },
  {
    id: "autodoc",
    category: "Document AI · SISCO",
    title: "AUTO-DOC — extraction de documents par IA, en local",
    src: `${AD}/01-documents-clair.webp`,
    screenshots: AD_SHOTS,
    skills: {
      frontend: [T.next, T.react],
      backend: [T.python, T.fastapi, T.celery, T.postgres, T.redis, T.docker, T.ocr, T.ollama, T.llm],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Remplacer la saisie manuelle des factures, bons de commande et contrats : OCR, classification, extraction structurée puis validation humaine.
          </TypographyP>
          <SlideShow images={AD_SHOTS.slice(0, 3).map((f) => `${AD}/${f}`)} alts={alts(AD_SHOTS.slice(0, 3))} />
          <TypographyH3 className="my-4 mt-8">Pipeline documentaire</TypographyH3>
          <p className="mb-3 font-mono">
            Réalisé chez SISCO : OCR et extraction pour PDF, documents Office, images et pièces jointes reçues par email, avec des schémas d’extraction configurables, des règles de validation métier et une revue humaine des résultats, puis recherche, filtrage et export.
          </p>
          <TypographyH3 className="my-4 mt-8">Revue humaine rapide</TypographyH3>
          <p className="mb-3 font-mono">
            La validation se fait en plein écran, document à gauche et champs à droite : sélectionner un champ encadre sa valeur sur le PDF, ce qui rend la vérification immédiate. Une file « À traiter » enchaîne les documents en attente, au clavier (Tab, Ctrl+Entrée pour valider, J / K pour passer au suivant).
          </p>
          <TypographyH3 className="my-4 mt-8">IA cloud ou 100 % locale</TypographyH3>
          <p className="mb-3 font-mono">
            Couche IA interchangeable choisie par configuration : Mistral dans le cloud, ou un serveur local compatible OpenAI (Ollama, LM Studio, vLLM). En local, un seul modèle de vision, Qwen3-VL 8B, fait l’OCR et l’extraction : les documents ne quittent jamais la machine. Sur une machine modeste, Tesseract et un petit modèle texte prennent le relais.
          </p>
          <TypographyH3 className="my-4 mt-8">Lots multi-documents</TypographyH3>
          <p className="mb-3 font-mono">
            Un PDF scanné peut contenir plusieurs documents de fournisseurs différents. L’IA propose des plages de pages, le code les répare (bornes, chevauchements, pages oubliées) et refuse de découper si elles sont incohérentes. Chaque partie repasse ensuite par tout le pipeline : elle est reclassée et associée à son propre modèle d’extraction. Si l’IA se trompe, on corrige le découpage à la main en cliquant entre deux pages ; dans la liste, les parties restent repliées sous leur original.
          </p>
          <SlideShow images={AD_SHOTS.slice(3).map((f) => `${AD}/${f}`)} alts={alts(AD_SHOTS.slice(3))} />
          <TypographyH3 className="my-4 mt-8">Architecture</TypographyH3>
          <p className="mb-3 font-mono">
            Backend FastAPI avec traitements asynchrones Celery, PostgreSQL et Redis ; frontend Next.js 15 au design « papier et encre », clair ou sombre ; le tout sous Docker Compose. PDF, documents Office et images sont acceptés, et les données validées s’exportent vers Excel, CSV, JSON ou XML.
          </p>
          <p className="mt-6 text-center font-mono text-sm text-muted-foreground">
            Captures réalisées avec des documents fictifs.
          </p>
        </div>
      );
    },
  },
  {
    id: "supply-agent",
    category: "AI engineering · Projet en cours",
    title: "Supply Agent — recherche et intelligence des prix",
    src: `${BASE_PATH}/supply-agent-ebay-fr.webp`,
    screenshots: ["supply-agent-ebay-fr.webp"],
    skills: {
      frontend: [T.pythoncli],
      backend: [T.python, T.ebay, T.llm],
    },
    // Repo is private for now: add github: "https://github.com/Alae1919/supply-agent" once it is public.
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Un agent qui comprend une demande d’achat, cherche les annonces, écarte celles qui ne correspondent pas et classe les autres en expliquant pourquoi.
          </TypographyP>
          <SlideShow images={[`${BASE_PATH}/supply-agent-ebay-fr.webp`]} alts={alts(["supply-agent-ebay-fr.webp"])} />
          <p className="mb-3 text-center font-mono text-sm text-muted-foreground">
            Une vraie réponse de l’API eBay France (4 décembre 2026), passée dans tout le pipeline.
          </p>
          <TypographyH3 className="my-4 mt-8">Comprendre, puis rapprocher</TypographyH3>
          <p className="mb-3 font-mono">
            « RTX 4070 Super d’occasion à moins de 700 € » devient un produit précis, un budget et un état, avec les modèles à ne pas confondre (4070, 4070 Ti, 4070 Ti Super). Chaque annonce reçoit un verdict justifié : exacte, possible ou écartée. Sur les vraies annonces eBay, l’agent écarte les autres variantes et les PC complets, y compris quand seul le classement eBay le dit.
          </p>
          <TypographyH3 className="my-4 mt-8">Prix, risques et classement</TypographyH3>
          <p className="mb-3 font-mono">
            Prix de référence à partir des annonces comparables (aucun sous trois comparables), signaux de risque à vérifier plutôt qu’accusations de fraude, et classement aux poids réglables. eBay passe par son API officielle ; Leboncoin, seulement par des pages enregistrées par l’utilisateur.
          </p>
          <TypographyH3 className="my-4 mt-8">Ce que les vraies données ont appris</TypographyH3>
          <p className="mb-3 font-mono">
            Les premiers appels réels ont révélé trois écarts avec la documentation : des filtres de prix eBay qui renvoyaient zéro résultat sans avertissement, des vendeurs « 0 % d’avis positifs » qui n’avaient en fait aucun avis, et des PC complets décrits en anglais. Chacun est corrigé et rejoué en test à partir de la réponse réelle.
          </p>
        </div>
      );
    },
  },
  {
    id: "local-llm",
    category: "LLM · Performance engineering",
    title: "Déploiement local & optimisation d’inférence LLM",
    src: `${BASE_PATH}/local-llm.png`,
    screenshots: ["local-llm.png"],
    skills: {
      frontend: [],
      backend: [T.python, T.llama, T.gguf, T.pytorch],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Expérimentation et optimisation de modèles de langage sur une machine personnelle à ressources GPU limitées.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Déploiement local</TypographyH3>
          <p className="mb-3 font-mono">
            Mise en place d’environnements Linux, CUDA / Vulkan et llama.cpp pour exécuter des modèles GGUF localement sur une NVIDIA GTX 1660 Ti avec 6 Go de VRAM. Évaluation de plusieurs modèles et niveaux de quantification selon la mémoire, la latence et le débit de génération.
          </p>
          <TypographyH3 className="my-4 mt-8">Optimisation mesurée</TypographyH3>
          <p className="mb-3 font-mono">
            Optimisation des paramètres d’inférence et de l’utilisation des ressources. Sur le benchmark réalisé, le débit est passé de 6,6 à 21,2 tokens/s, soit un facteur ×3,2.
          </p>
          <p className="mb-3 font-mono">
            Comparaison de formats GGUF et tests de modèles Gemma, Qwen et DeepSeek pour comprendre les compromis entre quantification, qualité, mémoire et vitesse.
          </p>
          <p className="mt-6 font-mono text-sm text-muted-foreground">
            Le facteur ×3,2 correspond à une mesure sur la configuration locale testée ; les performances varient selon le modèle, la quantification et les paramètres.
          </p>
        </div>
      );
    },
  },
  {
    id: "sisco-saas",
    category: "Full-stack · AI SaaS",
    title: "SISCO — plateforme SaaS d’agents IA",
    src: `${BASE_PATH}/sisco-saas.png`,
    screenshots: ["sisco-saas.png"],
    skills: {
      frontend: [T.next, T.react],
      backend: [T.python, T.django, T.postgres, T.docker, T.llm],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="text-center font-mono text-xl">
            Plateforme multi-tenant permettant aux entreprises d’accéder à des agents IA et workflows adaptés à leurs usages.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">Architecture applicative</TypographyH3>
          <p className="mb-3 font-mono">
            Contribution au développement d’une application SaaS avec Django, Next.js, PostgreSQL et Docker, déployée sur Elestio. Gestion des espaces de travail et des rôles : SuperAdmin, administrateur de workspace et utilisateur.
          </p>
          <TypographyH3 className="my-4 mt-8">Expérience utilisateur</TypographyH3>
          <p className="mb-3 font-mono">
            Fonctionnalités de chat avec historique, édition et régénération des réponses, dépôt d’images, speech-to-text et text-to-speech. Intégration de Dify pour exposer des agents et workflows.
          </p>
          <IllustrationNote />
        </div>
      );
    },
  },
];

export default projects;
