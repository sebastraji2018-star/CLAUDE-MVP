import { db, projects, projectSections, requests, agentRuns, changeHistory } from '@claude-mvp/db'
import { and, desc, eq } from 'drizzle-orm'
import {
  SECTION_KEYS,
  SECTION_META,
  type SectionKey,
  type CreateProjectInput,
  type CreateRequestInput,
} from '@claude-mvp/shared'

export type Result<T> = { ok: true; data: T } | { ok: false; error: string }

async function safe<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() }
  } catch (e) {
    const error = e instanceof Error ? e.message : 'Error desconocido'
    // No filtramos secretos: solo el mensaje de error genérico de la DB.
    return { ok: false, error }
  }
}

export function listProjects() {
  return safe(() => db.select().from(projects).orderBy(desc(projects.createdAt)))
}

export function getProject(id: string) {
  return safe(async () => {
    const rows = await db.select().from(projects).where(eq(projects.id, id)).limit(1)
    return rows[0] ?? null
  })
}

export function getSections(projectId: string) {
  return safe(() =>
    db.select().from(projectSections).where(eq(projectSections.projectId, projectId))
  )
}

export function getSection(projectId: string, sectionKey: SectionKey) {
  return safe(async () => {
    const rows = await db
      .select()
      .from(projectSections)
      .where(
        and(
          eq(projectSections.projectId, projectId),
          eq(projectSections.sectionKey, sectionKey)
        )
      )
      .limit(1)
    return rows[0] ?? null
  })
}

export function listRequests(projectId: string, sectionKey?: SectionKey) {
  return safe(() => {
    const where = sectionKey
      ? and(eq(requests.projectId, projectId), eq(requests.sectionKey, sectionKey))
      : eq(requests.projectId, projectId)
    return db.select().from(requests).where(where).orderBy(desc(requests.createdAt)).limit(50)
  })
}

export function createProject(input: CreateProjectInput, userId: string | null) {
  return safe(async () => {
    const [project] = await db
      .insert(projects)
      .values({
        name: input.name,
        businessType: input.businessType || null,
        city: input.city || null,
        website: input.website || null,
        instagram: input.instagram || null,
        notes: input.notes || null,
        createdBy: userId,
      })
      .returning()

    // Sembrar las 6 secciones vacías
    await db.insert(projectSections).values(
      SECTION_KEYS.map((sectionKey) => ({
        projectId: project!.id,
        sectionKey,
        status: 'empty' as const,
        content: {},
      }))
    )

    await db.insert(changeHistory).values({
      projectId: project!.id,
      actor: userId ? `user:${userId}` : 'user:unknown',
      summary: `Proyecto "${project!.name}" creado`,
    })

    return project!
  })
}

export function createRequest(input: CreateRequestInput, userId: string | null) {
  return safe(async () => {
    const agentKey = SECTION_META[input.section].agent
    const [request] = await db
      .insert(requests)
      .values({
        projectId: input.projectId,
        sectionKey: input.section,
        agentKey,
        instruction: input.instruction,
        status: 'pending',
        createdBy: userId,
      })
      .returning()

    await db.insert(agentRuns).values({
      requestId: request!.id,
      projectId: input.projectId,
      agentKey,
      status: 'pending',
    })

    await db.insert(changeHistory).values({
      projectId: input.projectId,
      sectionKey: input.section,
      requestId: request!.id,
      actor: userId ? `user:${userId}` : 'user:unknown',
      summary: `Solicitud a ${agentKey} en sección ${input.section}`,
      detail: { instruction: input.instruction },
    })

    return request!
  })
}
