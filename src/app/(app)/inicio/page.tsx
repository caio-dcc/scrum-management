'use client';

import React from 'react';
import {
  Title,
  Text,
  Group,
  Paper,
  SimpleGrid,
  Badge,
  Progress,
  Stack,
  Table,
  Button,
  Card,
  ThemeIcon,
} from '@mantine/core';
import {
  IconRocket,
  IconChecklist,
  IconFlame,
  IconUsers,
  IconArrowUpRight,
  IconPlus,
  IconClock,
  IconCircleCheck,
} from '@tabler/icons-react';
import { useTheme } from '@/context/ThemeContext';

export default function InicioPage() {
  const { accentColor, cardBg, subcardBg, textColor, subTextColor, cardBorder, t } = useTheme();

  const stats = [
    { title: t('active_sprint'), value: 'v1.4.0 (Sprint 24)', sub: `7 ${t('days_remaining')}`, icon: IconRocket },
    { title: t('completed_tasks'), value: '38 / 45', sub: `84% ${t('progress')}`, icon: IconChecklist },
    { title: t('avg_velocity'), value: '42 pts', sub: '+12% vs. sprint anterior', icon: IconFlame },
    { title: t('active_teams'), value: `4 ${t('equipes')}`, sub: `28 ${t('participants')}`, icon: IconUsers },
  ];

  const myTasks = [
    { id: 'CW-102', title: 'Implementar renderização Client-Side na Sidebar', team: 'Frontend Core', priority: 'Alta', status: t('in_progress') },
    { id: 'CW-105', title: 'Ajustar validação de SEO no Server Component de Login', team: 'SEO & Performance', priority: 'Média', status: t('review') },
    { id: 'CW-108', title: 'Modelar backend flexível de Equipes White-Label', team: 'Core Architecture', priority: 'Crítica', status: t('to_do') },
    { id: 'CW-112', title: 'Criar visualizador de Burndown Chart', team: 'Analytics', priority: 'Baixa', status: t('completed') },
  ];

  return (
    <Stack gap="lg" p={{ base: 'xs', sm: 'md' }}>
      {/* Header Banner */}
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
            <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} variant="filled" className="font-college" mb={6}>
              {t('scrum_panel')}
            </Badge>
            <Title order={1} className="font-college" style={{ color: textColor, fontSize: '1.8rem' }}>
              {t('welcome_message')}
            </Title>
            <Text size="sm" style={{ color: subTextColor, marginTop: 4 }}>
              {t('welcome_sub')}
            </Text>
          </div>
          <Group gap="xs">
            <Button
              leftSection={<IconPlus size={16} />}
              style={{ backgroundColor: accentColor, color: '#ffffff', boxShadow: `0 0 14px ${accentColor}66` }}
              className="hover-item font-college"
            >
              {t('new_task')}
            </Button>
          </Group>
        </Group>
      </Paper>

      {/* Metrics Grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card
              key={idx}
              p="md"
              radius="md"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${cardBorder}`,
              }}
              className="hover-item"
            >
              <Group justify="space-between" align="flex-start">
                <div>
                  <Text size="xs" style={{ color: subTextColor, fontWeight: 600 }}>
                    {stat.title}
                  </Text>
                  <Text size="xl" fw={800} style={{ color: textColor, marginTop: 4 }}>
                    {stat.value}
                  </Text>
                  <Text size="xs" style={{ color: accentColor, marginTop: 4, fontWeight: 700 }}>
                    {stat.sub}
                  </Text>
                </div>
                <ThemeIcon radius="md" size="lg" style={{ backgroundColor: `${accentColor}22`, color: textColor }}>
                  <Icon size={22} color={accentColor} />
                </ThemeIcon>
              </Group>
            </Card>
          );
        })}
      </SimpleGrid>

      {/* Current Sprint Progress Bar */}
      <Paper
        p="md"
        radius="md"
        style={{
          backgroundColor: cardBg,
          border: `1px solid ${cardBorder}`,
        }}
      >
        <Group justify="space-between" mb="xs">
          <div>
            <Group gap="xs">
              <Text className="font-college" fw={700} style={{ color: textColor }}>
                {t('sprint_progress_title')}
              </Text>
              <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} size="xs">
                {t('in_progress_badge')}
              </Badge>
            </Group>
            <Text size="xs" style={{ color: subTextColor }}>
              {t('sprint_auto_finish_sub')}
            </Text>
          </div>
          <Text size="sm" fw={700} style={{ color: accentColor }}>
            84% {t('completed_pct')}
          </Text>
        </Group>

        <Progress
          value={84}
          color="supportTeal"
          size="lg"
          radius="xl"
          animated
          style={{ backgroundColor: subcardBg }}
        />

        <Group justify="space-between" mt="xs" style={{ fontSize: '0.8rem', color: subTextColor }}>
          <span>{t('start_label')}: 01/08/2026</span>
          <span>{t('target_label')}: Encerramento do pacote v1.4.0</span>
          <span>{t('forecast_label')}: 17/08/2026</span>
        </Group>
      </Paper>

      {/* Tasks Table */}
      <Paper
        p="md"
        radius="md"
        style={{
          backgroundColor: cardBg,
          border: `1px solid ${cardBorder}`,
        }}
      >
        <Group justify="space-between" mb="md">
          <div>
            <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.2rem' }}>
              {t('my_assigned_tasks')}
            </Title>
            <Text size="xs" style={{ color: subTextColor }}>
              {t('assigned_sub')}
            </Text>
          </div>
          <Button variant="subtle" size="xs" style={{ color: accentColor }} rightSection={<IconArrowUpRight size={14} />}>
            {t('view_all_board')}
          </Button>
        </Group>

        <Table highlightOnHover style={{ color: textColor }}>
          <Table.Thead style={{ borderBottom: `1px solid ${cardBorder}` }}>
            <Table.Tr>
              <Table.Th style={{ color: subTextColor }}>ID</Table.Th>
              <Table.Th style={{ color: subTextColor }}>{t('task_title_label')}</Table.Th>
              <Table.Th style={{ color: subTextColor }}>{t('team')}</Table.Th>
              <Table.Th style={{ color: subTextColor }}>{t('priority')}</Table.Th>
              <Table.Th style={{ color: subTextColor }}>{t('status')}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {myTasks.map((task) => (
              <Table.Tr key={task.id} style={{ borderBottom: `1px solid ${cardBorder}` }}>
                <Table.Td fw={700} style={{ color: accentColor }}>
                  {task.id}
                </Table.Td>
                <Table.Td style={{ color: textColor }}>{task.title}</Table.Td>
                <Table.Td>
                  <Badge variant="outline" style={{ borderColor: cardBorder, color: textColor }} size="xs">
                    {task.team}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Badge
                    variant="outline"
                    style={{
                      borderColor: cardBorder,
                      color: textColor,
                      backgroundColor: subcardBg,
                    }}
                    size="xs"
                  >
                    {task.priority}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Group gap={6}>
                    {task.status === 'Concluído' ? (
                      <IconCircleCheck size={16} color="#40c057" />
                    ) : (
                      <IconClock size={16} color={accentColor} />
                    )}
                    <Text size="xs" fw={600} style={{ color: textColor }}>
                      {task.status}
                    </Text>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Stack>
  );
}
