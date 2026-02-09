import z from "zod";

export const registerSchema = z.object({
  username: z.string().min(3).max(30),
  password: z.string().min(8),
  role: z.enum(["DOCTOR", "PATIENT"]).default("PATIENT"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: z.string().min(3).max(30),
  password: z.string().min(8),
});

export type LoginSchema = z.infer<typeof loginSchema>;
