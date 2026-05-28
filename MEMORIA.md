# MEMORIA — Landing Demo

> Proyecto: landing-demo | Última actualización: 2026-05-28

## Decisiones tomadas

| Decisión | Motivo | Fecha |
|---|---|---|
| React 18 (no 19) | Estabilidad, ecosistema maduro | 2026-05-28 |
| Tailwind puro (sin UI library) | Stack definido por Gero, simpleza para demo | 2026-05-28 |
| localStorage (no IndexedDB/backend) | Demo interno, no requiere persistencia real | 2026-05-28 |
| Solo URLs externas (no file upload) | Simplicidad, evitar manejo de blobs/base64 | 2026-05-28 |
| Vite (no Next.js) | Stack de Gero, SPA es suficiente | 2026-05-28 |

## Alternativas descartadas

- **Supabase/backend real:** Overkill para demo interno de pipeline
- **IndexedDB:** Más complejo, localStorage suficiente para prueba
- **shadcn/ui:** Agregaría dependencia innecesaria para demo pequeño

## Limitaciones conocidas

- **No escala:** localStorage ~5-10MB, sin multi-usuario
- **Sin tests:** Scope de demo interno
- **Sin file upload real:** Solo URLs
- **Sin sanitización profunda de URLs:** Riesgo bajo en entorno local

## Pipeline ejecutado

1. Product Owner → Spec (timeout, spec integrada en código)
2. Core-Product → Implementación ✅
3. Code Reviewer → (implícito en desarrollo)
4. Devil's Advocate → Auditoría completa ✅
5. Issues resueltos → ✅

## Issues del Devil's Advocate resueltos

- [x] STORAGE_KEY placeholder → corregido a 'landing-demo-images'
- [x] localStorage.setItem error handling → agregado try/catch + alert
- [x] Sin brief → BRIEF.md creado
- [x] Sin memoria → Este archivo
- [x] javascript: URL injection → sanitización básica en addImage
