import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

export * from './schema'
export { schema }

const connectionString = process.env.DATABASE_URL

// Singleton para evitar múltiples pools en hot-reload de Next.js.
const globalForDb = globalThis as unknown as {
  __claudeMvpDb?: ReturnType<typeof drizzle<typeof schema>>
}

function createDb() {
  if (!connectionString) {
    // No reventamos en build/import: el error se surface al primer query.
    // (permite que el Panel levante aunque falte DATABASE_URL)
    return drizzle(postgres('postgresql://invalid', { prepare: false }), {
      schema,
    })
  }
  // prepare: false es requerido por el pooler de Supabase (transaction mode)
  return drizzle(postgres(connectionString, { prepare: false }), { schema })
}

export const db = globalForDb.__claudeMvpDb ?? createDb()
if (process.env.NODE_ENV !== 'production') globalForDb.__claudeMvpDb = db
