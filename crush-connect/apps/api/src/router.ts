import { router } from "./trpc";
import { authRouter } from "./modules/auth";
import { invitationsRouter } from "./modules/invitations";
import { wellnessRouter } from "./modules/wellness";
import { chatRouter } from "./modules/chat";
import { callsRouter } from "./modules/calls";
import { gamesRouter } from "./modules/games";
import { studioRouter } from "./modules/studio";

export const appRouter = router({
  auth: authRouter,
  invitations: invitationsRouter,
  wellness: wellnessRouter,
  chat: chatRouter,
  calls: callsRouter,
  games: gamesRouter,
  studio: studioRouter
});

export type AppRouter = typeof appRouter;
