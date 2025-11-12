import { router, protectedProcedure } from "../../trpc";
import { wellnessCheckInSchema } from "@crush/shared";

const mockData = [{
  id: "entry_1",
  date: new Date().toISOString(),
  scores: { mood: 4, stress: 2, energy: 3 },
  note: "Belle journée"
}];

export const wellnessRouter = router({
  createEntry: protectedProcedure.input(wellnessCheckInSchema).mutation(({ input }) => {
    return { id: "entry_new", ...input };
  }),
  listEntries: protectedProcedure.query(() => mockData),
  analytics: protectedProcedure.query(() => ({
    trend: [
      { date: new Date().toISOString(), mood: 4, stress: 2, energy: 3 },
      { date: new Date(Date.now() - 86400000).toISOString(), mood: 3, stress: 3, energy: 2 }
    ]
  }))
});
