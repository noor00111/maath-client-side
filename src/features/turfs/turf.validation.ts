import { z } from "zod";
import { AREAS } from "./turf.options";

const optionalText = (max: number) => z.string().trim().max(max, `Keep it under ${max} characters`);

export const turfFormSchema = z
  .object({
    name: z.string().trim().min(3, "Name needs at least 3 characters").max(60, "Keep the name under 60 characters"),
    area: z.string().refine((area) => AREAS.includes(area), "Pick an area from the list"),
    address: z.string().trim().min(3, "Add a road or block").max(120, "Keep the address under 120 characters"),
    description: optionalText(1000),
    descriptionBn: optionalText(1000),
    sports: z.array(z.enum(["football", "cricket", "badminton", "basketball"])).min(1, "Pick at least one sport"),
    surface: optionalText(40),
    size: optionalText(40),
    pricePerHour: z
      .number({ error: "Enter the price for one hour" })
      .int("Use whole taka")
      .min(100, "The lowest price is ৳100")
      .max(50000, "The highest price is ৳50,000"),
    openHour: z.number().int().min(0).max(23),
    closeHour: z.number().int().min(1).max(24),
    hasLights: z.boolean(),
    isActive: z.boolean(),
    photo: z
      .string()
      .trim()
      .max(500, "That link is too long")
      .refine((link) => link === "" || /^https:\/\/\S+$/.test(link) || link.startsWith("/images/"), {
        message: "Use an image link that starts with https://",
      }),
  })
  .refine((turf) => turf.openHour < turf.closeHour, {
    message: "Closing time must be after opening time",
    path: ["closeHour"],
  });

export type TurfFormValues = z.infer<typeof turfFormSchema>;

export type TurfPayload = Omit<TurfFormValues, "photo"> & { images: string[] };

export function toPayload({ photo, ...values }: TurfFormValues): TurfPayload {
  return { ...values, images: photo ? [photo] : [] };
}
