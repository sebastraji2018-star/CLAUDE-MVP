import { z } from 'zod'

// ─────────────────────────────────────────────────────────────
// Secciones del workspace de cada proyecto (estilo NotebookLM)
// ─────────────────────────────────────────────────────────────
export const SECTION_KEYS = [
  'diagnostico',
  'branding',
  'web',
  'metricas',
  'campanas',
  'dashboards',
] as const

export type SectionKey = (typeof SECTION_KEYS)[number]

export const SECTION_META: Record<
  SectionKey,
  { label: string; description: string; agent: AgentKey }
> = {
  diagnostico: {
    label: 'Diagnóstico',
    description: 'Análisis de web, IG, TikTok y competencia.',
    agent: 'diagnostico',
  },
  branding: {
    label: 'Branding',
    description: 'Naming, posicionamiento, identidad visual y rebranding.',
    agent: 'brand',
  },
  web: {
    label: 'Web',
    description: 'Sitio 3D, interactivo y de alta conversión.',
    agent: 'frontend',
  },
  metricas: {
    label: 'RRSS / Métricas',
    description: 'Métricas de redes sociales y su evolución.',
    agent: 'analytics',
  },
  campanas: {
    label: 'Campañas',
    description: 'Estrategia de marketing, creatividades y pauta.',
    agent: 'marketing',
  },
  dashboards: {
    label: 'Dashboards',
    description: 'Datos duros por local para decisiones de marketing.',
    agent: 'analytics',
  },
}

export function isSectionKey(value: string): value is SectionKey {
  return (SECTION_KEYS as readonly string[]).includes(value)
}

// ─────────────────────────────────────────────────────────────
// Roster de subagentes
// ─────────────────────────────────────────────────────────────
export const AGENT_KEYS = [
  'orchestrator',
  'diagnostico',
  'brand',
  'visual',
  'frontend',
  'web3d',
  'devops',
  'marketing',
  'content',
  'ads',
  'analytics',
  'qa',
  'platform',
] as const

export type AgentKey = (typeof AGENT_KEYS)[number]

// ─────────────────────────────────────────────────────────────
// Estados
// ─────────────────────────────────────────────────────────────
export const REQUEST_STATUSES = [
  'pending',
  'in_progress',
  'needs_approval',
  'done',
  'rejected',
  'error',
] as const
export type RequestStatus = (typeof REQUEST_STATUSES)[number]

export const PROJECT_STATUSES = [
  'onboarding',
  'active',
  'paused',
  'archived',
] as const
export type ProjectStatus = (typeof PROJECT_STATUSES)[number]

export const SECTION_STATUSES = [
  'empty',
  'in_progress',
  'needs_approval',
  'approved',
] as const
export type SectionStatus = (typeof SECTION_STATUSES)[number]

// ─────────────────────────────────────────────────────────────
// Zod schemas (validación de entrada)
// ─────────────────────────────────────────────────────────────
export const createProjectSchema = z.object({
  name: z.string().min(2, 'El nombre es muy corto').max(120),
  businessType: z.string().max(120).optional(),
  city: z.string().max(120).optional(),
  website: z.string().url('URL inválida').max(300).optional().or(z.literal('')),
  instagram: z.string().max(120).optional(),
  notes: z.string().max(2000).optional(),
})
export type CreateProjectInput = z.infer<typeof createProjectSchema>

export const createRequestSchema = z.object({
  projectId: z.string().uuid(),
  section: z.enum(SECTION_KEYS),
  instruction: z.string().min(3, 'Escribe una instrucción').max(4000),
})
export type CreateRequestInput = z.infer<typeof createRequestSchema>
