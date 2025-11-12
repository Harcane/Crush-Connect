# API Specification

Base URL (dev) : `http://localhost:4000`
Protocol : REST + tRPC (WebSocket) + WebRTC signaling.
Auth : JWT Bearer + refresh token.

## Auth
- `POST /auth/signup` { email, password, displayName }
- `POST /auth/login` { email, password }
- `POST /auth/refresh`
- `POST /auth/magic-link` (optionnel)

## Invitations
- `POST /invitations` { partnerName, channels: ["email"|"sms"|"discord"], message }
- `POST /invitations/:token/accept` { password?, profile }
- `GET /invitations` → liste, statut, expiration.

## Partnerships
- `GET /partnerships/current`
- `POST /partnerships/config` { visibility, roles }

## Wellness
- `GET /wellness/dimensions`
- `PUT /wellness/dimensions` { dimensions[] }
- `POST /wellness/check-ins` { date, scores: { mood: number, stress: number, energy: number }, note?, shareNote }
- `GET /wellness/check-ins?range=7d`
- `GET /wellness/analytics?range=30d`

## Chat
- `GET /chat/threads`
- `GET /chat/messages/:threadId`
- `POST /chat/messages` { threadId, content, attachments? }
- **WebSocket (tRPC)** : `chat.onMessage`, `chat.typing`, `chat.presence`.

## Calls (WebRTC)
- `POST /calls/session` { participants[] }
- `POST /calls/:sessionId/token` → token Agora/Twilio
- `PATCH /calls/:sessionId/finish` { summary?, moodShift? }
- **WS** : `calls.signaling` pour échange SDP/ICE si auto-hébergé.

## Games
- `GET /games/catalog`
- `POST /games/session` { gameId }
- `POST /games/session/:id/event` { type, payload }
- `POST /games/session/:id/complete`

## Design Studio
- `GET /design/theme`
- `PUT /design/theme` { colors, fonts, radii }
- `GET /design/layouts`
- `PUT /design/layouts/:page` { schema }
- `POST /design/publish` { targets: ["web", "mobile"] }

## Notifications
- `POST /notifications/test`
- `PUT /notifications/preferences` { channels, reminderHour }

## Mobile (iOS/Android APK)
- SDK Expo, build via `eas build` →
  - iOS : archive .ipa signé ; distribution via TestFlight / App Store.
  - Android : APK/AAB généré (Play Store) ; API REST identique.
- Utilisation : Expo config `app.config.ts` pointe vers `https://api.crush-connect.com` en production.

## Sécurité
- JWT signés (HS512) + refresh en base.
- Tokens invitations : durée 72h, usage unique.
- Webhooks entrants (Twilio/SendGrid) signés.
- Rate limiting : 100 req/min par IP.

## Schémas Zod (exemple)
```typescript
const WellnessCheckInSchema = z.object({
  date: z.string().datetime(),
  scores: z.object({
    mood: z.number().int().min(1).max(5),
    stress: z.number().int().min(1).max(5),
    energy: z.number().int().min(1).max(5)
  }),
  note: z.string().max(500).optional(),
  shareNote: z.boolean().default(true)
});
```

