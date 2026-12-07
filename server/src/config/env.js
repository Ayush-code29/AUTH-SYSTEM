import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(5000),

  MONGODB_URI: z.string().min(1),

  CLIENT_URL: z.string().url(),

  ACCESS_TOKEN_SECRET: z.string().min(32),

  ACCESS_TOKEN_EXPIRES_IN: z.string().default("15m"),

  ACCESS_COOKIE_MAX_AGE_MS: z.coerce.number().positive()
    .default(900000),

  REFRESH_TOKEN_DAYS: z.coerce.number().int().positive().default(30),

  REFRESH_COOKIE_MAX_AGE_MS: z.coerce.number().positive()
    .default(2592000000),

  COOKIE_SAME_SITE: z.enum(["strict", "lax", "none"]).default("lax"),

  SMTP_HOST: z.string().optional().default(""),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().optional().default(""),
  SMTP_PASS: z.string().optional().default(""),
  EMAIL_FROM: z.string().optional().default(""),

  TRUST_PROXY: z.enum(["true", "false"]).default("false")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment configuration:", parsed.error.flatten());
  process.exit(1);
}

export const env = Object.freeze(parsed.data);

if (
  env.NODE_ENV === "production" &&
  env.ACCESS_TOKEN_SECRET === "replace_with_a_long_random_secret"
) {
  throw new Error("Set a real ACCESS_TOKEN_SECRET in production.");
}

if (env.COOKIE_SAME_SITE === "none" && env.NODE_ENV !== "production") {
  console.warn("SameSite=None requires Secure cookies in modern browsers.");
}