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

| Repo / skill | Agente | Aporta | Comando | Estado |
|--------------|--------|--------|---------|--------|
| anthropics/skills (document-skills) | diagnostico, analytics | Reportes PDF/PPTX/DOCX/XLSX para cliente | `/plugin marketplace add anthropics/skills` | ✅ **ya disponible global** (pdf/docx/pptx/xlsx) — no se reinstala |
| vercel-labs/agent-skills (web-design-guidelines) | frontend | Auditoría de 100+ reglas a11y/perf/UX | (instalada por git clone) | ✅ **instalada** en `.claude/skills/web-design-guidelines` |
| boraoztunc/skills (hyperframes) | content | Creatividades en video (HTML→video) + cli + media | (instalada por git clone) | ✅ **instalada** en `.claude/skills/hyperframes{,-cli,-media}` |
| freshtechbro/claudedesignskills (core-3d-animation) | web3d | Bundle 3D/animación (22 skills) | `/plugin marketplace add freshtechbro/claudedesignskills` → `/plugin install core-3d-animation` | ⏳ existe/activo — **no instalada** (3D ya cubierto por skills globales) |
| coreyhaines31/marketingskills | marketing, content, ads, analytics | ~31 skills marketing (v2.3.0) | `npx skills add coreyhaines31/marketingskills` | ⏳ existe/activo — **no instalada** (cubierto por `market-*` global) |

## Notas

- Se instalaron **solo las que aportan sobre lo ya disponible**: `web-design-guidelines` y `hyperframes` (+cli/media), traídas por `git clone` transparente (no se ejecutó CLI de terceros).
- `document-skills` NO se instaló porque las skills ofimáticas (pdf/docx/pptx/xlsx) ya están disponibles globalmente.
- Los bundles 3D y marketing de comunidad quedan documentados pero **no instalados**: sus capacidades ya están cubiertas por las skills globales de la capa A.
