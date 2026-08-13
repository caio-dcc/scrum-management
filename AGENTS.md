<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Antigravity Gemini Agent Guidelines - CoWorker

## Core System Architecture & Guidelines

1. **System Identifier**: CoWorker (Scrum Management Platform).
2. **Propósito Diferencial & Estética Cyberpunk**:
   - O propósito diferencial deste sistema é possuir uma **estética única para os usuários, no estilo Cyberpunk**, utilizando **efeitos neon, luzes glow e animações fluidas** (WebGL, shaders, micro-interações) para criar esse impacto imersivo.
3. **Color Palette Enforcement**:
   - `Backgrounds & Hover states`: `#12171e`
   - `White / Text / Highlights`: `#E8ECEE`
   - `Support / Accent Color`: `#155D6D`
4. **Typography**:
   - Octin College / College / Graduate typography for headings and headers.
5. **Rendering Strategy**:
   - **Login Page**: High-performance **Server Component** for SEO indexation.
   - **App Layout**: Browser-rendered Client Components (`'use client'`) maintaining a fixed Mantine `AppShell` sidebar.
6. **Logged-in Routes**:
   - `/inicio` (Início)
   - `/equipes` (Equipes - fully editable teams, multi-team membership)
   - `/processos` (Processos - versioned sprints finishing when tasks are complete)
   - `/calendario` (Calendário)
   - `/configuracoes` (Configurações - branding & rules)
   - `/relatorios` (Relatórios - Burndown and velocity analytics)

