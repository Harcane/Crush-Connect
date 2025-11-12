import { router, protectedProcedure } from "../../trpc";
import { z } from "zod";
import designConfig from "@crush/design-config";

export const studioRouter = router({
  getTheme: protectedProcedure.query(() => designConfig.theme),
  updateTheme: protectedProcedure
    .input(z.object({ colors: z.record(z.string()), fonts: z.record(z.string()).optional(), radii: z.record(z.number()).optional() }))
    .mutation(({ input }) => ({
      pendingVersion: {
        id: "design_version_temp",
        createdAt: new Date().toISOString(),
        theme: input
      }
    })),
  getLayouts: protectedProcedure.query(() => designConfig.layouts),
  updateLayout: protectedProcedure
    .input(z.object({ page: z.string(), schema: z.record(z.any()) }))
    .mutation(({ input }) => ({
      page: input.page,
      schema: input.schema,
      status: "draft"
    }))
});
