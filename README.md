# Portfolio — Alae El Haouat

Portfolio personnel construit à partir du template open source **3d-portfolio** de Naresh Khatri, adapté à mon parcours et à mes projets.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS, shadcn/ui
- Three.js / React Three Fiber via le runtime 3D du template
- GSAP et Motion pour les animations
- Clavier 3D interactif et arrière-plan animé

## Démarrage local

Prérequis : Node.js 20.9+ et pnpm 11.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Puis ouvrir http://localhost:3000.

## Configuration avant publication

1. Dans `src/data/config.ts`, vérifier l'adresse e-mail et le lien LinkedIn.
2. Définir `NEXT_PUBLIC_SITE_URL` dans `.env.local` avec le vrai domaine du portfolio.
3. Ajouter le PDF du CV dans `public/` et remettre un lien de téléchargement dans la section d'accueil si souhaité.
4. Remplacer les visuels de couverture générés pour ce portfolio par des captures d'écran réelles des projets.
5. Lancer `pnpm lint`, `pnpm typecheck` et `pnpm build`.

Les couvertures dans `public/assets/projects-screenshots/alae/` sont des illustrations temporaires, pas des captures d'écran des applications.

## Fonctionnalités optionnelles non activées

Le template d'origine propose des fonctions temps réel (présence, curseurs partagés et chat) nécessitant un backend privé séparé. Elles ne sont pas configurées dans cette version. Le portfolio fonctionne sans ce backend.

L'envoi de formulaire via Resend et le beacon analytique vers le domaine du créateur ont été retirés. La section contact utilise un lien e-mail direct. Une solution d'analytics peut être ajoutée ultérieurement en configurant explicitement Umami.

## Notifications de visite

`/api/visit` envoie une notification sur le téléphone (application [ntfy](https://ntfy.sh)) quand quelqu'un ouvre le portfolio, RecruitAI ou REXCHESS : page, ville et pays, site d'origine, navigateur. Une notification par onglet ; les robots connus sont ignorés, aucune adresse IP n'est envoyée ni stockée.

1. Installer l'application ntfy et s'abonner à un sujet au nom long et aléatoire (ce nom sert de mot de passe).
2. Sur Vercel, définir `NTFY_TOPIC` avec ce nom, puis redéployer.
3. Ouvrir chaque site une fois avec `?me=1` dans ses propres navigateurs pour ne pas être notifié de ses visites (`?me=0` pour annuler).

Les sites autorisés sont dans `src/lib/visits.ts`.

## Projets présentés

- ChessMind — moteur d'échecs Java, évaluateur NNUE et plateforme web 3D déployée.
- Supply Agent — prototype / architecture multi-agent de recherche et d'analyse des prix.
- Local LLM — déploiement local et optimisation d'inférence.
- RecruitAI — plateforme de recrutement augmentée par IA.
- SISCO AI SaaS — plateforme multi-tenant d'agents IA.
- SISCO Document AI — OCR et extraction documentaire.

## Attribution et licence

Ce dépôt conserve la licence MIT et l'avis de copyright du projet d'origine.

Template original : https://github.com/Naresh-Khatri/3d-portfolio

Le code et les ressources du template restent soumis à leurs licences respectives. Les assets 3D du template incluent leurs propres fichiers de licence ; les conserver lors de toute redistribution.
