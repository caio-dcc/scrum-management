'use client';

import React, { useState } from 'react';
import {
  Title,
  Text,
  Group,
  Paper,
  SimpleGrid,
  Button,
  Badge,
  Avatar,
  Modal,
  TextInput,
  Select,
  Stack,
  ActionIcon,
  Card,
  MultiSelect,
  Tooltip,
  Tabs,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconPlus,
  IconUsers,
  IconEdit,
  IconUserPlus,
  IconSearch,
  IconCheck,
  IconLayersIntersect,
} from '@tabler/icons-react';
import { useTheme } from '@/context/ThemeContext';

interface Participant {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  teams: string[]; // Belongs to multiple teams!
}

interface Team {
  id: string;
  name: string;
  category: string;
  description: string;
  color: string;
  participantIds: string[];
}

const INITIAL_PARTICIPANTS: Participant[] = [
  { id: 'p1', name: 'Carlos Silva', role: 'Scrum Master', avatar: '', email: 'carlos@coworker.app', teams: ['t1', 't2'] },
  { id: 'p2', name: 'Ana Costa', role: 'Frontend Lead', avatar: '', email: 'ana@coworker.app', teams: ['t1', 't3'] },
  { id: 'p3', name: 'Rodrigo Souza', role: 'Backend Engineer', avatar: '', email: 'rodrigo@coworker.app', teams: ['t2', 't4'] },
  { id: 'p4', name: 'Julia Lima', role: 'UI/UX Designer', avatar: '', email: 'julia@coworker.app', teams: ['t1', 't2', 't3'] },
  { id: 'p5', name: 'Lucas Mendes', role: 'DevOps Architect', avatar: '', email: 'lucas@coworker.app', teams: ['t4'] },
];

const INITIAL_TEAMS: Team[] = [
  {
    id: 't1',
    name: 'Frontend White-Label Core',
    category: 'Engenharia Frontend',
    description: 'Desenvolvimento do design system e componentes customizáveis para clientes B2B.',
    color: '#155D6D',
    participantIds: ['p1', 'p2', 'p4'],
  },
  {
    id: 't2',
    name: 'Architecture & API Platform',
    category: 'Infraestrutura & Backend',
    description: 'APIs performáticas, multi-tenancy e barramento de dados dos processos Scrum.',
    color: '#3b82f6',
    participantIds: ['p1', 'p3', 'p4'],
  },
  {
    id: 't3',
    name: 'Mobile Multi-Platform',
    category: 'Mobile Apps',
    description: 'Aplicativo nativo responsivo para acompanhamento de sprints em tempo real.',
    color: '#10b981',
    participantIds: ['p2', 'p4'],
  },
  {
    id: 't4',
    name: 'QA & Continuous Delivery',
    category: 'DevOps & Qualidade',
    description: 'Automação de testes de regressão, CI/CD e governança de produção.',
    color: '#f59e0b',
    participantIds: ['p3', 'p5'],
  },
];

export default function EquipesPage() {
  const { accentColor, cardBg, subcardBg, textColor, subTextColor, cardBorder, t } = useTheme();
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [categories] = useState<string[]>([
    'Engenharia Frontend',
    'Infraestrutura & Backend',
    'Mobile Apps',
    'DevOps & Qualidade',
    'Design & Produtos',
  ]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>('all');
  const [search, setSearch] = useState('');

  // Modal State for New/Edit Team
  const [openedTeamModal, { open: openTeamModal, close: closeTeamModal }] = useDisclosure(false);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);

  // Form State
  const [teamName, setTeamName] = useState('');
  const [teamCategory, setTeamCategory] = useState('');
  const [teamDesc, setTeamDesc] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  // Modal State for Participants
  const [openedParticipantModal, { open: openParticipantModal, close: closeParticipantModal }] = useDisclosure(false);
  const [newPartName, setNewPartName] = useState('');
  const [newPartRole, setNewPartRole] = useState('');
  const [newPartEmail, setNewPartEmail] = useState('');

  const handleOpenCreateTeam = () => {
    setEditingTeamId(null);
    setTeamName('');
    setTeamCategory(categories[0] || 'Engenharia Frontend');
    setTeamDesc('');
    setSelectedMembers([]);
    openTeamModal();
  };

  const handleOpenEditTeam = (team: Team) => {
    setEditingTeamId(team.id);
    setTeamName(team.name);
    setTeamCategory(team.category);
    setTeamDesc(team.description);
    setSelectedMembers(team.participantIds);
    openTeamModal();
  };

  const handleSaveTeam = () => {
    if (!teamName) return;

    if (editingTeamId) {
      setTeams((prev) =>
        prev.map((t) =>
          t.id === editingTeamId
            ? { ...t, name: teamName, category: teamCategory, description: teamDesc, participantIds: selectedMembers }
            : t
        )
      );
    } else {
      const newTeam: Team = {
        id: `t_${Date.now()}`,
        name: teamName,
        category: teamCategory,
        description: teamDesc,
        color: accentColor,
        participantIds: selectedMembers,
      };
      setTeams((prev) => [...prev, newTeam]);
    }

    // Update participant membership mappings
    setParticipants((prev) =>
      prev.map((p) => {
        const isMember = selectedMembers.includes(p.id);
        const currentTeams = new Set(p.teams);
        if (editingTeamId) {
          if (isMember) currentTeams.add(editingTeamId);
          else currentTeams.delete(editingTeamId);
        }
        return { ...p, teams: Array.from(currentTeams) };
      })
    );

    closeTeamModal();
  };

  const handleAddParticipant = () => {
    if (!newPartName || !newPartEmail) return;
    const newPart: Participant = {
      id: `p_${Date.now()}`,
      name: newPartName,
      role: newPartRole || 'Membro do Time',
      avatar: '',
      email: newPartEmail,
      teams: [],
    };
    setParticipants((prev) => [...prev, newPart]);
    setNewPartName('');
    setNewPartEmail('');
    setNewPartRole('');
    closeParticipantModal();
  };

  const filteredTeams = teams.filter((t) => {
    const matchesCat = selectedCategory === 'all' || !selectedCategory || t.category === selectedCategory;
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <Stack gap="lg" p={{ base: 'xs', sm: 'md' }}>
      {/* Header section */}
      <Paper
        p="lg"
        radius="md"
        style={{
          backgroundColor: cardBg,
          border: `1px solid ${cardBorder}`,
        }}
      >
        <Group justify="space-between" align="center" wrap="wrap">
          <div>
            <Group gap="xs" mb={4}>
              <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} className="font-college">
                {t('flexible_org')}
              </Badge>
              <Badge variant="outline" style={{ borderColor: cardBorder, color: textColor }}>
                {t('multi_team_sub')}
              </Badge>
            </Group>
            <Title order={1} className="font-college" style={{ color: textColor, fontSize: '1.8rem' }}>
              {t('teams_mgmt_title')}
            </Title>
            <Text size="sm" style={{ color: subTextColor, marginTop: 4 }}>
              {t('teams_mgmt_sub')}
            </Text>
          </div>
          <Group gap="xs">
            <Button
              variant="outline"
              onClick={openParticipantModal}
              leftSection={<IconUserPlus size={16} color={accentColor} />}
              style={{ borderColor: accentColor, color: textColor }}
              className="hover-item font-college"
            >
              {t('new_participant')}
            </Button>
            <Button
              leftSection={<IconPlus size={16} />}
              style={{ backgroundColor: accentColor, color: '#ffffff', boxShadow: `0 0 14px ${accentColor}66` }}
              onClick={handleOpenCreateTeam}
              className="hover-item font-college"
            >
              {t('new_team')}
            </Button>
          </Group>
        </Group>
      </Paper>

      {/* Tabs & Search Filter */}
      <Paper p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
        <Group justify="space-between" align="center" wrap="wrap" gap="md">
          <TextInput
            placeholder={t('search_teams_placeholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftSection={<IconSearch size={18} color={accentColor} />}
            style={{ width: '100%', maxWidth: 360 }}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
            }}
          />

          <Group gap="xs">
            <Text size="xs" fw={600} style={{ color: subTextColor }}>
              {t('filter_category')}
            </Text>
            <Select
              value={selectedCategory}
              onChange={setSelectedCategory}
              data={[
                { value: 'all', label: t('all_categories') },
                ...categories.map((c) => ({ value: c, label: c })),
              ]}
              style={{ width: 220 }}
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                dropdown: { backgroundColor: cardBg, color: textColor },
              }}
            />
          </Group>
        </Group>
      </Paper>

      <Tabs defaultValue="teams" color="supportTeal">
        <Tabs.List mb="md" style={{ borderColor: cardBorder }}>
          <Tabs.Tab value="teams" leftSection={<IconUsers size={16} color={accentColor} />} className="font-college" style={{ color: textColor }}>
            {t('teams_tab')} ({filteredTeams.length})
          </Tabs.Tab>
          <Tabs.Tab value="participants" leftSection={<IconLayersIntersect size={16} color={accentColor} />} className="font-college" style={{ color: textColor }}>
            {t('participants_tab')} ({participants.length})
          </Tabs.Tab>
        </Tabs.List>

        {/* TAB 1: TEAMS GRID */}
        <Tabs.Panel value="teams">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
            {filteredTeams.map((team) => {
              const teamMembers = participants.filter((p) => team.participantIds.includes(p.id));

              return (
                <Card
                  key={team.id}
                  p="lg"
                  radius="md"
                  style={{
                    backgroundColor: cardBg,
                    border: `1px solid ${cardBorder}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                  className="hover-item"
                >
                  <div>
                    <Group justify="space-between" align="flex-start" mb="xs">
                      <div>
                        <Group gap="xs" mb={4}>
                          <Badge
                            variant="filled"
                            style={{ backgroundColor: `${accentColor}22`, color: textColor, border: `1px solid ${accentColor}` }}
                            size="xs"
                          >
                            {team.category}
                          </Badge>
                        </Group>
                        <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.25rem' }}>
                          {team.name}
                        </Title>
                      </div>

                      <Group gap={4}>
                        <Tooltip label={t('edit_team')}>
                          <ActionIcon
                            variant="subtle"
                            onClick={() => handleOpenEditTeam(team)}
                            style={{ color: accentColor }}
                          >
                            <IconEdit size={18} />
                          </ActionIcon>
                        </Tooltip>
                      </Group>
                    </Group>

                    <Text size="sm" style={{ color: subTextColor, marginBottom: '1.25rem', minHeight: 40 }}>
                      {team.description}
                    </Text>
                  </div>

                  <div style={{ paddingTop: '0.75rem', borderTop: `1px solid ${cardBorder}` }}>
                    <Group justify="space-between" align="center">
                      <div>
                        <Text size="xs" style={{ color: subTextColor, marginBottom: 4 }}>
                          {t('team_members')} ({teamMembers.length})
                        </Text>
                        <Avatar.Group>
                          {teamMembers.map((m) => (
                            <Tooltip key={m.id} label={`${m.name} (${m.role})`}>
                              <Avatar radius="xl" size={50} style={{ backgroundColor: accentColor, color: '#ffffff', border: 'none', fontSize: '18px', fontWeight: 800 }}>
                                {m.name.split(' ').map((n) => n[0]).join('')}
                              </Avatar>
                            </Tooltip>
                          ))}
                        </Avatar.Group>
                      </div>

                      <Button
                        variant="subtle"
                        size="xs"
                        onClick={() => handleOpenEditTeam(team)}
                        style={{ color: accentColor }}
                        className="font-college"
                      >
                        {t('manage_members')}
                      </Button>
                    </Group>
                  </div>
                </Card>
              );
            })}
          </SimpleGrid>
        </Tabs.Panel>

        {/* TAB 2: PARTICIPANTS & MULTI-TEAM MAPPING */}
        <Tabs.Panel value="participants">
          <Paper p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <Title order={3} className="font-college" mb="xs" style={{ color: textColor, fontSize: '1.2rem' }}>
              {t('participants_matrix')}
            </Title>
            <Text size="xs" style={{ color: subTextColor, marginBottom: '1rem' }}>
              {t('participants_matrix_sub')}
            </Text>

            <Stack gap="sm">
              {participants.map((p) => {
                const memberTeams = teams.filter((t) => t.participantIds.includes(p.id) || p.teams.includes(t.id));

                return (
                  <Paper
                    key={p.id}
                    p="md"
                    radius="sm"
                    style={{ backgroundColor: subcardBg, border: `1px solid ${cardBorder}` }}
                    className="hover-item"
                  >
                    <Group justify="space-between" align="center" wrap="wrap">
                      <Group gap="md">
                        <Avatar radius="xl" style={{ backgroundColor: accentColor, color: '#ffffff', fontSize: '18px', fontWeight: 800 }} size={50}>
                          {p.name.split(' ').map((n) => n[0]).join('')}
                        </Avatar>
                        <div>
                          <Text fw={700} style={{ color: textColor }}>
                            {p.name}
                          </Text>
                          <Text size="xs" style={{ color: subTextColor }}>
                            {p.role} • {p.email}
                          </Text>
                        </div>
                      </Group>

                      <Group gap="xs">
                        <Text size="xs" style={{ color: subTextColor }}>
                          {t('allocated_teams')}
                        </Text>
                        {memberTeams.length === 0 ? (
                          <Badge color="gray" size="xs">{t('no_team')}</Badge>
                        ) : (
                          memberTeams.map((t) => (
                            <Badge key={t.id} style={{ backgroundColor: accentColor, color: '#ffffff' }} size="xs">
                              {t.name}
                            </Badge>
                          ))
                        )}
                      </Group>
                    </Group>
                  </Paper>
                );
              })}
            </Stack>
          </Paper>
        </Tabs.Panel>
      </Tabs>

      {/* Modal to Create/Edit Team */}
      <Modal
        opened={openedTeamModal}
        onClose={closeTeamModal}
        title={
          <Text className="font-college" fw={700} size="lg" style={{ color: textColor }}>
            {editingTeamId ? t('edit_team') : t('create_team')}
          </Text>
        }
        centered
        radius="md"
      >
        <Stack gap="md">
          <TextInput
            label={t('team_name_label')}
            placeholder="Ex: Core Squad, Frontend B2B, Backend Team"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            required
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <Select
            label={t('team_category_label')}
            placeholder="Selecione ou especifique a categoria"
            value={teamCategory}
            onChange={(v) => setTeamCategory(v || '')}
            data={categories.map((c) => ({ value: c, label: c }))}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
              dropdown: { backgroundColor: cardBg, color: textColor },
            }}
          />

          <TextInput
            label={t('team_desc_label')}
            placeholder="Escopo de atuação da equipe"
            value={teamDesc}
            onChange={(e) => setTeamDesc(e.target.value)}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <MultiSelect
            label={t('assign_members_label')}
            placeholder="Selecione os membros do time"
            data={participants.map((p) => ({ value: p.id, label: `${p.name} (${p.role})` }))}
            value={selectedMembers}
            onChange={setSelectedMembers}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
              dropdown: { backgroundColor: cardBg, color: textColor },
            }}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" color="gray" onClick={closeTeamModal}>
              {t('cancel')}
            </Button>
            <Button
              style={{ backgroundColor: accentColor, color: '#ffffff' }}
              onClick={handleSaveTeam}
              leftSection={<IconCheck size={16} />}
              className="font-college"
            >
              {t('save_team')}
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* Modal to Add Participant */}
      <Modal
        opened={openedParticipantModal}
        onClose={closeParticipantModal}
        title={
          <Text className="font-college" fw={700} size="lg" style={{ color: textColor }}>
            {t('register_participant')}
          </Text>
        }
        centered
        radius="md"
      >
        <Stack gap="md">
          <TextInput
            label={t('full_name_label')}
            placeholder="Ex: Fernando Rocha"
            value={newPartName}
            onChange={(e) => setNewPartName(e.target.value)}
            required
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <TextInput
            label={t('email_label')}
            placeholder="fernando@empresa.com"
            value={newPartEmail}
            onChange={(e) => setNewPartEmail(e.target.value)}
            required
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <TextInput
            label={t('scrum_role_label')}
            placeholder="Ex: Product Owner, Developer, Tech Lead"
            value={newPartRole}
            onChange={(e) => setNewPartRole(e.target.value)}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              label: { color: textColor },
            }}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" color="gray" onClick={closeParticipantModal}>
              {t('cancel')}
            </Button>
            <Button
              style={{ backgroundColor: accentColor, color: '#ffffff' }}
              onClick={handleAddParticipant}
              className="font-college"
            >
              {t('register_button')}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}
