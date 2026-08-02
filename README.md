# Fanni's Education

Plateforme web de gestion de cours particuliers, formations et communication
entre parents, élèves et enseignants.

---

## 1. Contenu de ce projet

Ce dépôt contient une base **prête à développer** :

- ✅ Landing page complète (Hero, Services, Pourquoi nous, Programmes, FAQ, Contact, Footer)
- ✅ Authentification (connexion, inscription parent, mot de passe oublié) avec NextAuth (JWT) et 3 rôles : `ADMIN`, `TEACHER`, `PARENT`
- ✅ Parcours d'inscription parent complet : compte → fiche parent → fiche enfant → choix du niveau → sélection dynamique des matières (logique exacte du cahier des charges) → récapitulatif
- ✅ 3 tableaux de bord fonctionnels avec données de démonstration : Parent, Professeur, Administrateur
- ✅ Schéma de base de données Prisma complet (17 tables) couvrant tout le cahier des charges
- ✅ Script de seed avec données de démo réalistes
- ✅ Design system dédié (couleurs, typographies, composants) — voir section 5
- ✅ Middleware de protection des routes par rôle

Les tableaux de bord affichent actuellement des **données de démonstration**
(`src/data/demo.ts`) afin qu'aucune page ne soit vide, y compris sans base de
données connectée. Le schéma Prisma et les routes API (`src/app/api/**`)
définissent déjà la structure réelle à connecter en production (voir section 4).

---

## 2. Stack technique

| Domaine | Technologie |
|---|---|
| Frontend | Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS |
| Backend | Next.js API Routes (extensible vers NestJS si besoin de microservices) |
| Base de données | PostgreSQL |
| ORM | Prisma |
| Authentification | NextAuth (JWT) + bcrypt |
| Emails | Resend |
| Stockage fichiers | Cloudinary |
| Notifications push | Firebase Cloud Messaging |
| Graphiques | Recharts |

---

## 3. Installation

### Prérequis
- Node.js 18+
- PostgreSQL 14+ (local ou hébergé, ex. Supabase / Railway / Neon)

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.example .env
# Renseignez au minimum DATABASE_URL et NEXTAUTH_SECRET

# 3. Générer le client Prisma et créer les tables
npm run db:push

# 4. Charger les données de démonstration
npm run db:seed

# 5. Lancer le serveur de développement
npm run dev
```

L'application est accessible sur **http://localhost:3000**.

### Comptes de démonstration (créés par le seed)

| Rôle | Email | Mot de passe |
|---|---|---|
| Administrateur | admin@fannis-education.com | password123 |
| Professeur | amira.trabelsi@fannis-education.com | password123 |
| Parent | sami.benyoussef@example.com | password123 |

---

## 4. Ce qu'il reste à connecter pour la production

Le projet fournit l'architecture et l'interface complètes. Pour un déploiement
réel, il faut brancher les services externes suivants (déjà prévus dans le
schéma et le `.env.example`) :

1. **Paiements en ligne** — intégrer un fournisseur (ex. Konnect, ClicToPay,
   Stripe) sur les routes `src/app/api/payments/*` à créer, en s'appuyant sur
   les modèles `Payment` / `Invoice` / `PricingPlan`.
2. **Emails transactionnels** — brancher Resend (`RESEND_API_KEY`) pour :
   vérification d'email, réinitialisation de mot de passe, rappels de séance,
   notifications de paiement.
3. **Notifications push** — configurer Firebase Cloud Messaging
   (`FIREBASE_*`) pour les rappels 24h / 1h avant chaque séance.
4. **Upload de fichiers** — brancher Cloudinary (`CLOUDINARY_*`) pour les
   photos d'élèves et les documents partagés (modèle `Document`).
5. **Génération automatique de l'emploi du temps** — un service à écrire
   (`src/lib/scheduling.ts`) qui, après inscription, crée les `Schedule` selon
   les disponibilités des professeurs et des matières choisies.
6. **Remplacer les données de démonstration** — une fois la base connectée,
   remplacer les imports de `src/data/demo.ts` dans les dashboards par des
   appels aux routes API / Server Components utilisant `prisma`.

---

## 5. Design system

- **Couleurs** : bleu `#1E3A8A` (navy), blanc cassé `#FFFDF7` (paper), jaune
  clair `#FDE68A` (amber) — conformes au cahier des charges.
- **Typographies** : Sora (titres), Inter (texte courant), IBM Plex Mono
  (données, horaires, libellés techniques).
- **Signature visuelle** : motif « carnet de suivi » — onglets façon classeur
  (`.binder-tab`) et fond ligné (`.bg-ruled-paper`) qui rappellent le
  compte-rendu papier traditionnellement donné aux parents, désormais
  numérique.
- **Logo** : livre ouvert prolongé par une étincelle d'apprentissage
  (`src/components/ui/Logo.tsx`), généré en SVG (pas de fichier image à
  remplacer).

---

## 6. Structure du projet

```
fannis-education/
├── prisma/
│   ├── schema.prisma        # 17 modèles : User, Parent, Student, Teacher,
│   │                         # Subject, Course, Enrollment, Schedule,
│   │                         # Attendance, Report, Message, Comment,
│   │                         # Notification, Payment, Invoice, Document...
│   └── seed.ts               # Données de démonstration
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page
│   │   ├── (auth)/login/page.tsx
│   │   ├── (auth)/register/page.tsx
│   │   ├── (auth)/forgot-password/page.tsx
│   │   ├── register/parent/page.tsx    # Assistant d'inscription (6 étapes)
│   │   ├── dashboard/parent/page.tsx
│   │   ├── dashboard/teacher/page.tsx
│   │   ├── dashboard/admin/page.tsx
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       └── register/route.ts
│   ├── components/
│   │   ├── landing/          # Sections de la page d'accueil
│   │   ├── dashboard/        # DashboardShell, StatCard...
│   │   └── ui/                # Logo, AuthLayout...
│   ├── lib/
│   │   ├── auth.ts            # Configuration NextAuth
│   │   ├── prisma.ts          # Client Prisma singleton
│   │   └── subjects.ts        # Règles niveau → matières
│   ├── data/demo.ts           # Données de démonstration
│   └── middleware.ts          # Protection des routes par rôle
└── README.md
```

---

## 7. Règles métier : niveau → matières

Centralisées dans `src/lib/subjects.ts` et réutilisées à la fois côté
formulaire (`register/parent`) et côté API (`api/register`) :

| Niveau | Mode de sélection | Matières |
|---|---|---|
| Primaire | Toutes cochées par défaut, décochables | Français, Arabe, Mathématiques, Sciences |
| Collège | Libre (1 à 3) | Mathématiques, Physique, SVT |
| 3ème Économie | Libre (1 ou 2) | Économie, Informatique |
| Bac Économie | Libre (1 ou 2) | Économie, Informatique |
| 3ème Informatique | Fixe | Informatique (tous modules inclus) |
| Formation bureautique | Libre + type de participant (Enfant/Adulte) | Word, Excel, PowerPoint |

---

## 8. Prochaines étapes suggérées

1. Connecter une base PostgreSQL réelle et exécuter `npm run db:seed`.
2. Remplacer progressivement les données de `src/data/demo.ts` par des appels
   Prisma dans des Server Components.
3. Ajouter la messagerie temps réel (ex. Pusher ou WebSocket) sur le modèle
   `Message`.
4. Brancher les services externes listés en section 4.
5. Ajouter les traductions arabe / anglais (structure i18n à mettre en place
   avec `next-intl`, l'interface étant pour l'instant en français).
