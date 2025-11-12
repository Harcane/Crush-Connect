# Design Studio

Le Design Studio permet de personnaliser l'application sans coder.

## Fonctionnalités
- **Éditeur de thème** : palettes, typos, rayons de bordures, ombres.
- **Layouts dynamiques** : construire les écrans marketing, onboarding, dashboard, chat, jeux via drag-and-drop.
- **Prévisualisation** : rendu live web + aperçu mobile (Expo Web) synchronisé.
- **Versioning** : chaque publication crée une entrée `design_versions` avec diff.
- **Rollback** : restauration à tout moment depuis l'historique.

## Structure technique
- UI Studio située dans `apps/web/src/features/studio`.
- Composants support : `packages/ui` + blocs dynamiques (Hero, Checklist, Chart, ChatPreview, etc.).
- Schémas JSON stockés dans `packages/design-config/src` :
  - `theme.json`
  - `layouts.json`
  - `components.json`
- Publication via API `PUT /design/theme` & `PUT /design/layouts/:page`.
- Hook `useDesignConfig()` pour appliquer les thèmes côté clients.

## Flux d'usage
1. Accéder à `/studio` (admin only).
2. Ajuster thème → aperçu en temps réel.
3. Modifier layout (drag block, paramètres).
4. Sauvegarder (brouillon) ou publier (prod).
5. Les apps web/mobile récupèrent le config mis à jour au démarrage.

## Sécurité
- Authentification stricte (rôle `owner`).
- Audit log par changement (qui/quand/quoi).
- Verrouillage lors d'une session édition pour éviter conflits.

