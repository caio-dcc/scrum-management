# Antigravity Gemini Agent Guidelines - CoWorker

## Core System Architecture & Guidelines

1. **System Identifier**: CoWorker (B2B White-Label Scrum Management Platform).
2. **Color Palette Enforcement**:
   - `Backgrounds & Hover states`: `#12171e`
   - `White / Text / Highlights`: `#E8ECEE`
   - `Support / Accent Color`: `#155D6D`
3. **Typography**:
   - Octin College / College / Graduate typography for headings and headers.
4. **Rendering Strategy**:
   - **Login Page**: High-performance **Server Component** for SEO indexation.
   - **App Layout**: Browser-rendered Client Components (`'use client'`) maintaining a fixed Mantine `AppShell` sidebar.
5. **Logged-in Routes**:
   - `/inicio` (Início)
   - `/equipes` (Equipes - fully editable white-label teams, multi-team membership)
   - `/processos` (Processos - versioned sprints finishing when tasks are complete)
   - `/calendario` (Calendário)
   - `/configuracoes` (Configurações - white label branding & rules)
   - `/relatorios` (Relatórios - Burndown and velocity analytics)
