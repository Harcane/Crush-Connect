import { publicProcedure, router } from "../../trpc";
import { createInvitationSchema } from "@crush/shared";

export const invitationsRouter = router({
  create: publicProcedure.input(createInvitationSchema).mutation(({ input }) => {
    return {
      token: "invitation_token",
      channels: input.channels,
      expiresAt: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString()
    };
  }),
  list: publicProcedure.query(() => {
    return [{ id: "inv_1", status: "pending", createdAt: new Date().toISOString() }];
  })
});
