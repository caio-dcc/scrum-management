'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  AppShell,
  Group,
  Text,
  UnstyledButton,
  Stack,
  Avatar,
  Tooltip,
  Divider,
  ActionIcon,
} from '@mantine/core';
import {
  IconHome,
  IconUsers,
  IconCalendar,
  IconSettings,
  IconChartBar,
  IconLogout,
  IconBuilding,
  IconChevronRight,
  IconFolder,
} from '@tabler/icons-react';
import { gsap } from 'gsap';
import { useTheme } from '@/context/ThemeContext';

const NAV_ITEMS = [
  { key: 'inicio', label: 'Início', icon: IconHome, href: '/inicio' },
  { key: 'equipes', label: 'Equipes', icon: IconUsers, href: '/equipes' },
  { key: 'projetos', label: 'Projetos', icon: IconFolder, href: '/projetos' },
  { key: 'calendario', label: 'Calendário', icon: IconCalendar, href: '/calendario' },
  { key: 'configuracoes', label: 'Configurações', icon: IconSettings, href: '/configuracoes' },
  { key: 'relatorios', label: 'Relatórios', icon: IconChartBar, href: '/relatorios' },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { accentColor, orgName, bgMode, customBgUrl, profileAvatarUrl, userName, t } = useTheme();
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Dynamic Sidebar Navbar Styling according to bgMode
  const getSidebarNavbarStyle = (): React.CSSProperties => {
    if (bgMode === 'white') {
      return {
        width: 280,
        backgroundColor: '#ffffff',
        borderColor: 'rgba(18, 23, 30, 0.12)',
        color: '#12171e',
      };
    }
    if (bgMode === 'black') {
      return {
        width: 280,
        backgroundColor: '#06080a',
        borderColor: 'rgba(232, 236, 238, 0.1)',
        color: '#E8ECEE',
      };
    }
    if (bgMode === 'custom' && customBgUrl) {
      return {
        width: 280,
        backgroundColor: 'rgba(18, 23, 30, 0.78)',
        backdropFilter: 'blur(16px)',
        borderColor: 'rgba(232, 236, 238, 0.12)',
        color: '#E8ECEE',
      };
    }
    // Default Dark
    return {
      width: 280,
      backgroundColor: '#12171e',
      borderColor: 'rgba(232, 236, 238, 0.08)',
      color: '#E8ECEE',
    };
  };

  const isLightText = bgMode !== 'white';

  // GSAP animation for active nav item
  useEffect(() => {
    if (!navContainerRef.current) return;

    const activeElement = navContainerRef.current.querySelector('[data-active="true"]');
    if (activeElement) {
      gsap.fromTo(
        activeElement,
        { scale: 0.98, opacity: 0.7 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.25,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [pathname, accentColor, bgMode]);

  return (
    <AppShell.Navbar p="md" style={getSidebarNavbarStyle()}>
      <Stack justify="space-between" h="100%">
        <Stack gap="xs">
          {/* Header Brand - Centered CoWorker */}
          <div style={{ paddingBottom: '0.75rem', borderBottom: '1px solid rgba(232, 236, 238, 0.1)' }}>
            <Text
              className="font-college"
              ta="center"
              mb={8}
              style={{
                fontSize: '1.6rem',
                fontWeight: 800,
                color: isLightText ? '#E8ECEE' : '#12171e',
                letterSpacing: '0.05em',
              }}
            >
              CoWorker
            </Text>

            <UnstyledButton
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem',
                borderRadius: '8px',
                backgroundColor: isLightText ? '#161d26' : '#ffffff',
                border: `1px solid ${accentColor}44`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
              className="hover-item"
            >
              <Group gap="12px">
                <IconBuilding size={18} color={accentColor} />
                <div>
                  <Text size="xs" fw={700} style={{ color: isLightText ? '#E8ECEE' : '#12171e' }}>
                    {orgName}
                  </Text>
                  <Text size="10px" style={{ color: isLightText ? '#9aa8b6' : '#556575' }}>
                    Plano Enterprise
                  </Text>
                </div>
              </Group>
              <IconChevronRight size={14} color="#718696" />
            </UnstyledButton>
          </div>

          {/* Navigation Links Spanning 100% Sidebar Width */}
          <Stack gap={6} mt={6} ref={navContainerRef} style={{ width: '100%' }}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ textDecoration: 'none', width: '100%', display: 'block' }}
                >
                  <UnstyledButton
                    data-active={isActive ? 'true' : 'false'}
                    className="sidebar-nav-btn"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.9rem',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      backgroundColor: isActive ? accentColor : 'rgba(232, 236, 238, 0)',
                      color: '#E8ECEE',
                      boxShadow: isActive ? `0 0 18px ${accentColor}77` : '0 0 0px rgba(0, 0, 0, 0)',
                      border: `1px solid ${isActive ? accentColor : 'rgba(232, 236, 238, 0)'}`,
                      transition: 'all 0.55s ease-in-out',
                    }}
                  >
                    <Icon size={20} color={isActive ? '#ffffff' : accentColor} style={{ flexShrink: 0 }} />
                    <Text
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: isActive ? '#ffffff' : isLightText ? '#E8ECEE' : '#12171e',
                        lineHeight: 1.2,
                        flex: 1,
                      }}
                    >
                      {t(item.key as any)}
                    </Text>

                    {/* Active Glow Dot */}
                    {isActive && (
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: '#ffffff',
                          boxShadow: '0 0 8px #ffffff',
                          flexShrink: 0,
                          marginLeft: 'auto',
                        }}
                      />
                    )}
                  </UnstyledButton>
                </Link>
              );
            })}
          </Stack>
        </Stack>

        {/* User Profile Footer */}
        <div>
          <Divider mb="sm" color="rgba(232, 236, 238, 0.1)" />
          <Group justify="space-between" align="center">
            <Group gap="12px">
              <Avatar
                radius="xl"
                size="md"
                src={profileAvatarUrl || null}
                alt={userName || 'Carlos Silva'}
                style={{ backgroundColor: accentColor, color: '#E8ECEE', fontWeight: 700 }}
              >
                {!profileAvatarUrl && (userName ? userName.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) : 'CS')}
              </Avatar>
              <div>
                <Text size="xs" fw={700} style={{ color: isLightText ? '#E8ECEE' : '#12171e' }}>
                  {userName || 'Carlos Silva'}
                </Text>
                <Text size="10px" style={{ color: isLightText ? '#9aa8b6' : '#556575' }}>
                  Scrum Master / Admin
                </Text>
              </div>
            </Group>

            <Tooltip label={t('logout')}>
              <ActionIcon
                variant="subtle"
                color="gray"
                onClick={() => router.push('/')}
                style={{ color: isLightText ? '#9aa8b6' : '#556575' }}
                className="hover-item"
              >
                <IconLogout size={18} color="#718696" />
              </ActionIcon>
            </Tooltip>
          </Group>
        </div>
      </Stack>
    </AppShell.Navbar>
  );
}
