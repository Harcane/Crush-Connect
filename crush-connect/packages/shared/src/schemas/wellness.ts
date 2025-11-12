import { z } from "zod";

export const wellnessDimensionSchema = z.object({
  id: z.string(),
  label: z.string(),
  icon: z.string().optional(),
  min: z.number().default(1),
  max: z.number().default(5)
});

export const wellnessCheckInSchema = z.object({
  date: z.string().datetime(),
  scores: z.record(z.string(), z.number().min(0).max(10)),
  note: z.string().max(500).optional(),
  shareNote: z.boolean().default(true)
});

export type WellnessDimension = z.infer<typeof wellnessDimensionSchema>;
export type WellnessCheckIn = z.infer<typeof wellnessCheckInSchema>;
