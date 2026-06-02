import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  real,
  integer,
  unique,
  index,
} from 'drizzle-orm/pg-core'

// ─────────────────────────────────────────────────────────────
// projects — cada proyecto = una empresa cliente (la "marca")
// El estado de TODO el proyecto vive aquí, no en la memoria del agente.
// ─────────────────────────────────────────────────────────────
export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  businessType: text('business_type'),
  city: text('city'),
  website: text('website'),
  instagram: text('instagram'),
  tiktok: text('tiktok'),
  notes: text('notes'),
  status: text('status').notNull().default('onboarding'),
  // uuid del usuario de Supabase Auth que lo creó (sin FK: auth.users es otro schema)
  createdBy: uuid('created_by'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// ─────────────────────────────────────────────────────────────
// locales — sucursales de un proyecto (para dashboards por local)
// ─────────────────────────────────────────────────────────────
export const locales = pgTable('locales', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  address: text('address'),
  zone: text('zone'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// ─────────────────────────────────────────────────────────────
// project_sections — las 6 secciones del workspace (NotebookLM)
// content (JSONB) guarda el entregable renderizable de cada sección.
// ─────────────────────────────────────────────────────────────
export const projectSections = pgTable(
  'project_sections',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    sectionKey: text('section_key').notNull(), // diagnostico|branding|web|metricas|campanas|dashboards
    status: text('status').notNull().default('empty'),
    content: jsonb('content').default({}),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (t) => ({
    uniqProjectSection: unique().on(t.projectId, t.sectionKey),
  })
)

// ─────────────────────────────────────────────────────────────
// assets — archivos en Supabase Storage (logos, renders, imágenes)
// ─────────────────────────────────────────────────────────────
export const assets = pgTable('assets', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  sectionKey: text('section_key'),
  kind: text('kind').notNull(), // logo|image|render|video|document
  storagePath: text('storage_path').notNull(),
  meta: jsonb('meta').default({}),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// ─────────────────────────────────────────────────────────────
// metrics — series de métricas (RRSS + por local)
// ─────────────────────────────────────────────────────────────
export const metrics = pgTable(
  'metrics',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    localeId: uuid('locale_id').references(() => locales.id, {
      onDelete: 'cascade',
    }),
    source: text('source').notNull(), // instagram|tiktok|web|ads|pos
    metric: text('metric').notNull(), // followers|reach|sales|...
    value: real('value').notNull(),
    dimensions: jsonb('dimensions').default({}),
    capturedAt: timestamp('captured_at').defaultNow().notNull(),
  },
  (t) => ({
    byProject: index('metrics_project_idx').on(t.projectId, t.capturedAt),
  })
)

// ─────────────────────────────────────────────────────────────
// requests — solicitudes de chat por sección (flujo híbrido)
// pending → in_progress → needs_approval → done | rejected | error
// ─────────────────────────────────────────────────────────────
export const requests = pgTable(
  'requests',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    sectionKey: text('section_key').notNull(),
    agentKey: text('agent_key').notNull(),
    instruction: text('instruction').notNull(),
    status: text('status').notNull().default('pending'),
    result: jsonb('result'),
    createdBy: uuid('created_by'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (t) => ({
    byProject: index('requests_project_idx').on(t.projectId, t.createdAt),
  })
)

// ─────────────────────────────────────────────────────────────
// approvals — auditoría de aprobaciones de Nito/Francisco
// ─────────────────────────────────────────────────────────────
export const approvals = pgTable('approvals', {
  id: uuid('id').primaryKey().defaultRandom(),
  requestId: uuid('request_id')
    .notNull()
    .references(() => requests.id, { onDelete: 'cascade' }),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  status: text('status').notNull().default('pending'), // approved|rejected
  decidedBy: uuid('decided_by'),
  decisionReason: text('decision_reason'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  decidedAt: timestamp('decided_at'),
})

// ─────────────────────────────────────────────────────────────
// change_history — log auditable de cambios por proyecto
// ─────────────────────────────────────────────────────────────
export const changeHistory = pgTable(
  'change_history',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    sectionKey: text('section_key'),
    requestId: uuid('request_id').references(() => requests.id, {
      onDelete: 'set null',
    }),
    actor: text('actor').notNull(), // 'agent:diagnostico' | 'user:<uuid>'
    summary: text('summary').notNull(),
    detail: jsonb('detail').default({}),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (t) => ({
    byProject: index('change_history_project_idx').on(t.projectId, t.createdAt),
  })
)

// ─────────────────────────────────────────────────────────────
// agent_runs — estado en tiempo real de las tareas de los agentes
// ─────────────────────────────────────────────────────────────
export const agentRuns = pgTable('agent_runs', {
  id: uuid('id').primaryKey().defaultRandom(),
  requestId: uuid('request_id').references(() => requests.id, {
    onDelete: 'cascade',
  }),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  agentKey: text('agent_key').notNull(),
  status: text('status').notNull().default('pending'), // pending|running|done|error
  progress: integer('progress').default(0),
  logs: jsonb('logs').default([]),
  startedAt: timestamp('started_at'),
  finishedAt: timestamp('finished_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// ─────────────────────────────────────────────────────────────
// Tipos inferidos
// ─────────────────────────────────────────────────────────────
export type Project = typeof projects.$inferSelect
export type NewProject = typeof projects.$inferInsert
export type Locale = typeof locales.$inferSelect
export type ProjectSection = typeof projectSections.$inferSelect
export type Asset = typeof assets.$inferSelect
export type Metric = typeof metrics.$inferSelect
export type Request = typeof requests.$inferSelect
export type NewRequest = typeof requests.$inferInsert
export type Approval = typeof approvals.$inferSelect
export type ChangeHistory = typeof changeHistory.$inferSelect
export type AgentRun = typeof agentRuns.$inferSelect
