import { z } from "zod";

const email = z.string().trim().min(1, "Enter your email").pipe(z.email("Enter a valid email"));

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Use at least 2 characters").max(60, "Use at most 60 characters"),
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters")
    .refine((value) => new TextEncoder().encode(value).length <= 72, "Use at most 72 characters")
    .refine((value) => /[A-Za-z]/.test(value), "Add at least one letter")
    .refine((value) => /\d/.test(value), "Add at least one number"),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export type RegisterValues = z.infer<typeof registerSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
