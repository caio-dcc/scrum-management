import { createTheme, MantineColorsTuple } from '@mantine/core';

// Custom Mantine 10-shade color array for #155D6D (support accent)
const supportTeal: MantineColorsTuple = [
  '#e5f8fa',
  '#c7eef3',
  '#8fdce7',
  '#53c9da',
  '#27b9ce',
  '#155D6D', // Primary Support Accent
  '#135362',
  '#104451',
  '#0d3641',
  '#09262e',
];

// Dark background palette based on #12171e
const darkBgColors: MantineColorsTuple = [
  '#E8ECEE',
  '#cfd6db',
  '#a2b0ba',
  '#718696',
  '#4a6073',
  '#2a3b4c',
  '#1d2733',
  '#18212c',
  '#12171e', // Core Background #12171e
  '#0a0e13',
];

export const theme = createTheme({
  primaryColor: 'supportTeal',
  colors: {
    supportTeal,
    darkBg: darkBgColors,
  },
  fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  headings: {
    fontFamily: "'Graduate', 'Octin College', 'College', serif",
    fontWeight: '700',
  },
  defaultRadius: 'md',
  components: {
    AppShell: {
      styles: {
        root: {
          backgroundColor: '#12171e',
          color: '#E8ECEE',
        },
        navbar: {
          backgroundColor: '#12171e',
          borderColor: 'rgba(232, 236, 238, 0.08)',
        },
        header: {
          backgroundColor: '#12171e',
          borderColor: 'rgba(232, 236, 238, 0.08)',
        },
        main: {
          backgroundColor: '#12171e',
          color: '#E8ECEE',
        },
      },
    },
    Paper: {
      styles: {
        root: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
          borderColor: 'rgba(232, 236, 238, 0.08)',
        },
      },
    },
    Card: {
      styles: {
        root: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
          borderColor: 'rgba(232, 236, 238, 0.08)',
        },
      },
    },
    Modal: {
      styles: {
        content: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
          border: '1px solid rgba(232, 236, 238, 0.12)',
        },
        header: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
        },
      },
    },
    Drawer: {
      styles: {
        content: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
        },
        header: {
          backgroundColor: '#161d26',
          color: '#E8ECEE',
        },
      },
    },
  },
});
