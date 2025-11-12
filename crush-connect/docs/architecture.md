# Architecture

## Vue d'ensemble
- **Monorepo npm workspaces** : partage du code entre web, mobile et API.
- **API** : Node + Fastify + tRPC (WebSocket) pour proposer une surface commune REST/WS.
- **Temps réel** : WebSocket + tRPC subscriptions pour chat, jeux, indicateurs.
- **VoIP** : intégration WebRTC via un fournisseur (ex. Agora), encapsulée dans `apps/api/src/modules/calls`.
- **Notifications** : Firebase Cloud Messaging (Android/Web/Expo) + APNs (iOS) via un service `notifications`.
- **Stockage** : PostgreSQL (Prisma) + Redis pour sessions/invitations.
- **Infra** : docker-compose pour dev local; déploiement suggéré sur AWS (ECS/RDS) ou Supabase + Railway.

## Répertoires
- `apps/api` : modules Nest-like (Fastify + tRPC) gérant auth, invitations, wellness, chat, calls, games.
- `apps/web` : application Vite React 18 + TanStack Router, intégrant le Design Studio et les apps utilisateurs.
- `apps/mobile` : Expo + React Native, partage composants via `packages/ui`.
- `packages/shared` : schémas zod, types Prisma générés, fonctions communes.
- `packages/ui` : composants réutilisables (Button, Card, Chart wrappers...).
- `packages/design-config` : JSON du thème + layouts, édités via le Studio.
- `docs` : documentation technique et produit.

## Modules principaux
- `auth` : JWT + refresh, Magic Link optionnel.
- `partnerships` : gestion couples/groupes, invitations multi-canaux.
- `wellness` : questionnaires, analytics, triggers de notifications.
- `chat` : conversations, pièces jointes, intégration insights.
- `calls` : WebRTC signaling, tokens éphémères, journaux d'appel.
- `games` : catalogue, sessions en duo, scoring, liens avec bien-être.
- `studio` : endpoints de configuration design; publication contrôlée.

## Flux clefs
1. **Invitation** → lien unique via mail/SMS/Discord → acceptation → association comptes.
2. **Check-in quotidien** → notification → formulaire → stockage → graphiques partagés.
3. **Appel** → init côté A → token WebRTC délivré par API → notification B → session.
4. **Jeu** → création session via API → WebSocket events → enregistrement scoring.
5. **Design Studio** → modifie thème/layout → versioning → publication sur web/mobile.

