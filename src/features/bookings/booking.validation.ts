import { z } from "zod";
import type { BookingDetails } from "./booking.types";

export const bookingDetailsSchema = z.object({
  teamName: z.string().trim().max(40, "Keep it under 40 characters"),
  players: z.union([
    z.nan(),
    z.number().int("Use a whole number").min(1, "At least 1 player").max(30, "At most 30 players"),
  ]),
  note: z.string().trim().max(300, "Keep it under 300 characters"),
});

export type BookingDetailsValues = z.infer<typeof bookingDetailsSchema>;

export const emptyDetails: BookingDetailsValues = { teamName: "", players: Number.NaN, note: "" };

export function toDetails(values: BookingDetailsValues): BookingDetails {
  return {
    teamName: values.teamName,
    players: Number.isNaN(values.players) ? null : values.players,
    note: values.note,
  };
}

export function toValues(details: { teamName: string | null; players: number | null; note: string | null }) {
  return {
    teamName: details.teamName ?? "",
    players: details.players ?? Number.NaN,
    note: details.note ?? "",
  };
}
