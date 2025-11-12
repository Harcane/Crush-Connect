import { router, protectedProcedure } from "../../trpc";
import { z } from "zod";

export const callsRouter = router({
  createSession: protectedProcedure
    .input(z.object({ partnerId: z.string(), type: z.enum(["audio", "video"]) }))
    .mutation(({ input }) => ({
      sessionId: "call_123",
      token: "webrtc-token-placeholder",
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      type: input.type
    })),
  completeSession: protectedProcedure
    .input(z.object({ sessionId: z.string(), summary: z.string().optional() }))
    .mutation(({ input }) => ({
      ...input,
      completedAt: new Date().toISOString()
    }))
});
