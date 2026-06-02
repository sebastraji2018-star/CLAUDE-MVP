'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createProjectSchema, createRequestSchema, isSectionKey } from '@claude-mvp/shared'
import { createProject, createRequest, decideRequest } from '@/lib/queries'
import { getUserId } from '@/lib/auth'

export type ActionState = { error?: string }

export async function createProjectAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = createProjectSchema.safeParse({
    name: formData.get('name'),
    businessType: formData.get('businessType') || undefined,
    city: formData.get('city') || undefined,
    website: formData.get('website') || undefined,
    instagram: formData.get('instagram') || undefined,
    notes: formData.get('notes') || undefined,
  })
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  }

  const userId = await getUserId()
  const result = await createProject(parsed.data, userId)
  if (!result.ok) return { error: result.error }

  revalidatePath('/projects')
  redirect(`/projects/${result.data.id}`)
}

export async function createRequestAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = createRequestSchema.safeParse({
    projectId: formData.get('projectId'),
    section: formData.get('section'),
    instruction: formData.get('instruction'),
  })
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  }

  const userId = await getUserId()
  const result = await createRequest(parsed.data, userId)
  if (!result.ok) return { error: result.error }

  revalidatePath(`/projects/${parsed.data.projectId}/${parsed.data.section}`)
  return {}
}

/** Aprobación/rechazo humano de una request (Nito/Francisco). */
export async function decideRequestAction(formData: FormData): Promise<void> {
  const requestId = String(formData.get('requestId') ?? '')
  const projectId = String(formData.get('projectId') ?? '')
  const section = String(formData.get('section') ?? '')
  const approved = formData.get('decision') === 'approve'
  if (!requestId || !projectId || !isSectionKey(section)) return

  const userId = await getUserId()
  await decideRequest({ requestId, projectId, section, approved, userId })
  revalidatePath(`/projects/${projectId}/${section}`)
}
