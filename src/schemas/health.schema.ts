import z from "zod";

export const healthCreateSchema = z.object({
  type: z.string("").min(1).max(100),
  value: z.string().nullable().default(""),
  unit: z.string().nullable().default(""),
  note: z.string().nullable().default(""),
});

export type HealthCreateSchema = z.infer<typeof healthCreateSchema>;

export const healthPaginateSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

export type HealthPaginate = z.infer<typeof healthPaginateSchema>;
