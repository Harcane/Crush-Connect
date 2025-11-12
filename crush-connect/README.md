# Crush Connect

Plateforme de dialogue, bien-être et expériences partagées pour couples/relations proches. Ce monorepo fournit :

- `apps/web` : application web (React + Vite) incluant le **Design Studio** sans code.
- `apps/mobile` : application mobile (Expo) pour iOS et Android.
- `apps/api` : API Node (Fastify + tRPC) gérant auth, invitations, bien-être, chat, appels et mini-jeux.
- `packages/design-config` : configuration design (thèmes, layouts) modifiable via le studio.
- `packages/ui` : bibliothèque de composants partagés.
- `packages/shared` : modèles, schémas zod, utilitaires.

## Démarrage rapide

```bash
cd ~/Desktop/crush-connect
npm install
npm run dev:api   # lance l’API http://localhost:4000
npm run dev:web   # lance le front http://localhost:5173
npm run dev:mobile # ouvre Expo Metro (app mobile)
```

## Documentation
- [Architecture](docs/architecture.md)
- [API Specs](docs/api-spec.md)
- [Design Studio](docs/design-studio.md)
- [Mobile Builds (APK/IPA)](docs/mobile-builds.md)
- [Roadmap](docs/roadmap.md)

