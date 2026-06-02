# CLAUDE-MVP — "El Panel" · Guía operativa para agentes

Plataforma orquestadora multi-agente para una **agencia chilena de automatización + branding** que entra como **socio comercial** de cada empresa cliente. El Panel (estilo NotebookLM) deja a Nito y Francisco ver todo de cada cliente y modificar cualquier cosa por chat; detrás, 13 subagentes ejecutan la cadena de valor.

## Modelo de ejecución (híbrido v1)

- El **estado vive en Supabase**, NO en la memoria del agente. Antes de actuar, **lee el estado actual** (tabla `requests`, `project_sections`, `change_history`).
- El **chat por sección** del Panel crea filas en `requests` (`status: pending`). Un agente las toma, ejecuta y deja el resultado en `project_sections.content` con `status: needs_approval`. Nito/Francisco aprueban en el Panel.
- El runtime 100% autónomo server-side (Anthropic Agent SDK) es una fase posterior. Hoy, **Claude Code es el orquestador** que ejecuta a los subagentes en dev-time.

## Reglas duras (NO negociables)

1. **Secretos:** nunca hardcodear keys/tokens. Todo en `.env*` + `.env.example`. Nunca imprimir secretos en logs.
2. **Confirmación previa** ante toda acción destructiva, **deploy a producción**, **gasto en ads** o **publicación en cuentas de clientes**. Te detienes y preguntas.
3. **Legalidad/ToS:** nada de scraping que viole términos o la **Ley 19.628** (Chile). Solo APIs oficiales.
4. **Testing:** todo lo construido se verifica que funciona antes de marcarlo listo.
5. **Self-healing:** ante un error, diagnostica causa raíz, arréglalo, re-testea y reporta. No dejes nada a medias.
6. **No alucinar:** si falta info o credencial, pídela. No inventes datos, métricas ni resultados.
7. **Reversibilidad:** commits atómicos en inglés, mensajes claros.
8. **Idioma:** español de Chile de cara al cliente; inglés para código, commits y variables.

## Runbook del Orquestador (procesar una request)

1. Leer las `requests` con `status = 'pending'` del proyecto (ver `packages/db`).
2. Por cada una: marcar `agent_runs.status = 'running'`, enrutar al subagente según `agentKey` (mapa abajo).
3. El subagente produce el entregable y lo escribe en `project_sections.content` (JSON renderizable).
4. Marcar `requests.status = 'needs_approval'`, registrar en `change_history`.
5. Si la acción es sensible (deploy/ads/publicación) → **NO ejecutar**; dejar propuesta y pedir confirmación.
6. Reportar al usuario qué quedó listo y qué espera aprobación.

## Sección → Agente

| Sección | Agente (`agentKey`) |
|---|---|
| diagnostico | `diagnostico` |
| branding | `brand` (+ `visual`) |
| web | `frontend` (+ `web3d`) |
| metricas | `analytics` |
| campanas | `marketing` (+ `content`, `ads`) |
| dashboards | `analytics` |

## Roster

Ver `docs/agents.md`. Las definiciones ejecutables están en `.claude/agents/*.md`.

## Stack

Next.js 15 (App Router) · TS strict · Tailwind · shadcn/ui · Supabase (Auth+Postgres+Storage) · Drizzle · Vercel · n8n · Higgsfield · Google/Meta Ads · IG/TikTok.

## Estructura

`apps/panel` (web) · `packages/db` (esquema) · `packages/shared` (tipos) · `packages/integrations` (conectores) · `supabase/` · `docs/` · `.claude/agents` (subagentes).
