# Builds mobiles iOS & Android

## Pré-requis
- Compte Expo + installation de l’outil `eas` (`npm install -g eas-cli`).
- Compte Apple Developer (pour TestFlight/App Store).
- Compte Google Play Console (pour APK/AAB).
- Variables d’environnement :
  - `EXPO_PUBLIC_API_URL` → URL publique de l’API (ex: https://api.crush-connect.com/trpc).

## Configuration
1. Depuis la racine :
   ```bash
   cd Desktop/crush-connect
   npm install
   npm run dev:api # dans un autre terminal pour tester en local
   ```
2. Dans `apps/mobile`, initialisez EAS :
   ```bash
   cd apps/mobile
   npx expo install
   eas login
   eas build:configure
   ```
3. Définissez l’URL API dans `apps/mobile/app.config.ts` ou via `EXPO_PUBLIC_API_URL`.

## Build Android
```bash
cd Desktop/crush-connect/apps/mobile
eas build --platform android --profile preview
```
- Produit : APK de test ou AAB selon le profil.
- Pour un APK local : `expo run:android` (nécessite Android Studio ou un device).

## Build iOS
```bash
cd Desktop/crush-connect/apps/mobile
eas build --platform ios --profile preview
```
- Produit : IPA signé (distribution via TestFlight).
- Nécessite un compte Apple et certificats configurés (EAS gère automatiquement si autorisé).

## Publication
- `eas submit --platform ios` / `--platform android` pour envoyer vers TestFlight ou Google Play.
- Ajoutez les images et métadonnées depuis les consoles Apple/Google.

## Intégration API
Les deux apps consomment la même API `Fastify + tRPC`. Assurez-vous :
- d’exposer l’API via HTTPS (CloudFront, Railway, Render…)
- d’activer les CORS et WebSockets sur le domaine.
- d’intégrer Firebase/APNs pour les notifications push (à compléter dans `apps/api`).

