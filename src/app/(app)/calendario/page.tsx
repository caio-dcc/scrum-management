'use client';

import React, { useState } from 'react';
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
  ActionIcon,
  Tooltip,
} from '@mantine/core';
import {
  IconChevronLeft,
  IconChevronRight,
} from '@tabler/icons-react';

import { useTheme } from '@/context/ThemeContext';

interface CalendarEvent {
  day: number;
  titleKey: string;
  defaultTitle: string;
  type: 'release' | 'sprint_end' | 'review' | 'planning';
  version: string;
  team: string;
}

const EVENTS: CalendarEvent[] = [
  { day: 5, titleKey: 'review', defaultTitle: 'Sprint Review & Demo', type: 'review', version: 'v1.3.0', team: 'Architecture & API Platform' },
  { day: 10, titleKey: 'planning', defaultTitle: 'Planejamento de Sprint', type: 'planning', version: 'v1.4.0', team: 'Frontend White-Label Core' },
  { day: 17, titleKey: 'release', defaultTitle: 'Release Alvo Pacote v1.4.0', type: 'release', version: 'v1.4.0', team: 'Frontend White-Label Core' },
  { day: 22, titleKey: 'sprint_end', defaultTitle: 'Encerramento Automático v1.4.0', type: 'sprint_end', version: 'v1.4.0', team: 'QA & Continuous Delivery' },
  { day: 28, titleKey: 'planning', defaultTitle: 'Kick-off v1.5.0 Notificações', type: 'planning', version: 'v1.5.0', team: 'Mobile Multi-Platform' },
];

export default function CalendarioPage() {
  const { accentColor, cardBg, subcardBg, textColor, subTextColor, cardBorder, language, t } = useTheme();

  // ALWAYS opens on the real current date / month!
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [selectedTeam, setSelectedTeam] = useState<string | null>('all');

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonthCount = new Date(year, month + 1, 0).getDate();
  const daysInMonth = Array.from({ length: daysInMonthCount }, (_, i) => i + 1);

  // Dynamic Weekday Headers per language
  const weekDays =
    language === 'en'
      ? ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
      : language === 'es'
      ? ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB']
      : ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

  // Dynamic Month Title per language
  const localeStr = language === 'en' ? 'en-US' : language === 'es' ? 'es-ES' : 'pt-BR';
  const monthTitle = currentDate
    .toLocaleDateString(localeStr, { month: 'long', year: 'numeric' })
    .toUpperCase();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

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
              {t('delivery_schedule')}
            </Badge>
            <Title order={1} className="font-college" style={{ color: textColor, fontSize: '1.8rem' }}>
              {t('calendar_title')}
            </Title>
            <Text size="sm" style={{ color: subTextColor, marginTop: 4 }}>
              {t('calendar_sub')}
            </Text>
          </div>

          <Group gap="xs">
            <Select
              value={selectedTeam}
              onChange={setSelectedTeam}
              data={[
                { value: 'all', label: t('all_teams') },
                { value: 'Frontend White-Label Core', label: 'Frontend White-Label' },
                { value: 'Architecture & API Platform', label: 'Architecture & API' },
                { value: 'Mobile Multi-Platform', label: 'Mobile' },
              ]}
              styles={{
                input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                dropdown: { backgroundColor: cardBg, color: textColor },
              }}
            />
          </Group>
        </Group>
      </Paper>

      {/* Calendar Controls */}
      <Paper p="md" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
        <Group justify="space-between" align="center" mb="md" wrap="wrap">
          <Group gap="xs">
            <ActionIcon onClick={handlePrevMonth} variant="subtle" color="gray" style={{ color: textColor }}>
              <IconChevronLeft size={20} />
            </ActionIcon>

            <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.3rem', minWidth: 180, textAlign: 'center' }}>
              {monthTitle}
            </Title>

            <ActionIcon onClick={handleNextMonth} variant="subtle" color="gray" style={{ color: textColor }}>
              <IconChevronRight size={20} />
            </ActionIcon>
          </Group>

          <Group gap="xs">
            <Badge color="red" variant="dot">{t('release_badge')}</Badge>
            <Badge color="teal" variant="dot">{t('version_end_badge')}</Badge>
            <Badge color="blue" variant="dot">{t('review_badge')}</Badge>
            <Badge color="gray" variant="dot">{t('planning_badge')}</Badge>
          </Group>
        </Group>

        {/* Days of Week Header */}
        <SimpleGrid cols={7} spacing="xs" mb="xs">
          {weekDays.map((wd, i) => (
            <Text key={i} ta="center" size="xs" fw={700} className="font-college" style={{ color: subTextColor }}>
              {wd}
            </Text>
          ))}
        </SimpleGrid>

        {/* Month Days Grid */}
        <SimpleGrid cols={7} spacing="xs">
          {daysInMonth.map((day) => {
            const dayEvents = EVENTS.filter((e) => e.day === day && (selectedTeam === 'all' || e.team === selectedTeam));
            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            return (
              <Paper
                key={day}
                p="xs"
                radius="xs"
                style={{
                  backgroundColor: isToday ? `${accentColor}22` : subcardBg,
                  border: isToday ? `1.5px solid ${accentColor}` : `1px solid ${cardBorder}`,
                  minHeight: 100,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                className="hover-item"
              >
                <Group justify="space-between" align="center">
                  <Text
                    size="xs"
                    fw={700}
                    style={{
                      color: isToday ? '#ffffff' : textColor,
                      backgroundColor: isToday ? accentColor : 'transparent',
                      borderRadius: '50%',
                      width: 24,
                      height: 24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {day}
                  </Text>
                  {isToday && (
                    <Badge size="10px" style={{ backgroundColor: accentColor, color: '#ffffff' }} variant="filled">
                      {t('today')}
                    </Badge>
                  )}
                </Group>

                <Stack gap={4} mt={4}>
                  {dayEvents.map((ev, idx) => (
                    <Tooltip key={idx} label={`${ev.defaultTitle} - ${ev.team}`}>
                      <Paper
                        p={4}
                        radius="xs"
                        style={{
                          backgroundColor:
                            ev.type === 'release'
                              ? 'rgba(239, 68, 68, 0.2)'
                              : ev.type === 'sprint_end'
                              ? `${accentColor}33`
                              : 'rgba(59, 130, 246, 0.2)',
                          borderLeft:
                            ev.type === 'release'
                              ? '3px solid #ef4444'
                              : ev.type === 'sprint_end'
                              ? `3px solid ${accentColor}`
                              : '3px solid #3b82f6',
                        }}
                      >
                        <Text size="10px" fw={700} style={{ color: textColor }} truncate>
                          {ev.defaultTitle}
                        </Text>
                      </Paper>
                    </Tooltip>
                  ))}
                </Stack>
              </Paper>
            );
          })}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}
