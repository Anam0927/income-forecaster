import { Kysely } from "kysely";
import type { DB } from "./db/types";
import { NeonDialect } from "kysely-neon";
import { neon } from "@neondatabase/serverless";

export const createDb = () =>
  new Kysely<DB>({
    dialect: new NeonDialect({
      neon: neon(process.env.CONNECTION_STRING!),
    }),
  });
