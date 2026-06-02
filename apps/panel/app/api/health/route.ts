import { NextResponse } from 'next/server'
import { db, projects } from '@claude-mvp/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const checks: Record<string, 'ok' | 'error' | 'unconfigured'> = {}

  // App siempre responde; la DB es un sub-check.
  if (!process.env.DATABASE_URL) {
    checks['database'] = 'unconfigured'
  } else {
    try {
      await db.select({ id: projects.id }).from(projects).limit(1)
      checks['database'] = 'ok'
    } catch {
      checks['database'] = 'error'
    }
  }

  const degraded = Object.values(checks).some((v) => v !== 'ok')

  return NextResponse.json(
    {
      status: degraded ? 'degraded' : 'ok',
      checks,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  )
}
