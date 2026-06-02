# Skills — skill → agente → estado

## A) Ya disponibles en el entorno (no requieren instalación)

Estas capacidades ya están activas como skills globales del entorno de Claude Code:

| Skill(s) | Agente(s) | Para qué |
|----------|-----------|----------|
| frontend-design, ui-styling, ui-ux-pro-max, nextjs-developer | visual, frontend, platform | Panel + webs de cliente |
| threejs-webgl, react-three-fiber, gsap-scrolltrigger / gsap-react / gsap-timeline, web3d-integration-patterns, 3d-asset-pipeline | web3d | Web 3D nivel Awwwards |
| supabase-js, vercel-developer, stripe-developer | devops, platform | DB/auth/deploy/pagos |
| market-* (audit, seo, competitors, brand, copy, ads, social, funnel, launch, landing, report, proposal) | diagnostico, brand, marketing, content, ads, analytics | Marketing end-to-end |
| brand, design, design-system | brand, visual | Identidad visual |
| clone-website, clone-study | frontend, web3d | Recrear referencias |
| deep-research | orchestrator, diagnostico | Research multi-fuente verificado |
| webapp-testing | qa | QA / self-healing |

## B) Repos de comunidad — VERIFICADOS (existen y activos al 2026-06)

Recomendados para instalar manualmente. Comandos verificados; revisa la descripción de cada repo antes de instalar (código de terceros).

| Repo / skill | Agente | Aporta | Comando | Verificado |
|--------------|--------|--------|---------|-----------|
| anthropics/skills (document-skills) | diagnostico, analytics | Reportes PDF/PPTX/DOCX/XLSX para cliente | `/plugin marketplace add anthropics/skills` → `/plugin install document-skills` | ✅ existe, activo (145k★) |
| freshtechbro/claudedesignskills (core-3d-animation) | web3d | Bundle 3D/animación (22 skills, nov-2025) | `/plugin marketplace add freshtechbro/claudedesignskills` → `/plugin install core-3d-animation` | ✅ existe, activo |
| vercel-labs/agent-skills (web-design-guidelines) | frontend | Auditoría de 100+ reglas a11y/perf/UX | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` | ✅ existe, oficial Vercel |
| coreyhaines31/marketingskills | marketing, content, ads, analytics | ~31 skills marketing (v2.3.0, may-2026) | `npx skills add coreyhaines31/marketingskills` | ✅ existe, activo (mayormente cubierto por `market-*`) |
| boraoztunc/skills (HyperFrames) | content | Creatividades en video (HTML→video) | `npx skills add boraoztunc/skills` | ✅ existe |

## Notas

- La capa B se **recomienda y deja documentada**; la instalación es una acción del usuario (o de Claude Code con confirmación), porque `/plugin` es interactivo y `npx skills add` ejecuta código de terceros.
- La mayoría de necesidades de marketing/diseño/3D **ya están cubiertas por la capa A**; la capa B agrega `document-skills` (reportes ofimáticos), `web-design-guidelines` (auditoría) y `HyperFrames` (video) que sí aportan sobre lo existente.
