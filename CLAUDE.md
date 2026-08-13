# CoWorker - Scrum B2B White-Label Platform

## Architectural & Design Directives

1. **System Name**: CoWorker (B2B White-label Scrum Management System).
2. **Client vs. Server Component Boundaries**:
   - **Login Screen (`/login` or home page `/`)**: Must be loaded as a **Server Component** focused on maximum SEO performance, meta tags, and fast server rendering.
   - **Logged-in Layout Components**: All layout components inside the app shell MUST be **Browser Rendering / Client Components (`'use client'`)**.
3. **Mantine AppShell Architecture**:
   - Logged-in view uses Mantine `AppShell` with a fixed client-rendered sidebar (`AppShell.Navbar`).
   - `AppShell.Main` renders the active route view (`/inicio`, `/equipes`, `/processos`, `/calendario`, `/configuracoes`, `/relatorios`).
4. **Color Palette Tokens**:
   - `Backgrounds & Hover States`: `#12171e`
   - `Light Text, Fonts & Highlights`: `#E8ECEE`
   - `Support & Accent Styling`: `#155D6D`
   - `Card & Drawer Surfaces`: `#182029` / `#161e27`
5. **Global Typography**:
   - Primary Font: `College` / `Octin College` (or imported `Graduate` fallback from Google Fonts with serif/sans college fallback styling).
6. **Routes Structure (Logged-In)**:
   - `/inicio` - Overview / Dashboard of active sprints, my tasks, status.
   - `/equipes` - Fully dynamic & editable B2B team management (white-label dynamic categories, custom team names, multi-team membership per participant).
   - `/processos` - Versioned Scrum processes / sprints that conclude lifecycle automatically when child tasks are completed.
   - `/calendario` - Interactive release & sprint calendar.
   - `/configuracoes` - White-label branding options (custom logo, corporate colors, workspace name) & profile.
   - `/relatorios` - Visual Scrum metrics (Burndown charts, velocity, task distribution).
7. **Propósito Diferencial & Estética Cyberpunk**:
   - O grande propósito e diferencial deste sistema é possuir uma **estética Cyberpunk única para os usuários**, com utilização proeminente de **detalhes neon, luzes glow e animações fluidas** (shaders WebGL, micro-animações e efeitos visuais imersivos).
