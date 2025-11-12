import { router, protectedProcedure } from "../../trpc";
import { z } from "zod";

export const chatRouter = router({
  threads: protectedProcedure.query(() => [{ id: "thread_main", title: "Nous deux" }]),
  history: protectedProcedure
    .input(z.object({ threadId: z.string() }))
    .query(() => [
      { id: "msg_1", authorId: "user_1", content: "Salut ❤️", createdAt: new Date().toISOString() }
    ]),
  send: protectedProcedure
    .input(z.object({ threadId: z.string(), content: z.string().min(1) }))
    .mutation(({ input, ctx }) => ({
      id: "msg_new",
      threadId: input.threadId,
      authorId: ctx.userId ?? "user_1",
      content: input.content,
      createdAt: new Date().toISOString()
    }))
});
