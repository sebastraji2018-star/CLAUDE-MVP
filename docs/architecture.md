# Arquitectura — El Panel

## Capas

1. **Panel (web)** — `apps/panel`. Next.js 15 App Router, TS strict, Tailwind, shadcn/ui, Supabase Auth (SSR cookies). Interfaz NotebookLM: multi-proyecto, navegable, con chat por sección.
2. **Agentes (dev-time)** — `.claude/agents/*.md`. 13 subagentes coordinados por un Orchestrator. Claude Code los ejecuta para producir entregables de cada cliente. Skills en `.claude/skills/`.
3. **Datos e integraciones** — Supabase (Postgres + Auth + Storage) vía `packages/db`. Conectores en `packages/integrations`.

## Flujo "chat por sección" (híbrido v1)

```
Usuario escribe en una sección del proyecto
  → INSERT en requests (status: pending, agentKey según sección)
  → INSERT en agent_runs (pending) + change_history
  → Orchestrator/agente lee la request, ejecuta vía .claude/agents
  → escribe el entregable en project_sections.content (+ assets)
  → status: needs_approval
  → el Panel renderiza el resultado
  → Nito/Francisco aprueban → done (+ change_history)
```

El estado vive en Supabase, no en la memoria del agente: persistente, auditable y recuperable.

## Modelo de datos

`projects` · `locales` · `project_sections` · `assets` · `metrics` · `requests` · `approvals` · `change_history` · `agent_runs`. Definición en `packages/db/src/schema.ts`.

## Decisiones

- **Monorepo npm workspaces** + `transpilePackages` para compartir TS sin build step.
- **Drizzle** como única fuente del esquema; migraciones generadas y aplicadas al Postgres de Supabase.
- **Modelo híbrido** de agentes: runtime autónomo server-side (Anthropic Agent SDK) se difiere a fase posterior; ver `docs/decisions/`.
