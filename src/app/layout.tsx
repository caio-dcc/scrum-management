import React from 'react';
import type { Metadata } from 'next';
import { ColorSchemeScript, MantineProvider } from '@mantine/core';
import { theme } from '@/theme/theme';
import { ThemeProvider } from '@/context/ThemeContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'CoWorker - Scrum Management',
  description:
    'CoWorker é o sistema definitivo de gestão Scrum para times ágeis. Gestão de equipes maleável, processos versionados, métricas e relatórios.',
  keywords: [
    'Scrum',
    'Agile',
    'Gestão de Equipes',
    'Sprints',
    'CoWorker',
  ],
  authors: [{ name: 'CoWorker Systems' }],
  openGraph: {
    title: 'CoWorker - Scrum Management',
    description:
      'Eleve a produtividade dos seus times com governança Scrum personalizável, relatórios de velocidade e gestão flexível.',
    siteName: 'CoWorker',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-mantine-color-scheme="dark">
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="dark">
          <ThemeProvider>{children}</ThemeProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
