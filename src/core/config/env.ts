import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  DATABASE_URL: z.string(),
  REDIS_URL: z.string().optional(),
  PORT: z.string().default('3000'),
  SESSION_SECRET: z.string(),
});

export const env = envSchema.parse(process.env);