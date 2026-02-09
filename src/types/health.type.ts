import type { HealthCreateSchema } from "../schemas/health.schema";

export type HealthRecord = { id: string } & HealthCreateSchema;
