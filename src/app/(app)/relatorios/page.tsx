'use client';

import React from 'react';
import {
  Title,
  Text,
  Group,
  Paper,
  Badge,
  Button,
  SimpleGrid,
  Select,
  Stack,
  Card,
  Progress,
  Divider,
} from '@mantine/core';
import {
  IconChartBar,
  IconFlame,
  IconTrendingUp,
  IconDownload,
  IconChecklist,
  IconSparkles,
} from '@tabler/icons-react';
import { useTheme } from '@/context/ThemeContext';

export default function RelatoriosPage() {
  const { accentColor, cardBg, subcardBg, textColor, subTextColor, cardBorder, t } = useTheme();

  const velocityData = [
    { sprint: 'Sprint 20', points: 34, target: 35 },
    { sprint: 'Sprint 21', points: 38, target: 35 },
    { sprint: 'Sprint 22', points: 41, target: 40 },
    { sprint: 'Sprint 23', points: 40, target: 40 },
    { sprint: t('sprint_current'), points: 45, target: 42 },
  ];

  const teamDistribution = [
    { name: 'Frontend White-Label Core', tasks: 18, pct: 40 },
    { name: 'Architecture & API Platform', tasks: 14, pct: 31 },
    { name: 'Mobile Multi-Platform', tasks: 8, pct: 18 },
    { name: 'QA & Continuous Delivery', tasks: 5, pct: 11 },
  ];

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
            <Badge style={{ backgroundColor: accentColor, color: '#ffffff' }} variant="filled" className="font-college" mb={4}>
              {t('analytics_badge')}
            </Badge>
            <Title order={1} className="font-college" style={{ color: textColor, fontSize: '1.8rem' }}>
              {t('reports_title')}
            </Title>
            <Text size="sm" style={{ color: subTextColor, marginTop: 4 }}>
              {t('reports_sub')}
            </Text>
          </div>

          <Group gap="xs">
            <Button
              variant="outline"
              leftSection={<IconDownload size={16} />}
              style={{ borderColor: accentColor, color: textColor }}
              className="hover-item font-college"
            >
              {t('export_pdf')}
            </Button>
          </Group>
        </Group>
      </Paper>

      {/* Top Metrics Cards */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        <Card p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
          <Group justify="space-between">
            <div>
              <Text size="xs" style={{ color: subTextColor }}>{t('avg_velocity')}</Text>
              <Text size="1.8rem" fw={800} style={{ color: textColor, marginTop: 2 }}>
                41.6 Pts / Sprint
              </Text>
              <Text size="xs" style={{ color: accentColor, marginTop: 4, fontWeight: 700 }}>
                {t('avg_velocity_sub')}
              </Text>
            </div>
            <IconFlame size={32} color={accentColor} />
          </Group>
        </Card>

        <Card p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
          <Group justify="space-between">
            <div>
              <Text size="xs" style={{ color: subTextColor }}>{t('on_time_rate')}</Text>
              <Text size="1.8rem" fw={800} style={{ color: textColor, marginTop: 2 }}>
                94.2%
              </Text>
              <Text size="xs" style={{ color: accentColor, marginTop: 4, fontWeight: 700 }}>
                {t('on_time_target')}
              </Text>
            </div>
            <IconTrendingUp size={32} color={accentColor} />
          </Group>
        </Card>

        <Card p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
          <Group justify="space-between">
            <div>
              <Text size="xs" style={{ color: subTextColor }}>{t('total_delivered')}</Text>
              <Text size="1.8rem" fw={800} style={{ color: textColor, marginTop: 2 }}>
                197 {t('tasks_count')}
              </Text>
              <Text size="xs" style={{ color: accentColor, marginTop: 4, fontWeight: 700 }}>
                {t('consolidated_sprints')}
              </Text>
            </div>
            <IconChecklist size={32} color={accentColor} />
          </Group>
        </Card>
      </SimpleGrid>

      {/* Burndown Chart Simulation */}
      <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
        <Group justify="space-between" align="center" mb="md">
          <div>
            <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.2rem' }}>
              {t('burndown_title')}
            </Title>
            <Text size="xs" style={{ color: subTextColor }}>
              {t('reports_sub')}
            </Text>
          </div>

          <Select
            defaultValue="sprint24"
            data={[
              { value: 'sprint24', label: t('sprint_current') },
              { value: 'sprint23', label: 'Sprint 23' },
              { value: 'sprint22', label: 'Sprint 22' },
            ]}
            style={{ width: 180 }}
            styles={{
              input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
              dropdown: { backgroundColor: cardBg, color: textColor },
            }}
          />
        </Group>

        {/* SVG Burndown Chart Representation */}
        <div style={{ width: '100%', height: 260, position: 'relative', marginTop: 16 }}>
          <svg width="100%" height="100%" viewBox="0 0 800 240" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="40" y1="30" x2="780" y2="30" stroke="rgba(128, 128, 128, 0.15)" strokeDasharray="4" />
            <line x1="40" y1="80" x2="780" y2="80" stroke="rgba(128, 128, 128, 0.15)" strokeDasharray="4" />
            <line x1="40" y1="130" x2="780" y2="130" stroke="rgba(128, 128, 128, 0.15)" strokeDasharray="4" />
            <line x1="40" y1="180" x2="780" y2="180" stroke="rgba(128, 128, 128, 0.15)" strokeDasharray="4" />

            {/* Ideal Line (Dashed) */}
            <line x1="40" y1="30" x2="780" y2="210" stroke="#718696" strokeWidth="2" strokeDasharray="6" />

            {/* Actual Burndown Line (Dynamic Accent Color) */}
            <path
              d="M 40 30 L 180 50 L 320 90 L 460 110 L 600 160 L 780 210"
              fill="none"
              stroke={accentColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Accent Glow points */}
            {[
              { x: 40, y: 30 },
              { x: 180, y: 50 },
              { x: 320, y: 90 },
              { x: 460, y: 110 },
              { x: 600, y: 160 },
              { x: 780, y: 210 },
            ].map((pt, i) => (
              <circle key={i} cx={pt.x} cy={pt.y} r="5" fill={textColor} stroke={accentColor} strokeWidth="3" />
            ))}
          </svg>
        </div>

        <Group justify="center" gap="xl" mt="md">
          <Group gap="xs">
            <div style={{ width: 16, height: 3, backgroundColor: '#718696', borderRadius: 2 }} />
            <Text size="xs" style={{ color: subTextColor }}>{t('ideal_burn_line')}</Text>
          </Group>

          <Group gap="xs">
            <div style={{ width: 16, height: 4, backgroundColor: accentColor, borderRadius: 2 }} />
            <Text size="xs" fw={700} style={{ color: textColor }}>{t('actual_team_execution')}</Text>
          </Group>
        </Group>
      </Paper>

      {/* Team Distribution & Velocity Breakdown */}
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        {/* Team Workload */}
        <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
          <Title order={3} className="font-college" mb="md" style={{ color: textColor, fontSize: '1.1rem' }}>
            {t('team_distribution_title')}
          </Title>

          <Stack gap="md">
            {teamDistribution.map((item, idx) => (
              <div key={idx}>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600} style={{ color: textColor }}>
                    {item.name}
                  </Text>
                  <Text size="xs" fw={700} style={{ color: textColor }}>
                    {item.tasks} {t('tasks_count')} ({item.pct}%)
                  </Text>
                </Group>
                <Progress
                  value={item.pct}
                  size="sm"
                  radius="xl"
                  style={{ backgroundColor: subcardBg }}
                  styles={{ section: { backgroundColor: accentColor } }}
                />
              </div>
            ))}
          </Stack>
        </Paper>

        {/* Velocity History */}
        <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
          <Title order={3} className="font-college" mb="md" style={{ color: textColor, fontSize: '1.1rem' }}>
            {t('velocity_history_title')}
          </Title>

          <Stack gap="sm">
            {velocityData.map((v, idx) => (
              <div key={idx}>
                <Group justify="space-between" mb={4}>
                  <Text size="xs" fw={600} style={{ color: textColor }}>
                    {v.sprint}
                  </Text>
                  <Text size="xs" fw={700} style={{ color: textColor }}>
                    {v.points} / {v.target} pts
                  </Text>
                </Group>
                <Progress
                  value={(v.points / 50) * 100}
                  size="md"
                  radius="xl"
                  style={{ backgroundColor: subcardBg }}
                  styles={{ section: { backgroundColor: accentColor } }}
                />
              </div>
            ))}
          </Stack>
        </Paper>
      </SimpleGrid>
    </Stack>
  );
}
