import type { Role } from "@/features/auth/auth.types";
import type { Booking, BookingStatus } from "@/features/bookings/booking.types";

export type PlayerStats = {
  nextGame: (Booking & { turf: { name: string; slug: string; area: string; address: string } }) | null;
  hoursPlayed: number;
  totalSpent: number;
  waitingForPayment: number;
};

export type DayTotal = {
  date: string;
  bookings: number;
  revenue: number;
};

export type OwnerStats = {
  month: string;
  revenue: number;
  bookings: number;
  needsAnswer: number;
  gamesToday: number;
  busiestHour: { hour: number; bookings: number } | null;
  days: DayTotal[];
};

export type MonthTotal = {
  month: string;
  bookings: number;
  revenue: number;
};

export type AdminStats = {
  users: { total: number; byRole: Record<Role, number>; blocked: number };
  turfs: { total: number; listed: number; hidden: number };
  bookings: { total: number; byStatus: Record<BookingStatus, number> };
  revenue: { thisMonth: number; months: MonthTotal[] };
  payments: { collected: number; count: number; refundsDue: number };
};
