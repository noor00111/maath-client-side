import { z } from "zod";

export const reviewSchema = z.object({
  rating: z.number({ error: "Pick a rating" }).int("Pick a rating").min(1, "Pick 1 to 5 stars").max(5, "Pick 1 to 5 stars"),
  comment: z.string().trim().max(500, "Keep it under 500 characters"),
});

export type ReviewValues = z.infer<typeof reviewSchema>;
