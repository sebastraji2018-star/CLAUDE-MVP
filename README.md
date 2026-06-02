# CLAUDE-MVP — "El Panel"

Orquestador multi-agente para una agencia chilena de **automatización + branding** que entra como **socio comercial** de cada empresa cliente.

El Panel (estilo NotebookLM) permite a Nito y Francisco gestionar todos los proyectos, ver todo de cada cliente en un lugar (branding, web, métricas, campañas, dashboards) y modificar cualquier cosa **por chat**. Detrás trabaja un equipo de 13 subagentes especializados.

## Arquitectura (modelo híbrido)

- **Panel** — Next.js 15 (App Router) + TS + Tailwind + shadcn/ui (`apps/panel`).
- **Agentes** — subagentes de Claude Code versionados en `.claude/agents/` (dev-time). El runtime autónomo server-side llega en fase posterior.
- **Datos** — Supabase (Auth + Postgres + Storage) como única fuente de verdad (`packages/db`).

```
apps/panel            # El Panel (web)
packages/db           # Esquema Drizzle + cliente Postgres (@claude-mvp/db)
packages/shared       # Tipos y zod schemas compartidos (@claude-mvp/shared)
packages/integrations # Conectores externos + estado de credenciales
supabase/migrations   # Migraciones SQL
docs/                 # architecture, agents, skills, ADRs
.claude/agents        # Subagentes (Fase 2)
```

## Setup local

```bash
npm install
cp .env.example apps/panel/.env.local   # rellenar credenciales Supabase
cp .env.example packages/db/.env         # DATABASE_URL para Drizzle
npm run db:generate                      # generar migraciones
npm run db:push                          # aplicar al Postgres de Supabase
npm run dev                              # http://localhost:3000
```

Sin credenciales de Supabase el Panel igual levanta (muestra estados "pendiente"); las acciones que tocan datos requieren la DB configurada.

## Reglas duras

- Secretos solo en `.env*` (nunca en código ni logs).
- Deploy a prod / gasto en ads / publicación en cuentas de cliente → **confirmación humana explícita**.
- Solo APIs oficiales; respetar ToS y Ley 19.628 (Chile).

## Estado

**Fase 1 — Scaffold** en curso. Ver `docs/` y el plan de fases en el README de cada fase.
