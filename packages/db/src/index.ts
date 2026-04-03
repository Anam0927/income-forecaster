import { neon } from '@neondatabase/serverless'
import { Kysely } from 'kysely'
import { NeonDialect } from 'kysely-neon'

import type { DB } from './db/types'

export const createDb = () =>
  new Kysely<DB>({
    dialect: new NeonDialect({
      neon: neon(process.env.CONNECTION_STRING!),
    }),
  })
