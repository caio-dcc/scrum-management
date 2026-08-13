'use client';

import React, { useState } from 'react';
import {
  Title,
  Text,
  Group,
  Paper,
  Badge,
  Button,
  Progress,
  Stack,
  Checkbox,
  Card,
  Modal,
  TextInput,
  Textarea,
  Select,
  SimpleGrid,
  ActionIcon,
  Tooltip,
  Avatar,
  Divider,
  Alert,
  PasswordInput,
  ScrollArea,
  MultiSelect,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconPlus,
  IconCheck,
  IconCircleCheckFilled,
  IconClock,
  IconFlame,
  IconEye,
  IconMessageDots,
  IconEdit,
  IconTrash,
  IconChevronDown,
  IconUsers,
  IconBuilding,
  IconShieldLock,
  IconSend,
  IconFolder,
  IconRocket,
} from '@tabler/icons-react';
import { useTheme } from '@/context/ThemeContext';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  text: string;
}

interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  status: 'A Fazer' | 'Em Progresso' | 'Revisão' | 'Concluído';
  description: string;
  dueDate: string;
  comments: Comment[];
}

interface Corrida {
  id: string;
  name: string; // e.g. "Corrida #1 - Setup Inicial"
  version: string; // e.g. "v1.4.0"
  targetDate: string;
  tasks: TaskItem[];
}

interface Projeto {
  id: string;
  name: string; // e.g. "Projeto CoWorker Core Platform"
  description: string;
  teams: string[]; // Equipes atreladas ao projeto
  associados: string[]; // Associados atrelados ao projeto
  corridas: Corrida[];
}

const INITIAL_PROJECTS: Projeto[] = [
  {
    id: 'proj_1',
    name: 'Projeto CoWorker Core B2B',
    description: 'Plataforma principal de gestão Scrum, AppShell hidratado, temas neon e governança corporativa.',
    teams: ['Frontend White-Label Core', 'Architecture & API Platform'],
    associados: ['Carlos Silva', 'Ana Costa', 'Rodrigo Souza', 'Julia Lima'],
    corridas: [
      {
        id: 'cor_1',
        name: 'Corrida #1 - Arquitetura & Tema Neon',
        version: 'v1.4.0',
        targetDate: '17/08/2026',
        tasks: [
          {
            id: 't1',
            title: 'Centralizar CoWorker na Sidebar e remover badge White-Label',
            assignee: 'Carlos Silva',
            status: 'Concluído',
            description: 'Centralizar o título CoWorker no topo da sidebar e ajustar alinhamentos visuais.',
            dueDate: '12/08/2026',
            comments: [
              { id: 'c1', author: 'Carlos Silva', avatar: 'CS', date: '10/08/2026 09:12', text: 'Centralização no header aplicada com sucesso!' },
              { id: 'c2', author: 'Ana Costa', avatar: 'AC', date: '10/08/2026 09:15', text: 'Excelente, ficou muito mais limpo visualmente.' },
            ],
          },
          {
            id: 't2',
            title: 'Adicionar seletor de Projetos e Corridas no topo',
            assignee: 'Ana Costa',
            status: 'Em Progresso',
            description: 'Seletor de Projetos e Corridas com filtro de Equipes e Associados vinculados.',
            dueDate: '15/08/2026',
            comments: [
              { id: 'c3', author: 'Rodrigo Souza', avatar: 'RS', date: '10/08/2026 09:30', text: 'Validar vinculo de associados por corrida.' },
            ],
          },
          {
            id: 't3',
            title: 'Implementar botões de Ação na linha de tarefas (Ver, Comentar, Editar, Excluir)',
            assignee: 'Julia Lima',
            status: 'A Fazer',
            description: 'Ações por tarefa com autorização de administrador para editar e excluir.',
            dueDate: '17/08/2026',
            comments: [],
          },
        ],
      },
      {
        id: 'cor_2',
        name: 'Corrida #2 - APIs & Multi-Tenancy',
        version: 'v1.5.0',
        targetDate: '05/09/2026',
        tasks: [
          {
            id: 't4',
            title: 'Modelar isolamento de dados por projeto e associado',
            assignee: 'Rodrigo Souza',
            status: 'A Fazer',
            description: 'Refatoração da camada de dados multi-tenant.',
            dueDate: '01/09/2026',
            comments: [],
          },
        ],
      },
    ],
  },
  {
    id: 'proj_2',
    name: 'Projeto Mobile Scrum Hub',
    description: 'Aplicativo nativo iOS/Android para acompanhamento de corridas e sprints em campo.',
    teams: ['Mobile Multi-Platform', 'QA & Continuous Delivery'],
    associados: ['Ana Costa', 'Julia Lima', 'Lucas Mendes'],
    corridas: [
      {
        id: 'cor_3',
        name: 'Corrida #1 - Protótipo Mobile',
        version: 'v1.0.0-mobile',
        targetDate: '25/08/2026',
        tasks: [
          {
            id: 't5',
            title: 'Layout responsivo da lista de corridas',
            assignee: 'Ana Costa',
            status: 'Em Progresso',
            description: 'Desenvolvimento das telas no React Native.',
            dueDate: '20/08/2026',
            comments: [
              { id: 'c4', author: 'Julia Lima', avatar: 'JL', date: '09/08/2026 14:20', text: 'Protótipo aprovado pelo PO!' },
            ],
          },
        ],
      },
    ],
  },
];

export default function ProjetosPage() {
  const { accentColor, requireAdminAuth, cardBg, subcardBg, textColor, subTextColor, cardBorder, t } = useTheme();
  const [projects, setProjects] = useState<Projeto[]>(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj_1');
  const [selectedCorridaId, setSelectedCorridaId] = useState<string>('cor_1');
  const [activeTab, setActiveTab] = useState<string>('tarefas');
  const [lastToggledTaskId, setLastToggledTaskId] = useState<string | null>(null);
  const [isUpdatingProgress, setIsUpdatingProgress] = useState<boolean>(false);
  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const availableCorridas = currentProject ? currentProject.corridas : [];
  const currentCorrida = availableCorridas.find((c) => c.id === selectedCorridaId) || availableCorridas[0] || null;

  // Modals state
  const [activeTask, setActiveTask] = useState<TaskItem | null>(null);

  // 1. View Task Modal
  const [openedViewModal, { open: openViewModal, close: closeViewModal }] = useDisclosure(false);

  // 2. Comments Modal
  const [openedCommentModal, { open: openCommentModal, close: closeCommentModal }] = useDisclosure(false);
  const [newCommentText, setNewCommentText] = useState('');

  // 3. Edit Task Modal
  const [openedEditModal, { open: openEditModal, close: closeEditModal }] = useDisclosure(false);
  const [editTitle, setEditTitle] = useState('');
  const [editAssignee, setEditAssignee] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStatus, setEditStatus] = useState<'A Fazer' | 'Em Progresso' | 'Revisão' | 'Concluído'>('A Fazer');

  // 4. Admin Auth / Confirmation Modal (for Edit, Delete, and Right-Click Specs)
  const [openedAuthModal, { open: openAuthModal, close: closeAuthModal }] = useDisclosure(false);
  const [pendingActionType, setPendingActionType] = useState<'edit' | 'delete' | 'context' | null>(null);
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // 5. New Corrida / Sprint Modal
  const [newCorridaOpened, setNewCorridaOpened] = useState(false);
  const [newCorridaName, setNewCorridaName] = useState('');
  const [newCorridaVersion, setNewCorridaVersion] = useState('');
  const [newCorridaTargetDate, setNewCorridaTargetDate] = useState('');

  const handleCreateCorrida = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCorridaName.trim() || !selectedProjectId) return;

    const newId = `cor_${Date.now()}`;
    const newCorrida: Corrida = {
      id: newId,
      name: newCorridaName,
      version: newCorridaVersion.trim() || 'v1.5.0',
      targetDate: newCorridaTargetDate.trim() || '30/08/2026',
      tasks: [],
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: [...proj.corridas, newCorrida],
        };
      })
    );

    setSelectedCorridaId(newId);
    setNewCorridaOpened(false);
    setNewCorridaName('');
    setNewCorridaVersion('');
    setNewCorridaTargetDate('');
  };

  // 6. New Task Modal state per Corrida
  const [newTaskOpened, setNewTaskOpened] = useState(false);
  const [targetCorridaForNewTask, setTargetCorridaForNewTask] = useState<string>('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('Carlos Silva');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState<'A Fazer' | 'Em Progresso' | 'Revisão' | 'Concluído'>('A Fazer');

  const handleOpenNewTask = (corridaId: string) => {
    setTargetCorridaForNewTask(corridaId);
    setNewTaskTitle('');
    setNewTaskAssignee('Carlos Silva');
    setNewTaskDueDate(new Date().toLocaleDateString('pt-BR'));
    setNewTaskDesc('');
    setNewTaskStatus('A Fazer');
    setNewTaskOpened(true);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !targetCorridaForNewTask || !selectedProjectId) return;

    const newTask: TaskItem = {
      id: `t_${Date.now()}`,
      title: newTaskTitle,
      assignee: newTaskAssignee || 'Carlos Silva',
      status: newTaskStatus,
      description: newTaskDesc || newTaskTitle,
      dueDate: newTaskDueDate || new Date().toLocaleDateString('pt-BR'),
      comments: [],
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            if (cor.id !== targetCorridaForNewTask) return cor;
            return {
              ...cor,
              tasks: [newTask, ...cor.tasks],
            };
          }),
        };
      })
    );

    setNewTaskOpened(false);
  };

  // 7. Right-Click Context Menu Details Modal
  const [contextTask, setContextTask] = useState<{ task: TaskItem; corridaName: string; projectName: string } | null>(null);
  const [openedContextMenuModal, { open: openContextMenuModal, close: closeContextMenuModal }] = useDisclosure(false);

  const handleContextMenuTask = (task: TaskItem, corrida: Corrida, project: Projeto) => {
    setActiveTask(task);
    setContextTask({
      task,
      corridaName: corrida.name,
      projectName: currentProject.name,
    });
    setNewCommentText('');

    if (requireAdminAuth) {
      setPendingActionType('context');
      setAdminPassword('');
      setAuthError('');
      openAuthModal();
    } else {
      openContextMenuModal();
    }
  };

  const handleAddCommentContext = () => {
    if (!newCommentText.trim() || !contextTask) return;

    const newComment: Comment = {
      id: `comm_${Date.now()}`,
      author: 'Carlos Silva (Admin)',
      avatar: 'CS',
      date: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
      text: newCommentText.trim(),
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            return {
              ...cor,
              tasks: cor.tasks.map((t) => {
                if (t.id !== contextTask.task.id) return t;
                return { ...t, comments: [...t.comments, newComment] };
              }),
            };
          }),
        };
      })
    );

    setContextTask((prev) =>
      prev
        ? {
            ...prev,
            task: {
              ...prev.task,
              comments: [...prev.task.comments, newComment],
            },
          }
        : null
    );
    setNewCommentText('');
  };

  const [isChangingProject, setIsChangingProject] = useState(false);

  // Project Handler Selection with Smooth Fade-Out & Fade-In
  const handleSelectProject = (projId: string | null) => {
    if (!projId || projId === selectedProjectId) return;

    setIsChangingProject(true);

    setTimeout(() => {
      setSelectedProjectId(projId);
      const targetProj = projects.find((p) => p.id === projId);
      if (targetProj && targetProj.corridas.length > 0) {
        setSelectedCorridaId(targetProj.corridas[0].id);
      } else {
        setSelectedCorridaId('');
      }

      setTimeout(() => {
        setIsChangingProject(false);
      }, 50);
    }, 280);
  };

  // Task Action Handlers
  const handleOpenView = (task: TaskItem) => {
    setActiveTask(task);
    openViewModal();
  };

  const handleOpenComments = (task: TaskItem) => {
    setActiveTask(task);
    setNewCommentText('');
    openCommentModal();
  };

  const handleAddComment = () => {
    if (!newCommentText.trim() || !activeTask) return;

    const newComment: Comment = {
      id: `comm_${Date.now()}`,
      author: 'Carlos Silva (Admin)',
      avatar: 'CS',
      date: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
      text: newCommentText.trim(),
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            return {
              ...cor,
              tasks: cor.tasks.map((t) => {
                if (t.id !== activeTask.id) return t;
                return { ...t, comments: [...t.comments, newComment] };
              }),
            };
          }),
        };
      })
    );

    setActiveTask((prev) => (prev ? { ...prev, comments: [...prev.comments, newComment] } : null));
    setNewCommentText('');
  };

  // Trigger Edit Task
  const handleTriggerEdit = (task: TaskItem) => {
    setActiveTask(task);
    setEditTitle(task.title);
    setEditAssignee(task.assignee);
    setEditStatus(task.status);
    setEditDesc(task.description);
    setEditDueDate(task.dueDate);

    if (requireAdminAuth) {
      setPendingActionType('edit');
      setAdminPassword('');
      setAuthError('');
      openAuthModal();
    } else {
      openEditModal();
    }
  };

  // Trigger Delete Task
  const handleTriggerDelete = (task: TaskItem) => {
    setActiveTask(task);
    if (requireAdminAuth) {
      setPendingActionType('delete');
      setAdminPassword('');
      setAuthError('');
      openAuthModal();
    } else {
      executeDeleteTask(task.id);
    }
  };

  // Verify Admin Auth Password
  const handleConfirmAdminAuth = () => {
    if (adminPassword !== '123456') {
      setAuthError('Senha de administrador incorreta! (Senha Demo: 123456)');
      return;
    }

    closeAuthModal();

    if (pendingActionType === 'edit') {
      openEditModal();
    } else if (pendingActionType === 'delete' && activeTask) {
      executeDeleteTask(activeTask.id);
    } else if (pendingActionType === 'context') {
      openContextMenuModal();
    }
  };

  // Execute Edit Save
  const handleSaveEditTask = () => {
    if (!activeTask || !editTitle) return;

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            return {
              ...cor,
              tasks: cor.tasks.map((t) => {
                if (t.id !== activeTask.id) return t;
                return {
                  ...t,
                  title: editTitle,
                  assignee: editAssignee,
                  status: editStatus,
                  description: editDesc,
                  dueDate: editDueDate,
                };
              }),
            };
          }),
        };
      })
    );

    closeEditModal();
  };

  // Execute Delete
  const executeDeleteTask = (taskId: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            return {
              ...cor,
              tasks: cor.tasks.filter((t) => t.id !== taskId),
            };
          }),
        };
      })
    );
  };

  // Task Status Toggle Checkbox
  const handleToggleTaskStatus = (taskId: string, targetCorridaId?: string) => {
    setLastToggledTaskId(taskId);
    setIsUpdatingProgress(true);
    setTimeout(() => {
      setLastToggledTaskId(null);
      setIsUpdatingProgress(false);
    }, 700);

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== selectedProjectId) return proj;
        return {
          ...proj,
          corridas: proj.corridas.map((cor) => {
            if (targetCorridaId && cor.id !== targetCorridaId) return cor;
            return {
              ...cor,
              tasks: cor.tasks.map((t) => {
                if (t.id !== taskId) return t;
                const isDone = t.status === 'Concluído';
                return { ...t, status: isDone ? 'Em Progresso' : 'Concluído' };
              }),
            };
          }),
        };
      })
    );
  };

  // Calculate Corrida Stats
  const completedTasks = currentCorrida ? currentCorrida.tasks.filter((t) => t.status === 'Concluído').length : 0;
  const totalTasks = currentCorrida ? currentCorrida.tasks.length : 0;
  const progressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <Stack gap="lg" p={{ base: 'xs', sm: 'md' }}>
      {/* Top Header & Dual Selector Bar (Projeto & Corridas) */}
      <Paper
        p="lg"
        radius="md"
        style={{
          backgroundColor: cardBg,
          border: `1px solid ${cardBorder}`,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        <Stack gap="xs">
          {/* Top Badges */}
          <Group gap="xs">
            <Badge
              variant="filled"
              style={{ backgroundColor: accentColor, color: '#ffffff' }}
              className="font-college"
            >
              {t('select_project_badge')}
            </Badge>
            {requireAdminAuth && (
              <Badge
                style={{
                  backgroundColor: subcardBg,
                  color: textColor,
                  border: `1px solid ${cardBorder}`,
                }}
                leftSection={<IconShieldLock size={14} color={textColor} />}
              >
                {t('admin_auth_active')}
              </Badge>
            )}
          </Group>

          {/* Title with 5px padding & Nova Corrida Button */}
          <Group justify="space-between" align="center" style={{ width: '100%' }}>
            <div>
              <Title
                order={1}
                className="font-college"
                style={{ color: textColor, fontSize: '1.5rem', padding: '5px 0', margin: 0 }}
              >
                {t('projects_title')}
              </Title>
              <Text size="xs" style={{ color: subTextColor, fontStyle: 'italic', marginTop: 2, paddingLeft: 5 }}>
                💡 {t('right_click_tip')}
              </Text>
            </div>

            <Tooltip label={t('new_corrida')}>
              <Button
                size="xs"
                radius="sm"
                className="btn-accent"
                leftSection={<IconPlus size={16} />}
                onClick={() => setNewCorridaOpened(true)}
              >
                {t('new_corrida')}
              </Button>
            </Tooltip>
          </Group>

          {/* Project Selector below Title with smaller height */}
          <div style={{ width: '100%', maxWidth: 360, marginTop: 4 }}>
            <Text size="xs" fw={700} style={{ color: textColor, padding: '6px 2px', marginBottom: 6 }}>
              {t('choose_project')}
            </Text>
            <Select
              placeholder="Selecione o Projeto..."
              value={selectedProjectId}
              onChange={handleSelectProject}
              data={projects.map((p) => ({ value: p.id, label: p.name }))}
              leftSection={<IconFolder size={16} color={accentColor} />}
              rightSection={<IconChevronDown size={16} color={accentColor} />}
              size="xs"
              styles={{
                input: {
                  backgroundColor: subcardBg,
                  color: textColor,
                  borderColor: accentColor,
                  fontWeight: 700,
                  height: 32,
                  fontSize: '0.82rem',
                },
                dropdown: { backgroundColor: cardBg, color: textColor },
              }}
            />
          </div>
        </Stack>
      </Paper>

      {/* Stacked Corridas for the Current Selected Project with Smooth Fade-Out / Fade-In */}
      <div className={`project-switch-container ${isChangingProject ? 'is-switching' : ''}`}>
        {availableCorridas.length > 0 ? (
          <Stack gap="xl">
            {availableCorridas.map((corrida) => {
              const completed = corrida.tasks.filter((t) => t.status === 'Concluído').length;
              const total = corrida.tasks.length;
              const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

              return (
                <Card
                  key={corrida.id}
                  p="lg"
                  radius="md"
                  style={{
                    backgroundColor: cardBg,
                    border: `1px solid ${accentColor}44`,
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                  }}
                >
                  <Stack gap="xs" mb="md">
                    {/* Top Badges, Title & + Adicionar Tarefa Button */}
                    <Group justify="space-between" align="center" wrap="wrap" gap="md">
                      <div>
                        <Group gap="xs" mb={4}>
                          <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} size="md" className="font-college" variant="filled">
                            {corrida.version}
                          </Badge>
                          <Badge
                            variant="outline"
                            style={{
                              backgroundColor: subcardBg,
                              color: textColor,
                              border: `1.5px solid ${accentColor}`,
                            }}
                            leftSection={<IconClock size={14} color={textColor} />}
                          >
                            DATA META: {corrida.targetDate}
                          </Badge>
                        </Group>

                        <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.3rem', padding: '5px', marginTop: '5px' }}>
                          {corrida.name}
                        </Title>

                        {/* Circular Participant Avatars below Corrida Title */}
                        <Group gap={8} mt={4} align="center">
                          <Text size="xs" fw={700} style={{ color: subTextColor, fontSize: '0.75rem' }}>
                            Participantes:
                          </Text>
                          <Avatar.Group spacing="xs">
                            {(corrida.tasks.length > 0
                              ? Array.from(new Set(corrida.tasks.map((t) => t.assignee)))
                              : ['Carlos Silva', 'Ana Costa']
                            ).map((person) => {
                              const parts = person.trim().split(' ');
                              const initials = parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}` : person.substring(0, 2);
                              return (
                                <Tooltip key={person} label={`Participante: ${person}`} withArrow>
                                  <Avatar
                                    size={50}
                                    radius="xl"
                                    style={{
                                      backgroundColor: `${accentColor}33`,
                                      color: textColor,
                                      border: 'none',
                                      fontSize: '18px',
                                      fontWeight: 800,
                                      boxShadow: `0 0 10px ${accentColor}44`,
                                    }}
                                  >
                                    {initials.toUpperCase()}
                                  </Avatar>
                                </Tooltip>
                              );
                            })}
                          </Avatar.Group>
                        </Group>
                      </div>

                      {/* Right side: Progress percentage stacked ABOVE + Adicionar Tarefa button */}
                      <Stack gap={6} align="flex-end">
                        <Text size="sm" fw={700} style={{ color: accentColor }}>
                          <span className={`progress-counter-pop ${isUpdatingProgress ? 'is-updating' : ''}`}>
                            {pct}% Concluído
                          </span>{' '}
                          ({completed}/{total} tarefas)
                        </Text>

                        <Tooltip label={`Adicionar Tarefa na ${corrida.name}`}>
                          <Button
                            size="xs"
                            radius="sm"
                            className="btn-accent font-college"
                            leftSection={<IconPlus size={15} />}
                            onClick={() => handleOpenNewTask(corrida.id)}
                          >
                            Adicionar Tarefa
                          </Button>
                        </Tooltip>
                      </Stack>
                    </Group>
                  </Stack>

                  <Progress
                    value={pct}
                    color="supportTeal"
                    size="md"
                    radius="xl"
                    mb="lg"
                    style={{ backgroundColor: subcardBg }}
                  />

                  {/* TASK LIST FOR THIS CORRIDA */}
                  <Title order={4} className="font-college" mb="xs" style={{ color: textColor, fontSize: '1.05rem', padding: '5px' }}>
                    Lista de Tarefas da Corrida
                  </Title>

                  <Stack gap="xs">
                    {corrida.tasks.length > 0 ? (
                      corrida.tasks.map((task) => {
                        const isDone = task.status === 'Concluído';
                        const commentCount = task.comments.length;
                        const isJustToggled = lastToggledTaskId === task.id;

                        return (
                          <Paper
                            key={task.id}
                            p="sm"
                            radius="sm"
                            onClick={() => handleToggleTaskStatus(task.id, corrida.id)}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              handleContextMenuTask(task, corrida, currentProject);
                            }}
                            style={{
                              cursor: 'pointer',
                            }}
                            className={`task-item-neon ${isDone ? 'is-done' : 'is-not-done'} ${isJustToggled ? 'just-toggled' : ''}`}
                          >
                            <Group justify="space-between" align="center" wrap="wrap">
                              {/* Left: Task check & title */}
                              <Group gap="md" style={{ flex: 1, minWidth: 260 }}>
                                <Checkbox
                                  checked={isDone}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={() => handleToggleTaskStatus(task.id, corrida.id)}
                                  styles={{
                                    input: { backgroundColor: subcardBg, borderColor: accentColor, cursor: 'pointer' },
                                  }}
                                />
                                <div>
                                  <Text
                                    size="sm"
                                    fw={600}
                                    style={{
                                      color: isDone ? subTextColor : textColor,
                                      textDecoration: isDone ? 'line-through' : 'none',
                                    }}
                                  >
                                    {task.title}
                                  </Text>
                                  <Group gap="xs" mt={8}>
                                    <Badge variant="outline" style={{ borderColor: cardBorder, color: textColor, backgroundColor: subcardBg }} size="xs">
                                      Associado: {task.assignee}
                                    </Badge>
                                    <Badge
                                      variant="outline"
                                      style={{
                                        borderColor: `${accentColor}aa`,
                                        color: textColor,
                                        backgroundColor: subcardBg,
                                      }}
                                      size="xs"
                                      leftSection={<IconClock size={12} color={textColor} />}
                                    >
                                      Dia: {task.dueDate}
                                    </Badge>
                                    <Badge
                                      variant={isDone ? 'filled' : 'outline'}
                                      style={{
                                        backgroundColor: isDone ? accentColor : subcardBg,
                                        border: `1px solid ${isDone ? accentColor : cardBorder}`,
                                        color: isDone ? '#ffffff' : textColor,
                                      }}
                                      size="xs"
                                    >
                                      {task.status}
                                    </Badge>
                                  </Group>
                                </div>
                              </Group>

                              {/* Right: ACTION BUTTONS (Ver, Comentar, Editar, Excluir) */}
                              <Group gap={6} onClick={(e) => e.stopPropagation()}>
                                <Tooltip label="Ver Detalhes da Tarefa">
                                  <ActionIcon
                                    size="md"
                                    radius="sm"
                                    className="btn-layout-action"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenView(task);
                                    }}
                                  >
                                    <IconEye size={16} color={textColor} />
                                  </ActionIcon>
                                </Tooltip>

                                <Tooltip label={`Comentários (${commentCount})`}>
                                  <Button
                                    size="xs"
                                    radius="sm"
                                    className="btn-layout-action"
                                    leftSection={<IconMessageDots size={14} color={textColor} />}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenComments(task);
                                    }}
                                  >
                                    Comentar ({commentCount})
                                  </Button>
                                </Tooltip>

                                <Tooltip label="Editar Tarefa (Requer Confirmação/Admin)">
                                  <ActionIcon
                                    size="md"
                                    radius="sm"
                                    className="btn-layout-action"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleTriggerEdit(task);
                                    }}
                                  >
                                    <IconEdit size={16} color={textColor} />
                                  </ActionIcon>
                                </Tooltip>

                                <Tooltip label="Excluir Tarefa (Requer Confirmação/Admin)">
                                  <ActionIcon
                                    size="md"
                                    radius="sm"
                                    className="btn-layout-action"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleTriggerDelete(task);
                                    }}
                                  >
                                    <IconTrash size={16} color={textColor} />
                                  </ActionIcon>
                                </Tooltip>
                              </Group>
                            </Group>
                          </Paper>
                        );
                      })
                    ) : (
                      <Alert color="blue" radius="md">
                        Nenhuma tarefa cadastrada nesta corrida. Clique no botão "+ Adicionar Tarefa" acima para começar.
                      </Alert>
                    )}
                  </Stack>
                </Card>
              );
            })}
          </Stack>
        ) : (
          <Alert color="blue" title="Nenhuma corrida cadastrada">
            Nenhuma corrida cadastrada para este projeto. Clique no botão "Nova Corrida" acima para criar.
          </Alert>
        )}
      </div>

      {/* MODAL 1: VER TAREFA */}
      <Modal
        opened={openedViewModal}
        onClose={closeViewModal}
        title={
          <Text className="font-college" fw={700} size="lg" style={{ color: '#E8ECEE' }}>
            Detalhes da Tarefa
          </Text>
        }
        centered
        radius="md"
      >
        {activeTask && (
          <Stack gap="md">
            <Badge color="supportTeal">{activeTask.status}</Badge>
            <Title order={3} style={{ color: '#E8ECEE', fontSize: '1.2rem' }}>
              {activeTask.title}
            </Title>
            <Text size="sm" style={{ color: '#9aa8b6' }}>
              {activeTask.description || 'Sem descrição detalhada.'}
            </Text>
            <Divider color="rgba(232, 236, 238, 0.08)" />
            <Group justify="space-between">
              <Text size="xs" style={{ color: '#9aa8b6' }}>
                Associado Responsável: <strong style={{ color: '#E8ECEE' }}>{activeTask.assignee}</strong>
              </Text>
              <Text size="xs" style={{ color: '#9aa8b6' }}>
                Data de Entrega: <strong style={{ color: accentColor }}>{activeTask.dueDate}</strong>
              </Text>
            </Group>
          </Stack>
        )}
      </Modal>

      {/* MODAL 2: COMENTÁRIOS DA TAREFA */}
      <Modal
        opened={openedCommentModal}
        onClose={closeCommentModal}
        title={
          <Group gap="xs">
            <IconMessageDots size={20} color={accentColor} />
            <Text className="font-college" fw={700} size="lg" style={{ color: textColor }}>
              {t('task_comments_title')}
            </Text>
          </Group>
        }
        centered
        radius="md"
        size="lg"
      >
        {activeTask && (
          <Stack gap="md">
            <Text size="xs" fw={700} style={{ color: accentColor }}>
              {activeTask.title}
            </Text>

            {/* Comments List */}
            <ScrollArea h={240} offsetScrollbars>
              <Stack gap="xs">
                {activeTask.comments.length === 0 ? (
                  <Text size="xs" style={{ color: subTextColor }} ta="center" py="md">
                    {t('no_comments_yet')}
                  </Text>
                ) : (
                  activeTask.comments.map((comm) => (
                    <Paper key={comm.id} p="xs" radius="sm" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                      <Group justify="space-between" mb={4}>
                        <Group gap="xs">
                          <Avatar size="xs" radius="xl" color="supportTeal">{comm.avatar}</Avatar>
                          <Text size="xs" fw={700} style={{ color: textColor }}>{comm.author}</Text>
                        </Group>
                        <Text size="10px" style={{ color: subTextColor }}>{comm.date}</Text>
                      </Group>
                      <Text size="xs" style={{ color: subTextColor, paddingLeft: 28 }}>{comm.text}</Text>
                    </Paper>
                  ))
                )}
              </Stack>
            </ScrollArea>

            {/* Add Comment Input */}
            <Group gap="xs">
              <TextInput
                placeholder={t('add_comment_placeholder')}
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                style={{ flex: 1 }}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                }}
              />
              <Button
                onClick={handleAddComment}
                style={{ backgroundColor: accentColor, color: '#ffffff' }}
                leftSection={<IconSend size={14} />}
              >
                {t('send_comment')}
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>

      {/* MODAL 3: ADMIN AUTH / CONFIRMATION FOR EDIT & DELETE */}
      <Modal
        opened={openedAuthModal}
        onClose={closeAuthModal}
        title={
          <Group gap="xs">
            <IconShieldLock size={20} color="orange" />
            <Text className="font-college" fw={700} size="lg" style={{ color: textColor }}>
              {t('admin_auth_modal_title')}
            </Text>
          </Group>
        }
        centered
        radius="md"
      >
        <Stack gap="md">
          <Alert color="orange" title={t('protected_action_title')}>
            {t('protected_action_desc')}
          </Alert>

          {authError && (
            <Alert color="red" radius="md">
              {authError}
            </Alert>
          )}

          <PasswordInput
            label={t('admin_password_label')}
            placeholder={t('admin_password_placeholder')}
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            required
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" color="gray" onClick={closeAuthModal}>
              {t('cancel')}
            </Button>
            <Button
              color="orange"
              onClick={handleConfirmAdminAuth}
              leftSection={<IconCheck size={16} />}
              className="font-college"
            >
              {t('confirm_auth_button')}
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* MODAL 4: EDIT TAREFA */}
      <Modal
        opened={openedEditModal}
        onClose={closeEditModal}
        title={
          <Text className="font-college" fw={700} size="lg" style={{ color: textColor }}>
            {t('edit_task_title')}
          </Text>
        }
        centered
        radius="md"
      >
        <Stack gap="md">
          <TextInput
            label={t('task_title_label')}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            required
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <MultiSelect
            label={t('multi_assignees_label')}
            placeholder={t('select_assignees_placeholder')}
            data={[
              'Carlos Silva',
              'Ana Costa',
              'Rodrigo Souza',
              'Julia Lima',
              'Lucas Mendes',
              'Fernando Rocha',
            ]}
            value={editAssignee ? editAssignee.split(', ').filter(Boolean) : []}
            onChange={(val) => setEditAssignee(val.join(', '))}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
              dropdown: { backgroundColor: cardBg, color: textColor },
            }}
          />

          <Select
            label={t('status_label')}
            value={editStatus}
            onChange={(v) => v && setEditStatus(v as any)}
            data={[
              { value: 'A Fazer', label: t('to_do') },
              { value: 'Em Progresso', label: t('in_progress') },
              { value: 'Revisão', label: t('review') },
              { value: 'Concluído', label: t('completed') },
            ]}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
              dropdown: { backgroundColor: cardBg, color: textColor },
            }}
          />

          <Textarea
            label={t('description_label')}
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" color="gray" onClick={closeEditModal}>
              {t('cancel')}
            </Button>
            <Button
              style={{ backgroundColor: accentColor, color: '#ffffff' }}
              onClick={handleSaveEditTask}
              leftSection={<IconCheck size={16} />}
              className="font-college"
            >
              {t('save_button')}
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* 5. Modal: Criar Nova Corrida / Sprint */}
      <Modal
        opened={newCorridaOpened}
        onClose={() => setNewCorridaOpened(false)}
        title={
          <Text className="font-college" fw={700} style={{ color: textColor }}>
            {t('create_corrida_title')}
          </Text>
        }
        centered
        styles={{
          content: { backgroundColor: cardBg, border: `1px solid ${accentColor}` },
          header: { backgroundColor: cardBg, color: textColor },
        }}
      >
        <form onSubmit={handleCreateCorrida}>
          <Stack gap="md">
            <TextInput
              label={t('corrida_name_label')}
              placeholder={t('corrida_name_placeholder')}
              value={newCorridaName}
              onChange={(e) => setNewCorridaName(e.target.value)}
              required
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                label: { color: textColor, fontWeight: 600, padding: '5px 0' },
              }}
            />
            <Group grow>
              <TextInput
                label={t('target_version_label')}
                placeholder={t('target_version_placeholder')}
                value={newCorridaVersion}
                onChange={(e) => setNewCorridaVersion(e.target.value)}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                  label: { color: textColor, fontWeight: 600, padding: '5px 0' },
                }}
              />
              <TextInput
                label={t('due_date_label')}
                placeholder={t('target_date_placeholder')}
                value={newCorridaTargetDate}
                onChange={(e) => setNewCorridaTargetDate(e.target.value)}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                  label: { color: textColor, fontWeight: 600, padding: '5px 0' },
                }}
              />
            </Group>
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" color="gray" onClick={() => setNewCorridaOpened(false)}>
                {t('cancel')}
              </Button>
              <Button type="submit" className="btn-accent font-college" style={{ backgroundColor: accentColor, color: '#ffffff' }}>
                {t('create_corrida_button')}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      {/* 6. Modal: Criar Nova Tarefa na Corrida */}
      <Modal
        opened={newTaskOpened}
        onClose={() => setNewTaskOpened(false)}
        title={
          <Text className="font-college" fw={700} style={{ color: textColor }}>
            {t('add_task_title')}
          </Text>
        }
        centered
        styles={{
          content: { backgroundColor: cardBg, border: `1px solid ${accentColor}` },
          header: { backgroundColor: cardBg, color: textColor },
        }}
      >
        <form onSubmit={handleCreateTask}>
          <Stack gap="md">
            <TextInput
              label={t('task_title_label')}
              placeholder={t('task_title_placeholder')}
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              required
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                label: { color: textColor, fontWeight: 600, padding: '5px 0' },
              }}
            />
            <Group grow>
              <Select
                label={t('assignee_responsible_label')}
                value={newTaskAssignee}
                onChange={(v) => v && setNewTaskAssignee(v)}
                data={['Carlos Silva', 'Ana Costa', 'Rodrigo Souza', 'Julia Lima', 'Lucas Mendes']}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                  label: { color: textColor, fontWeight: 600, padding: '5px 0' },
                  dropdown: { backgroundColor: cardBg, color: textColor },
                }}
              />
              <TextInput
                label={t('due_date_task_label')}
                placeholder={t('due_date_placeholder')}
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                  label: { color: textColor, fontWeight: 600, padding: '5px 0' },
                }}
              />
            </Group>
            <Select
              label={t('initial_status_label')}
              value={newTaskStatus}
              onChange={(v) => v && setNewTaskStatus(v as any)}
              data={[
                { value: 'A Fazer', label: t('to_do') },
                { value: 'Em Progresso', label: t('in_progress') },
                { value: 'Revisão', label: t('review') },
                { value: 'Concluído', label: t('completed') },
              ]}
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                label: { color: textColor, fontWeight: 600, padding: '5px 0' },
                dropdown: { backgroundColor: cardBg, color: textColor },
              }}
            />
            <Textarea
              label={t('description_label')}
              placeholder={t('task_desc_placeholder')}
              value={newTaskDesc}
              onChange={(e) => setNewTaskDesc(e.target.value)}
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: accentColor },
                label: { color: textColor, fontWeight: 600, padding: '5px 0' },
              }}
            />
            <Group justify="flex-end" mt="md">
              <Button variant="subtle" color="gray" onClick={() => setNewTaskOpened(false)}>
                {t('cancel')}
              </Button>
              <Button type="submit" className="btn-accent font-college" style={{ backgroundColor: accentColor, color: '#ffffff' }}>
                {t('new_task')}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      {/* 7. MODAL CONTEXT MENU: ESPECIFICAÇÕES E DETALHES COMPLETOS DA TAREFA */}
      <Modal
        opened={openedContextMenuModal}
        onClose={closeContextMenuModal}
        title={
          <Group gap="xs">
            <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} className="font-college" size="lg">
              {t('task_specs_title')}
            </Badge>
          </Group>
        }
        size="1100px"
        centered
        styles={{
          content: { backgroundColor: cardBg, border: `1px solid ${accentColor}`, boxShadow: `0 0 35px ${accentColor}44` },
          header: { backgroundColor: cardBg, color: textColor },
        }}
      >
        {contextTask && (
          <Stack gap="lg">
            {/* Title & Status Header */}
            <Group justify="space-between" align="flex-start" wrap="wrap">
              <div>
                <Title order={2} className="font-college" style={{ color: textColor, fontSize: '1.6rem', padding: '2px 0' }}>
                  {contextTask.task.title}
                </Title>
                <Group gap="xs" mt={6}>
                  <Badge variant="filled" style={{ backgroundColor: accentColor, color: '#ffffff' }} size="sm">
                    {t('project_label')}: {contextTask.projectName}
                  </Badge>
                  <Badge variant="outline" style={{ borderColor: `${accentColor}aa`, color: textColor }} size="sm">
                    {t('corrida_label')}: {contextTask.corridaName}
                  </Badge>
                  <Badge variant="dot" color="orange" size="sm">
                    ID: {contextTask.task.id}
                  </Badge>
                </Group>
              </div>

              <Group gap="xs">
                <Badge
                  size="xl"
                  style={{
                    backgroundColor: contextTask.task.status === 'Concluído' ? accentColor : 'transparent',
                    border: `1.5px solid ${contextTask.task.status === 'Concluído' ? accentColor : cardBorder}`,
                    color: textColor,
                    fontWeight: 800,
                  }}
                >
                  {contextTask.task.status === 'A Fazer'
                    ? t('to_do')
                    : contextTask.task.status === 'Em Progresso'
                    ? t('in_progress')
                    : contextTask.task.status === 'Revisão'
                    ? t('review')
                    : t('completed')}
                </Badge>
              </Group>
            </Group>

            <Divider color={cardBorder} />

            {/* Top 4-Card Informative Metrics Grid */}
            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
              {/* Card 1: Responsáveis */}
              <Paper p="sm" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                <Text size="xs" fw={700} style={{ color: accentColor }} mb={6}>
                  {t('assignee_responsible_label')}:
                </Text>
                <Group gap="xs">
                  {contextTask.task.assignee.split(', ').map((assignee) => {
                    const parts = assignee.trim().split(' ');
                    const initials = parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}` : assignee.substring(0, 2);
                    return (
                      <Badge
                        key={assignee}
                        size="md"
                        variant="outline"
                        style={{ borderColor: accentColor, color: textColor }}
                        leftSection={
                          <Avatar size={20} radius="xl" style={{ backgroundColor: accentColor, color: '#ffffff', fontSize: '10px', fontWeight: 800 }}>
                            {initials.toUpperCase()}
                          </Avatar>
                        }
                      >
                        {assignee}
                      </Badge>
                    );
                  })}
                </Group>
              </Paper>

              {/* Card 2: Data Meta */}
              <Paper p="sm" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                <Text size="xs" fw={700} style={{ color: accentColor }} mb={6}>
                  {t('due_date_label')}:
                </Text>
                <Group gap="xs">
                  <IconClock size={18} color={accentColor} />
                  <Text size="sm" fw={700} style={{ color: textColor }}>
                    {contextTask.task.dueDate}
                  </Text>
                </Group>
              </Paper>

              {/* Card 3: Estimativa & Story Points */}
              <Paper p="sm" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                <Text size="xs" fw={700} style={{ color: accentColor }} mb={6}>
                  {t('effort_estimate_label')}:
                </Text>
                <Group gap="xs">
                  <IconFlame size={18} color={accentColor} />
                  <Badge size="md" variant="filled" style={{ backgroundColor: accentColor, color: '#ffffff' }}>
                    5 Story Points (8h)
                  </Badge>
                </Group>
              </Paper>

              {/* Card 4: Nível de Prioridade */}
              <Paper p="sm" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                <Text size="xs" fw={700} style={{ color: accentColor }} mb={6}>
                  {t('priority_level_label')}:
                </Text>
                <Group gap="xs">
                  <Badge size="md" color="orange" variant="light">
                    ▲ High Priority (Alta)
                  </Badge>
                </Group>
              </Paper>
            </SimpleGrid>

            {/* Main 2-Column Section */}
            <SimpleGrid cols={{ base: 1, md: 12 }} spacing="lg">
              {/* Left Column: Description & Acceptance Criteria (7 Cols) */}
              <Stack gap="md" style={{ gridColumn: 'span 7' }}>
                {/* Full Description */}
                <Paper p="md" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${accentColor}44` }}>
                  <Text size="xs" fw={700} style={{ color: accentColor }} mb={6}>
                    {t('full_description_label')}
                  </Text>
                  <Text size="sm" style={{ color: textColor, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                    {contextTask.task.description || t('no_description')}
                  </Text>
                </Paper>

                {/* Acceptance Criteria & Scrum Checklist */}
                <Paper p="md" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                  <Text size="xs" fw={700} style={{ color: accentColor }} mb="sm">
                    {t('scrum_checklist_label')}:
                  </Text>
                  <Stack gap="xs">
                    <Paper p="xs" radius="xs" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                      <Group gap="xs">
                        <IconCheck size={16} color="#40c057" />
                        <Text size="xs" fw={600} style={{ color: textColor }}>
                          1. Validação de Interface UI Cyberpunk & Tema Neon em todos os estados
                        </Text>
                      </Group>
                    </Paper>
                    <Paper p="xs" radius="xs" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                      <Group gap="xs">
                        <IconCheck size={16} color="#40c057" />
                        <Text size="xs" fw={600} style={{ color: textColor }}>
                          2. Suporte a Internacionalização i18n em Português, Inglês e Espanhol
                        </Text>
                      </Group>
                    </Paper>
                    <Paper p="xs" radius="xs" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                      <Group gap="xs">
                        <IconCheck size={16} color={accentColor} />
                        <Text size="xs" fw={600} style={{ color: textColor }}>
                          3. Homologação final do build sem erros de compilação
                        </Text>
                      </Group>
                    </Paper>
                  </Stack>
                </Paper>
              </Stack>

              {/* Right Column: Comments & Timeline (5 Cols) */}
              <Stack gap="md" style={{ gridColumn: 'span 5' }}>
                {/* Seção de Comentários */}
                <Paper p="md" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                  <Text size="xs" fw={700} style={{ color: accentColor }} mb="xs">
                    {t('comments_history_label')} ({contextTask.task.comments.length}):
                  </Text>

                  <ScrollArea h={180} offsetScrollbars>
                    <Stack gap="xs">
                      {contextTask.task.comments.length > 0 ? (
                        contextTask.task.comments.map((comm) => (
                          <Paper key={comm.id} p="xs" radius="xs" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                            <Group justify="space-between" mb={2}>
                              <Group gap="xs">
                                <Avatar size={20} radius="xl" style={{ backgroundColor: accentColor, color: '#ffffff', fontSize: '9px', fontWeight: 800 }}>
                                  {comm.avatar}
                                </Avatar>
                                <Text size="xs" fw={700} style={{ color: textColor }}>
                                  {comm.author}
                                </Text>
                              </Group>
                              <Text size="10px" style={{ color: subTextColor }}>
                                {comm.date}
                              </Text>
                            </Group>
                            <Text size="xs" style={{ color: textColor, paddingLeft: 28 }}>
                              {comm.text}
                            </Text>
                          </Paper>
                        ))
                      ) : (
                        <Text size="xs" c="dimmed">
                          {t('no_comments_registered')}
                        </Text>
                      )}
                    </Stack>
                  </ScrollArea>

                  {/* Adicionar Novo Comentário Direto */}
                  <Group gap="xs" mt="sm">
                    <TextInput
                      placeholder={t('add_comment_placeholder')}
                      size="xs"
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      style={{ flex: 1 }}
                      styles={{ input: { backgroundColor: cardBg, color: textColor, borderColor: accentColor } }}
                    />
                    <Button size="xs" className="btn-accent" onClick={handleAddCommentContext} style={{ backgroundColor: accentColor, color: '#ffffff' }}>
                      {t('send_comment')}
                    </Button>
                  </Group>
                </Paper>

                {/* Audit Timeline */}
                <Paper p="sm" radius="md" style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}>
                  <Text size="xs" fw={700} style={{ color: accentColor }} mb={4}>
                    {t('audit_history_label')}:
                  </Text>
                  <Text size="xs" style={{ color: subTextColor }}>
                    • {t('created_at_label')} 08/08/2026 14:30 {t('created_by_label')} Carlos Silva
                  </Text>
                  <Text size="xs" style={{ color: subTextColor, marginTop: 2 }}>
                    • Última atualização em 12/08/2026 11:00
                  </Text>
                </Paper>
              </Stack>
            </SimpleGrid>

            <Group justify="flex-end" mt="xs">
              <Button variant="subtle" color="gray" onClick={closeContextMenuModal}>
                {t('close_details')}
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>
    </Stack>
  );
}
