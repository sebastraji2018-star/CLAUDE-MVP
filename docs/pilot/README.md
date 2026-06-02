# Piloto — Más Lavanderías (lavandería)

Proyecto piloto para validar el flujo end-to-end del Panel: **diagnóstico → branding → web → staging**.

## Por qué este piloto
La agencia ya produjo una auditoría digital real de `maslavanderias.cl` (11 problemas identificados) y tiene material de competencia del rubro (Liucura, Master Matic, Mr Wash, Lavex). Es el caso ideal para sembrar el primer proyecto en el Panel con datos reales, no inventados.

## Estado del flujo

| Etapa | Estado | Bloqueo |
|-------|--------|---------|
| Diagnóstico | ✅ artefacto real (`00-diagnostico.md`) | — |
| Cargar en el Panel (`project_sections`) | ⛔ pendiente | **Supabase** (DATABASE_URL + claves) |
| Branding (brief) | 🟡 listo para ejecutar | requiere aprobar diagnóstico |
| Web 3D | 🟡 listo para ejecutar | requiere branding aprobado |
| Deploy a staging | ⛔ pendiente | **Vercel** (token) — y prod = confirmación |

## Fuente
Auditoría existente: `proyecto1/maslavanderias-audit.html`. Material de competencia: `proyecto1/lavanderias competencia/`. Las métricas de IG/TikTok requieren acceso vía API oficial (pendiente de credencial); no se inventan.
