'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type BgMode = 'dark' | 'white' | 'black' | 'custom';
export type Language = 'pt' | 'en' | 'es';

export const TRANSLATIONS = {
  pt: {
    // Navigation
    inicio: 'Início',
    equipes: 'Equipes',
    projetos: 'Projetos',
    calendario: 'Calendário',
    configuracoes: 'Configurações',
    relatorios: 'Relatórios',
    logout: 'Sair do Sistema',

    // Flags for Language Dropdown (Flag on Left)
    lang_pt: '🇧🇷 Português (Brasil)',
    lang_en: '🇺🇸 English (USA)',
    lang_es: '🇪🇸 Español (España)',

    // Actions & Common Buttons
    save_button: 'Salvar Alterações',
    saved_success: 'Salvo com Sucesso!',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Fechar',
    create: 'Criar',
    edit: 'Editar',
    delete: 'Excluir',
    view: 'Ver',
    comment: 'Comentar',
    comments: 'Comentários',
    add_task: 'Adicionar Tarefa',
    new_task: 'Nova Tarefa',
    new_corrida: 'Nova Corrida',
    new_team: 'Criar Nova Equipe',
    new_participant: 'Novo Participante',
    export_pdf: 'Exportar Relatório PDF',

    // Statuses
    to_do: 'A Fazer',
    in_progress: 'Em Progresso',
    review: 'Revisão',
    completed: 'Concluído',

    // Projects Page
    select_project_badge: 'SELETOR DE PROJETO',
    admin_auth_active: 'AUTORIZAÇÃO ADMIN ATIVA',
    projects_title: 'Projetos & Corridas Scrum',
    choose_project: 'Escolha o Projeto:',
    select_project_placeholder: 'Selecione o Projeto...',
    target_date: 'DATA META',
    participants: 'Participantes:',
    completed_pct: 'Concluído',
    tasks_list: 'Lista de Tarefas da Corrida',
    associated: 'Associado',
    day: 'Dia',

    // Inicio / Dashboard Page
    scrum_panel: 'PAINEL SCRUM',
    welcome_message: 'Bem-vindo ao CoWorker, Carlos!',
    welcome_sub: 'Resumo geral da sua sprint ativa e visão geral das equipes.',
    active_sprint: 'Sprint Ativa',
    days_remaining: 'dias restantes',
    completed_tasks: 'Tarefas Concluídas',
    progress: 'de progresso',
    avg_velocity: 'Velocidade Média',
    active_teams: 'Equipes Ativas',
    sprint_progress_title: 'Progresso da Sprint v1.4.0 (Ciclo de Versão)',
    in_progress_badge: 'EM ANDAMENTO',
    sprint_auto_finish_sub: 'A versão será concluída assim que as tarefas restantes forem marcadas como concluídas.',
    my_assigned_tasks: 'Minhas Tarefas Atribuídas',
    assigned_sub: 'Acompanhamento de entregas diretas dos seus projetos',
    view_all_board: 'Ver todas no quadro',

    // Equipes Page
    flexible_org: 'ORGANIZAÇÃO FLEXÍVEL',
    multi_team_sub: 'Múltiplas Equipes por Participante',
    teams_mgmt_title: 'Gestão de Equipes & Participantes',
    teams_mgmt_sub: 'Crie, renomeie e especifique categorias customizáveis para cada equipe do seu ecossistema.',
    search_teams_placeholder: 'Buscar por nome da equipe ou descrição...',
    filter_category: 'Filtrar por Categoria:',
    all_categories: 'Todas as Categorias',
    teams_tab: 'Equipes',
    participants_tab: 'Participantes & Atribuições',

    // Calendario Page
    delivery_schedule: 'CRONOGRAMA DE ENTREGAS',
    calendar_title: 'Calendário de Sprints & Releases',
    calendar_sub: 'Visualização temporal de marcos, término de versões e revisões de equipe.',
    all_teams: 'Todas as Equipes',

    // Relatorios Page
    analytics_badge: 'ANALYTICS & METRICAS SCRUM',
    reports_title: 'Relatórios de Performance & Burndown',
    reports_sub: 'Métricas visuais de capacidade, gráfico de velocidade por sprint e distribuição de carga das equipes.',
    on_time_rate: 'Taxa de Conclusão no Prazo',
    total_delivered: 'Total de Tarefas Entregues',
    burndown_title: 'Gráfico de Burndown da Sprint 24 (Ideal vs Real)',
    team_distribution_title: 'Distribuição de Tarefas por Equipe',
    velocity_history_title: 'Histórico de Velocidade (Pontos por Sprint)',

    // Configuracoes Page
    config_badge: 'CONFIGURAÇÕES DE SISTEMA',
    config_title: 'Preferências & Personalização Global',
    config_subtitle: 'Personalize a cor neon de apoio, plano de fundo contínuo (Barra de Navegação + Conteúdo) e regras Scrum.',
    bg_section_title: '1. Plano de Fundo Global (Conecta Navegação e Painel Principal)',
    bg_section_desc: 'Escolha o fundo contínuo que conecta a barra de navegação e o painel principal do sistema ou faça upload de um papel de parede personalizado:',
    dark_mode: 'Escuro Padrão',
    white_mode: 'Branco da Paleta',
    black_mode: 'Preto Absoluto',
    custom_mode: 'Papel de Parede Personalizado',
    neon_section_title: '2. Personalização da Cor Global Neon',
    org_name_label: 'Nome da Organização B2B',
    language_label: 'Idioma do Sistema (Internacionalização)',
    scrum_rules_tab: 'Reglas do Scrum & Segurança',
    whitelabel_tab: 'Personalização & Marca Neon Global',
    profile_tab: 'Perfil & Conta',

    // Modals
    task_details_modal: 'Especificações & Detalhes da Tarefa',
    task_title_label: 'Título da Tarefa',
    assignee_label: 'Associado / Responsável',
    due_date_label: 'Data Alvo / Entrega',
    description_label: 'Descrição da Tarefa',
    status_label: 'Status da Tarefa',
    admin_password_label: 'Senha de Administrador (Demo: 123456)',
    admin_auth_title: 'Confirmação de Segurança de Administrador',
    add_comment_placeholder: 'Escreva um comentário...',
    post_comment: 'Enviar Comentário',

    // Calendar & Relatorios Specifics
    month_august: 'Agosto 2026',
    release_badge: 'Release',
    version_end_badge: 'Encerramento de Versão',
    review_badge: 'Revisão',
    planning_badge: 'Planejamento',
    today: 'HOJE',
    ideal_burn_line: 'Linha Ideal de Queima',
    actual_team_execution: 'Execução Real da Equipe',
    tasks_count: 'tarefas',
    avg_velocity_sub: '↑ +8.5% comparado ao trimestre anterior',
    on_time_target: 'Meta de 90% superada',
    consolidated_sprints: 'Em 5 sprints consolidadas',
    sprint_current: 'Sprint 24 (Atual)',

    // Equipes Page Specifics
    team_members: 'Membros da Equipe',
    manage_members: 'Gerenciar Membros',
    participants_matrix: 'Matriz de Participantes (Multi-Equipes)',
    participants_matrix_sub: 'Cada participante pode ser associado a uma ou mais equipes simultaneamente.',
    allocated_teams: 'Equipes alocadas:',
    no_team: 'Sem equipe',
    edit_team: 'Editar Equipe',
    create_team: 'Criar Nova Equipe',
    team_name_label: 'Nome da Equipe',
    team_category_label: 'Categoria da Equipe',
    team_desc_label: 'Descrição do Foco da Equipe',
    assign_members_label: 'Atribuir Participantes (Multi-Equipe)',
    save_team: 'Salvar Equipe',
    register_participant: 'Cadastrar Novo Participante',
    full_name_label: 'Nome Completo',
    email_label: 'E-mail',
    scrum_role_label: 'Papel / Cargo Scrum',
    register_button: 'Cadastrar Participante',

    // Modals Specifics (Projetos & Tasks)
    create_corrida_title: 'Criar Nova Corrida / Sprint',
    corrida_name_label: 'Nome da Corrida / Sprint',
    corrida_name_placeholder: 'Ex: Corrida #2 - APIs & Multi-Tenancy',
    target_version_label: 'Versão Alvo',
    target_version_placeholder: 'Ex: v1.5.0',
    target_date_placeholder: 'Ex: 30/08/2026',
    create_corrida_button: 'Criar Corrida',

    add_task_title: 'Adicionar Nova Tarefa à Corrida',
    task_title_placeholder: 'Ex: Refatorar barramento de dados',
    assignee_responsible_label: 'Associado Responsável',
    due_date_task_label: 'Dia / Data Meta',
    due_date_placeholder: 'Ex: 20/08/2026',
    initial_status_label: 'Status Inicial',
    task_desc_placeholder: 'Detalhes adicionais...',

    task_comments_title: 'Comentários da Tarefa',
    no_comments_yet: 'Nenhum comentário ainda. Seja o primeiro a comentar!',
    send_comment: 'Enviar',

    admin_auth_modal_title: 'Autorização de Administrador Necessária',
    protected_action_title: 'Ação Protegida',
    protected_action_desc: 'Esta operação requer confirmação e senha de administrador.',
    admin_password_placeholder: 'Digite a senha de autorização (Demo: 123456)',
    confirm_auth_button: 'Confirmar Autorização',

    edit_task_title: 'Editar Tarefa',
    multi_assignees_label: 'Associados Responsáveis (Multi-Associados)',
    select_assignees_placeholder: 'Selecione os associados...',

    task_specs_title: 'ESPECIFICAÇÕES & DETALHES DA TAREFA',
    project_label: 'Projeto',
    corrida_label: 'Corrida',
    full_description_label: 'Descrição Completa da Tarefa:',
    no_description: 'Nenhuma descrição fornecida.',
    comments_history_label: 'Comentários & Histórico',
    no_comments_registered: 'Nenhum comentário cadastrado ainda.',
    close_details: 'Fechar Detalhes',

    // Inicio & Table headers
    start_label: 'Início',
    target_label: 'Meta',
    forecast_label: 'Previsão',
    team: 'Equipe',
    priority: 'Prioridade',
    status: 'Status',

    // Configuracoes Page Specifics
    language_desc: 'Selecione o idioma da interface em tempo real',
    neon_color_label: 'Cor Global do Layout & Brilho Neon',
    neon_color_desc: 'Altera em tempo real a cor de todos os detalhes, botões, badges, barras e navegação do sistema',
    preset_colors_title: '10 Paletas Neon Vibrantes (Clique para aplicar no sistema todo):',
    governance_title: 'Autorização & Governança de Tarefas',
    require_admin_auth_label: 'Exigir Autorização e Confirmação de Administrador para Editar e Excluir Tarefas',
    require_admin_auth_desc: 'Quando ativado, qualquer tentativa de alterar ou remover uma tarefa em um projeto exigirá senha/aprovação de administrador.',
    auto_finish_label: 'Encerramento Automático de Corridas/Versões',
    auto_finish_desc: 'Conclui o ciclo de vida da corrida/versão assim que a última tarefa é finalizada.',
    allow_multi_team_label: 'Permitir Participantes (Associados) em Múltiplas Equipes',
    allow_multi_team_desc: 'Permite que o mesmo associado seja vinculado a múltiplos projetos e equipes.',
    sprint_duration_label: 'Duração Padrão das Sprints / Corridas',
    display_name_label: 'Nome Exibido',
    access_email_label: 'E-mail de Acesso',

    // Detailed Modal Informative Fields
    effort_estimate_label: 'Estimativa & Story Points',
    priority_level_label: 'Nível de Prioridade',
    scrum_checklist_label: 'Critérios de Aceite & Checklist Scrum',
    audit_history_label: 'Linha do Tempo & Histórico',
    created_at_label: 'Criado em',
    created_by_label: 'por',
    right_click_tip: 'Dica: Clique com o botão direito em qualquer tarefa para abrir suas especificações completas, critérios de aceite e comentários.',
    change_photo: 'Alterar Foto',
    remove_photo: 'Remover Foto',
    photo_uploaded_success: 'Foto de perfil atualizada e salva no navegador!',
  },
  en: {
    // Navigation
    inicio: 'Home',
    equipes: 'Teams',
    projetos: 'Projects',
    calendario: 'Calendar',
    configuracoes: 'Settings',
    relatorios: 'Reports',
    logout: 'Sign Out',

    // Flags for Language Dropdown (Flag on Left)
    lang_pt: '🇧🇷 Português (Brasil)',
    lang_en: '🇺🇸 English (USA)',
    lang_es: '🇪🇸 Español (España)',

    // Actions & Common Buttons
    save_button: 'Save Changes',
    saved_success: 'Saved Successfully!',
    cancel: 'Cancel',
    confirm: 'Confirm',
    close: 'Close',
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    comment: 'Comment',
    comments: 'Comments',
    add_task: 'Add Task',
    new_task: 'New Task',
    new_corrida: 'New Sprint',
    new_team: 'Create New Team',
    new_participant: 'New Member',
    export_pdf: 'Export PDF Report',

    // Statuses
    to_do: 'To Do',
    in_progress: 'In Progress',
    review: 'In Review',
    completed: 'Completed',

    // Projects Page
    select_project_badge: 'PROJECT SELECTOR',
    admin_auth_active: 'ADMIN AUTH ACTIVE',
    projects_title: 'Projects & Scrum Sprints',
    choose_project: 'Select Project:',
    select_project_placeholder: 'Select Project...',
    target_date: 'TARGET DATE',
    participants: 'Members:',
    completed_pct: 'Completed',
    tasks_list: 'Sprint Task Backlog',
    associated: 'Assignee',
    day: 'Due',

    // Inicio / Dashboard Page
    scrum_panel: 'SCRUM DASHBOARD',
    welcome_message: 'Welcome to CoWorker, Carlos!',
    welcome_sub: 'General overview of active sprint and team progress.',
    active_sprint: 'Active Sprint',
    days_remaining: 'days remaining',
    completed_tasks: 'Completed Tasks',
    progress: 'progress',
    avg_velocity: 'Average Velocity',
    active_teams: 'Active Teams',
    sprint_progress_title: 'Sprint Progress v1.4.0 (Release Cycle)',
    in_progress_badge: 'IN PROGRESS',
    sprint_auto_finish_sub: 'The release will finish automatically once all remaining tasks are marked completed.',
    my_assigned_tasks: 'My Assigned Tasks',
    assigned_sub: 'Direct delivery tracking across your projects',
    view_all_board: 'View all on board',

    // Equipes Page
    flexible_org: 'FLEXIBLE ORGANIZATION',
    multi_team_sub: 'Multiple Teams per Member',
    teams_mgmt_title: 'Teams & Members Management',
    teams_mgmt_sub: 'Create, rename, and set customizable categories for each team in your ecosystem.',
    search_teams_placeholder: 'Search team name or description...',
    filter_category: 'Filter by Category:',
    all_categories: 'All Categories',
    teams_tab: 'Teams',
    participants_tab: 'Members & Assignments',

    // Calendario Page
    delivery_schedule: 'DELIVERY SCHEDULE',
    calendar_title: 'Sprints & Releases Calendar',
    calendar_sub: 'Timeline view of milestones, release completions, and team reviews.',
    all_teams: 'All Teams',

    // Relatorios Page
    analytics_badge: 'SCRUM ANALYTICS & METRICS',
    reports_title: 'Performance & Burndown Reports',
    reports_sub: 'Visual capacity metrics, velocity per sprint chart, and team workload distribution.',
    on_time_rate: 'On-Time Delivery Rate',
    total_delivered: 'Total Delivered Tasks',
    burndown_title: 'Sprint 24 Burndown Chart (Ideal vs Actual)',
    team_distribution_title: 'Task Distribution by Team',
    velocity_history_title: 'Velocity History (Points per Sprint)',

    // Configuracoes Page
    config_badge: 'SYSTEM SETTINGS',
    config_title: 'Global Preferences & Customization',
    config_subtitle: 'Customize support neon color, seamless background (Navigation Bar + Content), and Scrum rules.',
    bg_section_title: '1. Global Background (Connects Navigation and Main Panel)',
    bg_section_desc: 'Choose the continuous background connecting the navigation bar and the main system panel or upload a custom wallpaper:',
    dark_mode: 'Default Dark',
    white_mode: 'Palette White',
    black_mode: 'Absolute Black',
    custom_mode: 'Custom Wallpaper',
    neon_section_title: '2. Global Neon Color Customization',
    org_name_label: 'B2B Organization Name',
    language_label: 'System Language (Internationalization)',
    scrum_rules_tab: 'Scrum Rules & Security',
    whitelabel_tab: 'Global Neon Branding & Themes',
    profile_tab: 'Profile & Account',

    // Modals
    task_details_modal: 'Task Specifications & Details',
    task_title_label: 'Task Title',
    assignee_label: 'Assignee / Member',
    due_date_label: 'Target Due Date',
    description_label: 'Task Description',
    status_label: 'Task Status',
    admin_password_label: 'Admin Password (Demo: 123456)',
    admin_auth_title: 'Admin Security Confirmation',
    add_comment_placeholder: 'Write a comment...',
    post_comment: 'Post Comment',

    // Calendar & Relatorios Specifics
    month_august: 'August 2026',
    release_badge: 'Release',
    version_end_badge: 'Release Completion',
    review_badge: 'Review',
    planning_badge: 'Planning',
    today: 'TODAY',
    ideal_burn_line: 'Ideal Burn Line',
    actual_team_execution: 'Actual Team Execution',
    tasks_count: 'tasks',
    avg_velocity_sub: '↑ +8.5% compared to previous quarter',
    on_time_target: '90% target exceeded',
    consolidated_sprints: 'Across 5 consolidated sprints',
    sprint_current: 'Sprint 24 (Current)',

    // Equipes Page Specifics
    team_members: 'Team Members',
    manage_members: 'Manage Members',
    participants_matrix: 'Members Matrix (Multi-Team)',
    participants_matrix_sub: 'Each member can be assigned to one or more teams simultaneously.',
    allocated_teams: 'Assigned Teams:',
    no_team: 'No Team',
    edit_team: 'Edit Team',
    create_team: 'Create New Team',
    team_name_label: 'Team Name',
    team_category_label: 'Team Category',
    team_desc_label: 'Team Focus Description',
    assign_members_label: 'Assign Members (Multi-Team)',
    save_team: 'Save Team',
    register_participant: 'Register New Member',
    full_name_label: 'Full Name',
    email_label: 'Email',
    scrum_role_label: 'Scrum Role / Title',
    register_button: 'Register Member',

    // Modals Specifics (Projetos & Tasks)
    create_corrida_title: 'Create New Sprint / Run',
    corrida_name_label: 'Sprint / Run Name',
    corrida_name_placeholder: 'Ex: Sprint #2 - APIs & Multi-Tenancy',
    target_version_label: 'Target Version',
    target_version_placeholder: 'Ex: v1.5.0',
    target_date_placeholder: 'Ex: 08/30/2026',
    create_corrida_button: 'Create Sprint',

    add_task_title: 'Add New Task to Sprint',
    task_title_placeholder: 'Ex: Refactor data bus',
    assignee_responsible_label: 'Assignee / Responsible',
    due_date_task_label: 'Due Date / Target Day',
    due_date_placeholder: 'Ex: 08/20/2026',
    initial_status_label: 'Initial Status',
    task_desc_placeholder: 'Additional details...',

    task_comments_title: 'Task Comments',
    no_comments_yet: 'No comments yet. Be the first to comment!',
    send_comment: 'Send',

    admin_auth_modal_title: 'Administrator Authorization Required',
    protected_action_title: 'Protected Action',
    protected_action_desc: 'This operation requires administrator confirmation and password.',
    admin_password_placeholder: 'Enter authorization password (Demo: 123456)',
    confirm_auth_button: 'Confirm Authorization',

    edit_task_title: 'Edit Task',
    multi_assignees_label: 'Assigned Members (Multi-Member)',
    select_assignees_placeholder: 'Select members...',

    task_specs_title: 'TASK SPECIFICATIONS & DETAILS',
    project_label: 'Project',
    corrida_label: 'Sprint',
    full_description_label: 'Full Task Description:',
    no_description: 'No description provided.',
    comments_history_label: 'Comments & History',
    no_comments_registered: 'No comments registered yet.',
    close_details: 'Close Details',

    // Inicio & Table headers
    start_label: 'Start',
    target_label: 'Target',
    forecast_label: 'Forecast',
    team: 'Team',
    priority: 'Priority',
    status: 'Status',

    // Configuracoes Page Specifics
    language_desc: 'Select system interface language in real-time',
    neon_color_label: 'Global Layout Color & Neon Glow',
    neon_color_desc: 'Changes in real-time the color of all details, buttons, badges, bars and navigation',
    preset_colors_title: '10 Vibrant Neon Palettes (Click to apply globally):',
    governance_title: 'Task Authorization & Governance',
    require_admin_auth_label: 'Require Admin Authorization & Confirmation to Edit and Delete Tasks',
    require_admin_auth_desc: 'When enabled, any attempt to edit or remove a task will require administrator password/approval.',
    auto_finish_label: 'Automatic Sprint / Version Completion',
    auto_finish_desc: 'Completes the sprint / version lifecycle as soon as the last task is finished.',
    allow_multi_team_label: 'Allow Members in Multiple Teams',
    allow_multi_team_desc: 'Allows the same member to be assigned to multiple projects and teams.',
    sprint_duration_label: 'Default Sprint / Run Duration',
    display_name_label: 'Display Name',
    access_email_label: 'Access Email',

    // Detailed Modal Informative Fields
    effort_estimate_label: 'Effort Estimate & Story Points',
    priority_level_label: 'Priority Level',
    scrum_checklist_label: 'Acceptance Criteria & Scrum Checklist',
    audit_history_label: 'Timeline & History',
    created_at_label: 'Created at',
    created_by_label: 'by',
    right_click_tip: 'Tip: Right-click any task card to open full specifications, acceptance criteria, and comments.',
    change_photo: 'Change Photo',
    remove_photo: 'Remove Photo',
    photo_uploaded_success: 'Profile photo updated and saved in browser!',
  },
  es: {
    // Navigation
    inicio: 'Inicio',
    equipes: 'Equipos',
    projetos: 'Proyectos',
    calendario: 'Calendario',
    configuracoes: 'Configuraciones',
    relatorios: 'Informes',
    logout: 'Cerrar Sesión',

    // Flags for Language Dropdown (Flag on Left)
    lang_pt: '🇧🇷 Português (Brasil)',
    lang_en: '🇺🇸 English (USA)',
    lang_es: '🇪🇸 Español (España)',

    // Actions & Common Buttons
    save_button: 'Guardar Cambios',
    saved_success: '¡Guardado con Éxito!',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Cerrar',
    create: 'Crear',
    edit: 'Editar',
    delete: 'Eliminar',
    view: 'Ver',
    comment: 'Comentar',
    comments: 'Comentarios',
    add_task: 'Añadir Tarea',
    new_task: 'Nueva Tarea',
    new_corrida: 'Nueva Sprint',
    new_team: 'Crear Nuevo Equipo',
    new_participant: 'Nuevo Miembro',
    export_pdf: 'Exportar Informe PDF',

    // Statuses
    to_do: 'Por Hacer',
    in_progress: 'En Progreso',
    review: 'En Revisión',
    completed: 'Completado',

    // Projects Page
    select_project_badge: 'SELECTOR DE PROYECTO',
    admin_auth_active: 'AUTORIZACIÓN ADMIN ACTIVA',
    projects_title: 'Proyectos y Sprints Scrum',
    choose_project: 'Elija el Proyecto:',
    select_project_placeholder: 'Seleccione el Proyecto...',
    target_date: 'FECHA META',
    participants: 'Participantes:',
    completed_pct: 'Completado',
    tasks_list: 'Lista de Tareas del Sprint',
    associated: 'Asignado',
    day: 'Día',

    // Inicio / Dashboard Page
    scrum_panel: 'PANEL SCRUM',
    welcome_message: '¡Bienvenido a CoWorker, Carlos!',
    welcome_sub: 'Resumen general de su sprint activa y visión general de equipos.',
    active_sprint: 'Sprint Activa',
    days_remaining: 'días restantes',
    completed_tasks: 'Tareas Completadas',
    progress: 'de progreso',
    avg_velocity: 'Velocidad Media',
    active_teams: 'Equipos Activos',
    sprint_progress_title: 'Progreso del Sprint v1.4.0 (Ciclo de Versión)',
    in_progress_badge: 'EN PROGRESO',
    sprint_auto_finish_sub: 'La versión se completará tan pronto como se marquen como completadas las tareas restantes.',
    my_assigned_tasks: 'Mis Tareas Asignadas',
    assigned_sub: 'Seguimiento de entregas directas de sus proyectos',
    view_all_board: 'Ver todas en el tablero',

    // Equipes Page
    flexible_org: 'ORGANIZACIÓN FLEXIBLE',
    multi_team_sub: 'Múltiples Equipos por Participante',
    teams_mgmt_title: 'Gestión de Equipos y Miembros',
    teams_mgmt_sub: 'Cree, renombre y especifique categorías personalizables para cada equipo de su ecosistema.',
    search_teams_placeholder: 'Buscar por nombre de equipo o descripción...',
    filter_category: 'Filtrar por Categoría:',
    all_categories: 'Todas las Categorías',
    teams_tab: 'Equipos',
    participants_tab: 'Miembros y Asignaciones',

    // Calendario Page
    delivery_schedule: 'CRONOGRAMA DE ENTREGAS',
    calendar_title: 'Calendario de Sprints y Releases',
    calendar_sub: 'Visualización temporal de hitos, finalización de versiones y revisiones de equipo.',
    all_teams: 'Todos los Equipos',

    // Relatorios Page
    analytics_badge: 'ANALYTICS Y MÉTRICAS SCRUM',
    reports_title: 'Informes de Rendimiento y Burndown',
    reports_sub: 'Métricas visuales de capacidad, gráfico de velocidad por sprint y distribución de carga de equipos.',
    on_time_rate: 'Tasa de Entrega a Tiempo',
    total_delivered: 'Total de Tareas Entregadas',
    burndown_title: 'Gráfico de Burndown del Sprint 24 (Ideal vs Real)',
    team_distribution_title: 'Distribución de Tareas por Equipo',
    velocity_history_title: 'Historial de Velocidad (Puntos por Sprint)',

    // Configuracoes Page
    config_badge: 'CONFIGURACIÓN DEL SISTEMA',
    config_title: 'Preferencias y Personalización Global',
    config_subtitle: 'Personalice el color neón de soporte, fondo continuo (Barra de Navegación + Contenido) y reglas Scrum.',
    bg_section_title: '1. Fondo Global (Conecta Navegación y Panel Principal)',
    bg_section_desc: 'Elija el fondo continuo que conecta la barra de navegación y el panel principal del sistema o suba un fondo de pantalla personalizado:',
    dark_mode: 'Oscuro Predeterminado',
    white_mode: 'Blanco de Paleta',
    black_mode: 'Negro Absoluto',
    custom_mode: 'Fondo Personalizado',
    neon_section_title: '2. Personalización del Color Neón Global',
    org_name_label: 'Nombre de la Organización B2B',
    language_label: 'Idioma del Sistema (Internacionalización)',
    scrum_rules_tab: 'Reglas Scrum y Seguridad',
    whitelabel_tab: 'Personalización y Marca Neón Global',
    profile_tab: 'Perfil y Cuenta',

    // Modals
    task_details_modal: 'Especificaciones y Detalles de la Tarea',
    task_title_label: 'Título de la Tarea',
    assignee_label: 'Asignado / Miembro',
    due_date_label: 'Fecha Meta / Entrega',
    description_label: 'Descripción de la Tarea',
    status_label: 'Estado de la Tarea',
    admin_password_label: 'Contraseña de Administrador (Demo: 123456)',
    admin_auth_title: 'Confirmación de Seguridad de Administrador',
    add_comment_placeholder: 'Escriba un comentario...',
    post_comment: 'Enviar Comentario',

    // Calendar & Relatorios Specifics
    month_august: 'Agosto 2026',
    release_badge: 'Release',
    version_end_badge: 'Finalización de Versión',
    review_badge: 'Revisión',
    planning_badge: 'Planificación',
    today: 'HOY',
    ideal_burn_line: 'Línea Ideal de Burndown',
    actual_team_execution: 'Ejecución Real del Equipo',
    tasks_count: 'tareas',
    avg_velocity_sub: '↑ +8.5% en comparación con el trimestre anterior',
    on_time_target: 'Meta del 90% superada',
    consolidated_sprints: 'En 5 sprints consolidados',
    sprint_current: 'Sprint 24 (Actual)',

    // Equipes Page Specifics
    team_members: 'Miembros del Equipo',
    manage_members: 'Gestionar Miembros',
    participants_matrix: 'Matriz de Miembros (Multi-Equipo)',
    participants_matrix_sub: 'Cada miembro puede estar asignado a uno o más equipos simultáneamente.',
    allocated_teams: 'Equipos Asignados:',
    no_team: 'Sin Equipo',
    edit_team: 'Editar Equipo',
    create_team: 'Crear Nuevo Equipo',
    team_name_label: 'Nombre del Equipo',
    team_category_label: 'Categoría del Equipo',
    team_desc_label: 'Descripción del Enfoque del Equipo',
    assign_members_label: 'Asignar Miembros (Multi-Equipo)',
    save_team: 'Guardar Equipo',
    register_participant: 'Registrar Nuevo Miembro',
    full_name_label: 'Nombre Completo',
    email_label: 'Correo Electrónico',
    scrum_role_label: 'Rol / Cargo Scrum',
    register_button: 'Registrar Miembro',

    // Modals Specifics (Projetos & Tasks)
    create_corrida_title: 'Crear Nueva Sprint / Carrera',
    corrida_name_label: 'Nombre de Sprint / Carrera',
    corrida_name_placeholder: 'Ej: Sprint #2 - APIs y Multi-Tenancy',
    target_version_label: 'Versión Meta',
    target_version_placeholder: 'Ej: v1.5.0',
    target_date_placeholder: 'Ej: 30/08/2026',
    create_corrida_button: 'Crear Sprint',

    add_task_title: 'Añadir Nueva Tarea a la Sprint',
    task_title_placeholder: 'Ej: Refactorizar bus de datos',
    assignee_responsible_label: 'Asignado / Responsable',
    due_date_task_label: 'Fecha Meta / Día',
    due_date_placeholder: 'Ej: 20/08/2026',
    initial_status_label: 'Estado Inicial',
    task_desc_placeholder: 'Detalles adicionales...',

    task_comments_title: 'Comentarios de la Tarea',
    no_comments_yet: 'Sin comentarios aún. ¡Sé el primero en comentar!',
    send_comment: 'Enviar',

    admin_auth_modal_title: 'Autorización de Administrador Requerida',
    protected_action_title: 'Acción Protegida',
    protected_action_desc: 'Esta operación requiere confirmación y contraseña de administrador.',
    admin_password_placeholder: 'Ingrese la contraseña de autorización (Demo: 123456)',
    confirm_auth_button: 'Confirmar Autorización',

    edit_task_title: 'Editar Tarea',
    multi_assignees_label: 'Miembros Asignados (Multi-Miembro)',
    select_assignees_placeholder: 'Seleccione miembros...',

    task_specs_title: 'ESPECIFICACIONES Y DETALLES DE LA TAREA',
    project_label: 'Proyecto',
    corrida_label: 'Sprint',
    full_description_label: 'Descripción Completa de la Tarea:',
    no_description: 'Sin descripción proporcionada.',
    comments_history_label: 'Comentarios e Historial',
    no_comments_registered: 'Sin comentarios registrados aún.',
    close_details: 'Cerrar Detalles',

    // Inicio & Table headers
    start_label: 'Inicio',
    target_label: 'Meta',
    forecast_label: 'Pronóstico',
    team: 'Equipo',
    priority: 'Prioridad',
    status: 'Estado',

    // Configuracoes Page Specifics
    language_desc: 'Seleccione el idioma de la interfaz en tiempo real',
    neon_color_label: 'Color Global del Diseño y Brillo Neón',
    neon_color_desc: 'Cambia en tiempo real el color de todos los detalles, botones, insignias y navegación',
    preset_colors_title: '10 Paletas Neón Vibrantes (Haga clic para aplicar en todo el sistema):',
    governance_title: 'Autorización y Gobernanza de Tareas',
    require_admin_auth_label: 'Requerir Autorización y Confirmación de Administrador para Editar y Eliminar Tareas',
    require_admin_auth_desc: 'Cuando se activa, cualquier intento de alterar o eliminar una tarea requerirá contraseña/aprobación de administrador.',
    auto_finish_label: 'Cierre Automático de Sprints / Versiones',
    auto_finish_desc: 'Completa el ciclo de vida de la sprint / versión tan pronto como se finaliza la última tarea.',
    allow_multi_team_label: 'Permitir Miembros en Múltiples Equipos',
    allow_multi_team_desc: 'Permite que el mismo miembro esté vinculado a múltiples proyectos y equipos.',
    sprint_duration_label: 'Duración Predeterminada de las Sprints',
    display_name_label: 'Nombre Mostrado',
    access_email_label: 'Correo de Acceso',

    // Detailed Modal Informative Fields
    effort_estimate_label: 'Estimación de Esfuerzo y Story Points',
    priority_level_label: 'Nivel de Prioridad',
    scrum_checklist_label: 'Criterios de Aceptación y Checklist Scrum',
    audit_history_label: 'Línea de Tiempo e Historial',
    created_at_label: 'Creado el',
    created_by_label: 'por',
    right_click_tip: 'Consejo: Haga clic con el botón derecho en cualquier tarea para ver especificaciones completas, criterios de aceptación y comentarios.',
    change_photo: 'Cambiar Foto',
    remove_photo: 'Eliminar Foto',
    photo_uploaded_success: '¡Foto de perfil actualizada y guardada en el navegador!',
  },
};

interface ThemeContextType {
  accentColor: string;
  setAccentColor: (color: string) => void;
  orgName: string;
  setOrgName: (name: string) => void;
  requireAdminAuth: boolean;
  setRequireAdminAuth: (req: boolean) => void;
  autoFinishVersion: boolean;
  setAutoFinishVersion: (auto: boolean) => void;
  allowMultiTeam: boolean;
  setAllowMultiTeam: (allow: boolean) => void;
  bgMode: BgMode;
  setBgMode: (mode: BgMode) => void;
  customBgUrl: string;
  setCustomBgUrl: (url: string) => void;
  profileAvatarUrl: string;
  setProfileAvatarUrl: (url: string) => void;
  userName: string;
  setUserName: (name: string) => void;
  userEmail: string;
  setUserEmail: (email: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS['pt']) => string;
  cardBg: string;
  subcardBg: string;
  textColor: string;
  subTextColor: string;
  cardBorder: string;
}

const ThemeContext = createContext<ThemeContextType>({
  accentColor: '#155D6D',
  setAccentColor: () => {},
  orgName: 'Acme Corp B2B',
  setOrgName: () => {},
  requireAdminAuth: true,
  setRequireAdminAuth: () => {},
  autoFinishVersion: true,
  setAutoFinishVersion: () => {},
  allowMultiTeam: true,
  setAllowMultiTeam: () => {},
  bgMode: 'dark',
  setBgMode: () => {},
  customBgUrl: '',
  setCustomBgUrl: () => {},
  profileAvatarUrl: '',
  setProfileAvatarUrl: () => {},
  userName: 'Carlos Silva',
  setUserName: () => {},
  userEmail: 'carlos@coworker.app',
  setUserEmail: () => {},
  language: 'pt',
  setLanguage: () => {},
  t: (key) => TRANSLATIONS.pt[key] || key,
  cardBg: '#161d26',
  subcardBg: '#12171e',
  textColor: '#E8ECEE',
  subTextColor: '#9aa8b6',
  cardBorder: 'rgba(232, 236, 238, 0.1)',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accentColor, setAccentColorState] = useState('#155D6D');
  const [orgName, setOrgNameState] = useState('Acme Corp B2B');
  const [requireAdminAuth, setRequireAdminAuthState] = useState(true);
  const [autoFinishVersion, setAutoFinishVersionState] = useState(true);
  const [allowMultiTeam, setAllowMultiTeamState] = useState(true);
  const [bgMode, setBgModeState] = useState<BgMode>('dark');
  const [customBgUrl, setCustomBgUrlState] = useState<string>('');
  const [profileAvatarUrl, setProfileAvatarUrlState] = useState<string>('');
  const [userName, setUserNameState] = useState<string>('Carlos Silva');
  const [userEmail, setUserEmailState] = useState<string>('carlos@coworker.app');
  const [language, setLanguageState] = useState<Language>('pt');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_language', lang);
    }
  };

  const setProfileAvatarUrl = (url: string) => {
    setProfileAvatarUrlState(url);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_profile_avatar', url);
    }
  };

  const setUserName = (name: string) => {
    setUserNameState(name);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_user_name', name);
    }
  };

  const setUserEmail = (email: string) => {
    setUserEmailState(email);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_user_email', email);
    }
  };

  const t = (key: keyof typeof TRANSLATIONS['pt']) => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.pt;
    return dict[key] || TRANSLATIONS.pt[key] || key;
  };

  const applyCSSVariables = (color: string, mode: BgMode) => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--accent-support', color);
      root.style.setProperty('--accent-glow', `${color}88`);
      root.style.setProperty('--accent-alpha', `${color}25`);
      root.setAttribute('data-bg-mode', mode);

      if (mode === 'white') {
        root.style.setProperty('--bg-main', '#E8ECEE');
        root.style.setProperty('--bg-card', '#ffffff');
        root.style.setProperty('--bg-subcard', '#f0f4f8');
        root.style.setProperty('--text-main', '#12171e');
        root.style.setProperty('--text-sub', '#4b5768');
        root.style.setProperty('--border-card', 'rgba(18, 23, 30, 0.12)');
      } else if (mode === 'black') {
        root.style.setProperty('--bg-main', '#000000');
        root.style.setProperty('--bg-card', '#080a0d');
        root.style.setProperty('--bg-subcard', '#10141a');
        root.style.setProperty('--text-main', '#E8ECEE');
        root.style.setProperty('--text-sub', '#9aa8b6');
        root.style.setProperty('--border-card', 'rgba(232, 236, 238, 0.1)');
      } else {
        root.style.setProperty('--bg-main', '#12171e');
        root.style.setProperty('--bg-card', '#161d26');
        root.style.setProperty('--bg-subcard', '#12171e');
        root.style.setProperty('--text-main', '#E8ECEE');
        root.style.setProperty('--text-sub', '#9aa8b6');
        root.style.setProperty('--border-card', 'rgba(232, 236, 238, 0.1)');
      }
    }
  };

  // Load saved preferences from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedMode = (localStorage.getItem('coworker_bg_mode') as BgMode) || 'dark';
      const savedUrl = localStorage.getItem('coworker_custom_bg_url');
      const savedColor = localStorage.getItem('coworker_accent_color') || '#155D6D';
      const savedAdmin = localStorage.getItem('coworker_require_admin_auth');
      const savedAutoFinish = localStorage.getItem('coworker_auto_finish');
      const savedMultiTeam = localStorage.getItem('coworker_multi_team');
      const savedLang = localStorage.getItem('coworker_language') as Language | null;
      const savedAvatar = localStorage.getItem('coworker_profile_avatar');
      const savedUserName = localStorage.getItem('coworker_user_name');
      const savedUserEmail = localStorage.getItem('coworker_user_email');

      if (savedMode) setBgModeState(savedMode);
      if (savedUrl) setCustomBgUrlState(savedUrl);
      if (savedColor) setAccentColorState(savedColor);
      if (savedAdmin !== null) setRequireAdminAuthState(savedAdmin === 'true');
      if (savedAutoFinish !== null) setAutoFinishVersionState(savedAutoFinish === 'true');
      if (savedMultiTeam !== null) setAllowMultiTeamState(savedMultiTeam === 'true');
      if (savedLang) setLanguageState(savedLang);
      if (savedAvatar) setProfileAvatarUrlState(savedAvatar);
      if (savedUserName) setUserNameState(savedUserName);
      if (savedUserEmail) setUserEmailState(savedUserEmail);

      applyCSSVariables(savedColor, savedMode);
    }
  }, []);

  const setAccentColor = (color: string) => {
    setAccentColorState(color);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_accent_color', color);
    }
    applyCSSVariables(color, bgMode);
  };

  const setRequireAdminAuth = (req: boolean) => {
    setRequireAdminAuthState(req);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_require_admin_auth', String(req));
    }
  };

  const setAutoFinishVersion = (auto: boolean) => {
    setAutoFinishVersionState(auto);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_auto_finish', String(auto));
    }
  };

  const setAllowMultiTeam = (allow: boolean) => {
    setAllowMultiTeamState(allow);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_multi_team', String(allow));
    }
  };

  const setBgMode = (mode: BgMode) => {
    setBgModeState(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_bg_mode', mode);
    }
    applyCSSVariables(accentColor, mode);
  };

  const setCustomBgUrl = (url: string) => {
    setCustomBgUrlState(url);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coworker_custom_bg_url', url);
    }
  };

  const setOrgName = (name: string) => {
    setOrgNameState(name);
  };

  useEffect(() => {
    applyCSSVariables(accentColor, bgMode);
  }, [accentColor, bgMode]);

  const isLight = bgMode === 'white';
  const cardBg = isLight ? '#ffffff' : bgMode === 'black' ? '#080a0d' : '#161d26';
  const subcardBg = isLight ? '#f0f4f8' : bgMode === 'black' ? '#10141a' : '#12171e';
  const textColor = isLight ? '#12171e' : '#E8ECEE';
  const subTextColor = isLight ? '#4b5768' : '#9aa8b6';
  const cardBorder = isLight ? 'rgba(18, 23, 30, 0.12)' : 'rgba(232, 236, 238, 0.1)';

  return (
    <ThemeContext.Provider
      value={{
        accentColor,
        setAccentColor,
        orgName,
        setOrgName,
        requireAdminAuth,
        setRequireAdminAuth,
        autoFinishVersion,
        setAutoFinishVersion,
        allowMultiTeam,
        setAllowMultiTeam,
        bgMode,
        setBgMode,
        customBgUrl,
        setCustomBgUrl,
        profileAvatarUrl,
        setProfileAvatarUrl,
        userName,
        setUserName,
        userEmail,
        setUserEmail,
        language,
        setLanguage,
        t,
        cardBg,
        subcardBg,
        textColor,
        subTextColor,
        cardBorder,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
