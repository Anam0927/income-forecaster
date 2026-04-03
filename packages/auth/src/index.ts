import { env } from "@income-forecaster/env/server";
import { betterAuth } from "better-auth";
import { Pool } from "pg";

export function createAuth() {
  return betterAuth({
    database: new Pool({
      connectionString: env.DATABASE_URL,
    }),
    trustedOrigins: [env.CORS_ORIGIN],
    emailAndPassword: {
      enabled: true,
    },
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    advanced: {
      defaultCookieAttributes: {
        sameSite: "none",
        secure: true,
        httpOnly: true,
      },
    },
  });
}

export const auth = createAuth();
