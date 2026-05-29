import { z } from "zod";

export const signupSchema = z.object({
  name: z
    .string()
    .min(2, "Full name must contain at least 2 characters")
    .max(100, "Full name cannot exceed 100 characters"),
  email: z
    .string()
    .email("Please enter a valid cryptographic email identity"),
  company: z
    .string()
    .max(100, "Company name cannot exceed 100 characters")
    .optional(),
  password: z
    .string()
    .min(8, "Security parameter requires at least 8 characters")
    .regex(/[A-Z]/, "Requires at least one uppercase letter")
    .regex(/[a-z]/, "Requires at least one lowercase letter")
    .regex(/[0-9]/, "Requires at least one numeric character"),
});

export const loginSchema = z.object({
  email: z.string().email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

// Hoisted pure password strength logic evaluation helper (returns score from 0 to 3)
export const getPasswordStrength = (pass: string): number => {
  if (!pass) return 0;
  let score = 0;
  if (pass.length >= 8) score += 1;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1;
  if (/[0-9!@#$%^&*]/.test(pass)) score += 1;
  return score;
};
