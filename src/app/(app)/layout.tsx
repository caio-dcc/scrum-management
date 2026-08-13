'use client';

import React from 'react';
import { AppShell, Burger, Group, Text, Badge } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import AppSidebar from '@/components/layout/AppSidebar';
import GSAPRouteTransition from '@/components/animation/GSAPRouteTransition';
import { useTheme } from '@/context/ThemeContext';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const { bgMode, customBgUrl, accentColor } = useTheme();

  // Compute Layout Container Background Styles uniting Sidebar and AppShell.Main
  const getContainerStyle = (): React.CSSProperties => {
    if (bgMode === 'white') {
      return { backgroundColor: '#E8ECEE', color: '#12171e', minHeight: '100vh' };
    }
    if (bgMode === 'black') {
      return { backgroundColor: '#000000', color: '#E8ECEE', minHeight: '100vh' };
    }
    if (bgMode === 'custom' && customBgUrl) {
      return {
        backgroundImage: `url(${customBgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: '#E8ECEE',
        minHeight: '100vh',
      };
    }
    // Default Dark (#12171e)
    return { backgroundColor: '#12171e', color: '#E8ECEE', minHeight: '100vh' };
  };

  const getMainStyle = (): React.CSSProperties => {
    if (bgMode === 'custom' && customBgUrl) {
      return {
        backgroundColor: 'rgba(18, 23, 30, 0.45)',
        backdropFilter: 'blur(6px)',
        minHeight: '100vh',
        color: '#E8ECEE',
      };
    }
    if (bgMode === 'white') {
      return { backgroundColor: '#E8ECEE', color: '#12171e', minHeight: '100vh' };
    }
    if (bgMode === 'black') {
      return { backgroundColor: '#000000', color: '#E8ECEE', minHeight: '100vh' };
    }
    return { backgroundColor: '#12171e', color: '#E8ECEE', minHeight: '100vh' };
  };

  return (
    <AppShell
      navbar={{
        width: 280,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
      style={getContainerStyle()}
    >
      <AppSidebar />

      {/* Header bar for mobile viewport toggle */}
      <AppShell.Header
        hiddenFrom="sm"
        p="xs"
        style={{
          backgroundColor: bgMode === 'white' ? '#E8ECEE' : bgMode === 'black' ? '#000000' : '#12171e',
          borderColor: 'rgba(232, 236, 238, 0.1)',
        }}
      >
        <Group justify="space-between" align="center">
          <Group>
            <Burger opened={opened} onClick={toggle} size="sm" color={bgMode === 'white' ? '#12171e' : '#E8ECEE'} />
            <Text className="font-college" fw={700} style={{ color: bgMode === 'white' ? '#12171e' : '#E8ECEE' }}>
              CoWorker
            </Text>
          </Group>
          <Badge style={{ backgroundColor: accentColor, color: '#E8ECEE' }} size="xs">
            B2B
          </Badge>
        </Group>
      </AppShell.Header>

      <AppShell.Main style={getMainStyle()}>
        <GSAPRouteTransition>{children}</GSAPRouteTransition>
      </AppShell.Main>
    </AppShell>
  );
}
