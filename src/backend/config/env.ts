import "server-only";
import { z } from "zod";

const EnvSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is not set."),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters."),
  JWT_TTL_SECONDS: z.coerce.number().int().positive().default(28800),
  JWT_ISSUER: z.string().min(1).default("cafeteria-app"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

export const config = Object.freeze(EnvSchema.parse(process.env));

//test