import { router, protectedProcedure } from "../../trpc";
import { z } from "zod";

const catalog = [
  { id: "quiz-bien-etre", title: "Quiz bien-être", difficulty: "easy" },
  { id: "gratitude", title: "Gratitude Express", difficulty: "easy" }
];

export const gamesRouter = router({
  catalog: protectedProcedure.query(() => catalog),
  createSession: protectedProcedure
    .input(z.object({ gameId: z.string() }))
    .mutation(({ input, ctx }) => ({
      sessionId: "game_session_1",
      gameId: input.gameId,
      startedBy: ctx.userId ?? "user_1",
      startedAt: new Date().toISOString()
    })),
  submitEvent: protectedProcedure
    .input(z.object({ sessionId: z.string(), type: z.string(), payload: z.record(z.any()) }))
    .mutation(({ input }) => ({ ...input, acknowledged: true })),
  completeSession: protectedProcedure
    .input(z.object({ sessionId: z.string(), outcome: z.string().optional() }))
    .mutation(({ input }) => ({ ...input, completedAt: new Date().toISOString() }))
});
