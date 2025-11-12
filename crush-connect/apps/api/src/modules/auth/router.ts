import { z } from "zod";
import { publicProcedure, router } from "../../trpc";

export const authRouter = router({
  signup: publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string().min(8), displayName: z.string().min(2) }))
    .mutation(({ input }) => {
      return { message: "Signup placeholder", profile: { id: "user_1", ...input } };
    }),
  login: publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string() }))
    .mutation(({ input }) => {
      return { token: "mock-token", refreshToken: "mock-refresh", user: { id: "user_1", email: input.email } };
    })
});
