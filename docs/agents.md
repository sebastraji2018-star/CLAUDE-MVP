# Roster de agentes

Definiciones ejecutables en `.claude/agents/*.md`. Coordinados por `orchestrator`.

| # | Agente | Rol | Modelo | Skills clave |
|---|--------|-----|--------|--------------|
| 1 | orchestrator | PM / enrutador, mantiene estado en Supabase | opus | sequential-thinking, deep-research |
| 2 | diagnostico | Análisis web/IG/TikTok/competencia | opus | market-audit, market-seo, market-competitors |
| 3 | brand | Naming, posicionamiento, tono, rebranding | opus | brand, market-brand, market-copy |
| 4 | visual | Logo, paleta, tipografía, dirección de arte | opus | design, design-system, frontend-design |
| 5 | frontend | Web Next.js/React, responsive, conversión | opus | nextjs-developer, frontend-design, ui-styling |
| 6 | web3d | Three.js, R3F, GSAP nivel Awwwards | opus | threejs-webgl, react-three-fiber, gsap-scrolltrigger |
| 7 | devops | Vercel, dominios, env, Supabase, CI | sonnet | vercel-developer, supabase-js |
| 8 | marketing | Estrategia de campañas, funnels, segmentación | opus | market-launch, market-funnel |
| 9 | content | Copy, guiones, creatividades (Higgsfield) | opus | market-social, market-copy |
| 10 | ads | Setup/optim. Google+Meta Ads | sonnet | market-ads, market-funnel |
| 11 | analytics | Métricas + dashboards por local | sonnet | market-report, market-landing |
| 12 | qa | Testing, self-healing, rollback | opus | webapp-testing |
| 13 | platform | Construye/mantiene el Panel mismo | opus | nextjs-developer, supabase-js |

## Protocolo

- **Inicio:** todo trabajo de proyecto empieza leyendo estado en Supabase vía `orchestrator`.
- **Handoff:** un agente delega con `> Pasando esto a [AGENTE] porque [razón]`.
- **Vetos:** brand veta identidad; web3d/frontend vetan UX/perf; qa veta entregas rotas; ads/devops fuerzan parada dura en gasto/deploy prod.
- **Gates de aprobación:** cada entregable queda `needs_approval` hasta el visto bueno de Nito/Francisco.
