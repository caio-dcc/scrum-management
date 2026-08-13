'use client';

import React, { useState } from 'react';
import {
  Title,
  Text,
  Group,
  Paper,
  Badge,
  Button,
  TextInput,
  Switch,
  Select,
  Stack,
  ColorInput,
  Tabs,
  Avatar,
  Divider,
  SimpleGrid,
  FileButton,
  Image,
  ActionIcon,
  Tooltip,
} from '@mantine/core';
import {
  IconSettings,
  IconPalette,
  IconAdjustments,
  IconUser,
  IconCheck,
  IconBuilding,
  IconSparkles,
  IconShieldLock,
  IconPhoto,
  IconMoon,
  IconSun,
  IconTrash,
  IconWorld,
  IconCamera,
  IconUpload,
} from '@tabler/icons-react';
import { useTheme, BgMode } from '@/context/ThemeContext';

const PRESET_NEON_COLORS = [
  { name: 'Teal CoWorker (Padrão)', hex: '#155D6D' },
  { name: 'Cyan Electric Neon', hex: '#00f3ff' },
  { name: 'Purple Cyber Neon', hex: '#a855f7' },
  { name: 'Emerald Lime Neon', hex: '#10b981' },
  { name: 'Hot Pink Magenta', hex: '#ff007f' },
  { name: 'Golden Amber Neon', hex: '#f59e0b' },
  { name: 'Crimson Red Neon', hex: '#ef4444' },
  { name: 'Vibrant Blue Neon', hex: '#3b82f6' },
  { name: 'Indigo Neon', hex: '#6366f1' },
  { name: 'Neon Orange', hex: '#ff6b00' },
];

export default function ConfiguracoesPage() {
  const {
    accentColor,
    setAccentColor,
    orgName,
    setOrgName,
    requireAdminAuth,
    setRequireAdminAuth,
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
  } = useTheme();

  const [systemTitle, setSystemTitle] = useState('CoWorker System');
  const [autoFinishVersion, setAutoFinishVersion] = useState(true);
  const [allowMultiTeam, setAllowMultiTeam] = useState(true);
  const [sprintDuration, setSprintDuration] = useState('2 semanas');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleUploadProfilePhoto = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setProfileAvatarUrl(result);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setCustomBgUrl(result);
        setBgMode('custom');
      }
    };
    reader.readAsDataURL(file);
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
              {t('config_badge')}
            </Badge>
            <Title order={1} className="font-college" style={{ color: textColor, fontSize: '1.8rem' }}>
              {t('config_title')}
            </Title>
            <Text size="sm" style={{ color: subTextColor, marginTop: 4 }}>
              {t('config_subtitle')}
            </Text>
          </div>

          <Button
            leftSection={<IconCheck size={16} />}
            style={{ backgroundColor: accentColor, color: '#ffffff' }}
            onClick={handleSave}
            className="hover-item font-college"
          >
            {savedSuccess ? t('saved_success') : t('save_button')}
          </Button>
        </Group>
      </Paper>

      {/* Tabs Layout */}
      <Tabs defaultValue="whitelabel" color="supportTeal">
        <Tabs.List mb="md" style={{ borderColor: cardBorder }}>
          <Tabs.Tab value="whitelabel" leftSection={<IconPalette size={16} />} className="font-college" style={{ color: textColor }}>
            {t('whitelabel_tab')}
          </Tabs.Tab>
          <Tabs.Tab value="scrum" leftSection={<IconAdjustments size={16} />} className="font-college" style={{ color: textColor }}>
            {t('scrum_rules_tab')}
          </Tabs.Tab>
          <Tabs.Tab value="profile" leftSection={<IconUser size={16} />} className="font-college" style={{ color: textColor }}>
            {t('profile_tab')}
          </Tabs.Tab>
        </Tabs.List>

        {/* TAB 1: BRANDING, NEON COLORS, I18N & BACKGROUND MODES */}
        <Tabs.Panel value="whitelabel">
          <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <Title order={3} className="font-college" mb="md" style={{ color: textColor, fontSize: '1.2rem' }}>
              {t('bg_section_title')}
            </Title>
            <Text size="xs" style={{ color: subTextColor, marginBottom: 12 }}>
              {t('bg_section_desc')}
            </Text>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md" mb="lg">
              {/* Option 1: Escuro Padrão */}
              <Paper
                className="keep-dark"
                p="md"
                radius="md"
                onClick={() => setBgMode('dark')}
                style={{
                  backgroundColor: '#12171e',
                  border: bgMode === 'dark' ? `2px solid ${accentColor}` : '1px solid rgba(232, 236, 238, 0.15)',
                  boxShadow: bgMode === 'dark' ? `0 0 14px ${accentColor}88` : 'none',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <IconMoon size={24} color={accentColor} style={{ marginBottom: 4 }} />
                <Text size="sm" fw={700} style={{ color: '#E8ECEE' }}>
                  {t('dark_mode')}
                </Text>
                <Text size="10px" style={{ color: '#9aa8b6' }}>
                  #12171e (Dark clássico CoWorker)
                </Text>
              </Paper>

              {/* Option 2: Branco da Paleta */}
              <Paper
                className="keep-white"
                p="md"
                radius="md"
                onClick={() => setBgMode('white')}
                style={{
                  backgroundColor: '#ffffff',
                  border: bgMode === 'white' ? `2px solid ${accentColor}` : '1px solid rgba(18, 23, 30, 0.2)',
                  boxShadow: bgMode === 'white' ? `0 0 14px ${accentColor}88` : 'none',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <IconSun size={24} color={accentColor} style={{ marginBottom: 4 }} />
                <Text size="sm" fw={700} style={{ color: '#12171e' }}>
                  {t('white_mode')}
                </Text>
                <Text size="10px" style={{ color: '#4b5768' }}>
                  #E8ECEE (Clean White Contrast)
                </Text>
              </Paper>

              {/* Option 3: Preto Absoluto */}
              <Paper
                className="keep-dark"
                p="md"
                radius="md"
                onClick={() => setBgMode('black')}
                style={{
                  backgroundColor: '#000000',
                  border: bgMode === 'black' ? `2px solid ${accentColor}` : '1px solid rgba(232, 236, 238, 0.15)',
                  boxShadow: bgMode === 'black' ? `0 0 14px ${accentColor}88` : 'none',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <IconMoon size={24} color="#ffffff" style={{ marginBottom: 4 }} />
                <Text size="sm" fw={700} style={{ color: '#ffffff' }}>
                  {t('black_mode')}
                </Text>
                <Text size="10px" style={{ color: '#9aa8b6' }}>
                  #000000 (Pure Deep Black)
                </Text>
              </Paper>

              {/* Option 4: Foto Customizada */}
              <Paper
                className="keep-dark"
                p="md"
                radius="md"
                onClick={() => setBgMode('custom')}
                style={{
                  backgroundColor: '#1a222d',
                  border: bgMode === 'custom' ? `2px solid ${accentColor}` : '1px solid rgba(232, 236, 238, 0.15)',
                  boxShadow: bgMode === 'custom' ? `0 0 14px ${accentColor}88` : 'none',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <IconPhoto size={24} color={accentColor} style={{ marginBottom: 4 }} />
                <Text size="sm" fw={700} style={{ color: '#E8ECEE' }}>
                  {t('custom_mode')}
                </Text>
                <Text size="10px" style={{ color: '#9aa8b6' }}>
                  Wallpaper Salvo no Navegador
                </Text>
              </Paper>
            </SimpleGrid>

            {/* Custom Photo Upload Section */}
            {bgMode === 'custom' && (
              <Paper p="md" radius="md" mb="lg" style={{ backgroundColor: subcardBg, border: `1px solid ${accentColor}66` }}>
                <Group justify="space-between" align="center" wrap="wrap">
                  <div>
                    <Text size="sm" fw={700} style={{ color: textColor }}>
                      Upload do Wallpaper Personalizado:
                    </Text>
                    <Text size="xs" style={{ color: subTextColor }}>
                      Selecione uma imagem do computador para usar como fundo contínuo da barra de navegação e do painel principal.
                    </Text>
                  </div>

                  <Group gap="xs">
                    <FileButton onChange={handleFileUpload} accept="image/png,image/jpeg,image/webp">
                      {(props) => (
                        <Button
                          {...props}
                          size="xs"
                          style={{ backgroundColor: accentColor, color: '#ffffff' }}
                          leftSection={<IconPhoto size={14} />}
                        >
                          Escolher Foto
                        </Button>
                      )}
                    </FileButton>

                    {customBgUrl && (
                      <Button
                        size="xs"
                        variant="outline"
                        color="red"
                        onClick={() => {
                          setCustomBgUrl('');
                          setBgMode('dark');
                        }}
                        leftSection={<IconTrash size={14} />}
                      >
                        Remover Foto
                      </Button>
                    )}
                  </Group>
                </Group>

                {customBgUrl && (
                  <Group gap="md" mt="md" align="center">
                    <Image
                      src={customBgUrl}
                      alt="Wallpaper Customizado"
                      w={120}
                      h={70}
                      radius="sm"
                      style={{ border: `1px solid ${accentColor}` }}
                    />
                    <Text size="xs" style={{ color: '#40c057', fontWeight: 600 }}>
                      ✓ Imagem ativa e salva no navegador!
                    </Text>
                  </Group>
                )}
              </Paper>
            )}

            <Divider mb="lg" color={cardBorder} />

            <Title order={3} className="font-college" mb="md" style={{ color: textColor, fontSize: '1.2rem' }}>
              {t('neon_section_title')}
            </Title>

            <Stack gap="md" style={{ maxWidth: 640 }}>
              <TextInput
                label={t('org_name_label')}
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                leftSection={<IconBuilding size={18} color={accentColor} />}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                }}
              />

              {/* Language Selection (Internacionalização) */}
              <Select
                label={t('language_label')}
                description={t('language_desc')}
                value={language}
                onChange={(v) => v && setLanguage(v as any)}
                data={[
                  { value: 'pt', label: t('lang_pt') },
                  { value: 'en', label: t('lang_en') },
                  { value: 'es', label: t('lang_es') },
                ]}
                leftSection={<IconWorld size={18} color={accentColor} />}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                  description: { color: subTextColor, marginBottom: 4 },
                  dropdown: { backgroundColor: cardBg, color: textColor },
                }}
              />

              <ColorInput
                label={t('neon_color_label')}
                description={t('neon_color_desc')}
                value={accentColor}
                onChange={setAccentColor}
                format="hex"
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                  description: { color: subTextColor, marginBottom: 4 },
                }}
              />

              {/* Preset Neon Color Buttons */}
              <div>
                <Text size="xs" fw={700} mb={8} style={{ color: textColor }}>
                  {t('preset_colors_title')}
                </Text>
                <SimpleGrid cols={{ base: 2, sm: 3, md: 5 }} spacing="xs">
                  {PRESET_NEON_COLORS.map((preset) => (
                    <Button
                      key={preset.hex}
                      size="xs"
                      variant="outline"
                      onClick={() => setAccentColor(preset.hex)}
                      style={{
                        borderColor: preset.hex,
                        backgroundColor: accentColor === preset.hex ? preset.hex : 'transparent',
                        color: accentColor === preset.hex ? '#ffffff' : textColor,
                        boxShadow: `0 0 10px ${preset.hex}66`,
                        transition: 'all 0.2s ease',
                      }}
                      leftSection={<IconSparkles size={14} color={accentColor === preset.hex ? '#ffffff' : preset.hex} />}
                    >
                      {preset.name.split(' ')[0]}
                    </Button>
                  ))}
                </SimpleGrid>
              </div>
            </Stack>
          </Paper>
        </Tabs.Panel>

        {/* TAB 2: SCRUM & ADMIN SECURITY RULES */}
        <Tabs.Panel value="scrum">
          <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <Group gap="xs" mb="md">
              <IconShieldLock size={22} color={accentColor} />
              <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.2rem' }}>
                {t('governance_title')}
              </Title>
            </Group>

            <Stack gap="lg" style={{ maxWidth: 640 }}>
              <Paper p="md" radius="sm" style={{ backgroundColor: subcardBg, border: `1px solid ${accentColor}44` }}>
                <Switch
                  label={t('require_admin_auth_label')}
                  description={t('require_admin_auth_desc')}
                  checked={requireAdminAuth}
                  onChange={(e) => setRequireAdminAuth(e.currentTarget.checked)}
                  styles={{
                    label: { color: textColor, fontWeight: 700, fontSize: '0.95rem' },
                    description: { color: subTextColor, marginTop: 4 },
                    track: {
                      backgroundColor: requireAdminAuth ? accentColor : subcardBg,
                      borderColor: requireAdminAuth ? accentColor : cardBorder,
                      cursor: 'pointer',
                    },
                  }}
                />
              </Paper>

              <Switch
                label={t('auto_finish_label')}
                description={t('auto_finish_desc')}
                checked={autoFinishVersion}
                onChange={(e) => setAutoFinishVersion(e.currentTarget.checked)}
                styles={{
                  label: { color: textColor, fontWeight: 600 },
                  description: { color: subTextColor },
                  track: {
                    backgroundColor: autoFinishVersion ? accentColor : subcardBg,
                    borderColor: autoFinishVersion ? accentColor : cardBorder,
                    cursor: 'pointer',
                  },
                }}
              />

              <Switch
                label={t('allow_multi_team_label')}
                description={t('allow_multi_team_desc')}
                checked={allowMultiTeam}
                onChange={(e) => setAllowMultiTeam(e.currentTarget.checked)}
                styles={{
                  label: { color: textColor, fontWeight: 600 },
                  description: { color: subTextColor },
                  track: {
                    backgroundColor: allowMultiTeam ? accentColor : subcardBg,
                    borderColor: allowMultiTeam ? accentColor : cardBorder,
                    cursor: 'pointer',
                  },
                }}
              />

              <Select
                label={t('sprint_duration_label')}
                value={sprintDuration}
                onChange={(v) => setSprintDuration(v || '2 semanas')}
                data={[
                  { value: '1 semana', label: '1 Semana (Corridas Curtas)' },
                  { value: '2 semanas', label: '2 Semanas (Padrão CoWorker)' },
                  { value: '3 semanas', label: '3 Semanas' },
                  { value: '4 semanas', label: '4 Semanas (Mensal)' },
                ]}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                  dropdown: { backgroundColor: cardBg, color: textColor },
                }}
              />
            </Stack>
          </Paper>
        </Tabs.Panel>

        {/* TAB 3: PROFILE */}
        <Tabs.Panel value="profile">
          <Paper p="lg" radius="md" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            <Group gap="xl" mb="lg" align="center" wrap="wrap">
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Avatar
                  src={profileAvatarUrl || null}
                  radius="xl"
                  size={96}
                  style={{
                    backgroundColor: accentColor,
                    color: '#ffffff',
                    border: `3px solid ${accentColor}`,
                    boxShadow: `0 0 24px ${accentColor}55`,
                    fontWeight: 800,
                    fontSize: '2rem',
                  }}
                >
                  {!profileAvatarUrl && (userName ? userName.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) : 'CS')}
                </Avatar>

                {/* Overlay Upload Icon Button */}
                <FileButton onChange={handleUploadProfilePhoto} accept="image/png,image/jpeg,image/webp">
                  {(props) => (
                    <Tooltip label={t('change_photo')}>
                      <ActionIcon
                        {...props}
                        size="md"
                        radius="xl"
                        style={{
                          position: 'absolute',
                          bottom: 2,
                          right: 2,
                          backgroundColor: accentColor,
                          color: '#ffffff',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.6)',
                          cursor: 'pointer',
                        }}
                        className="btn-accent"
                      >
                        <IconCamera size={16} color="#ffffff" />
                      </ActionIcon>
                    </Tooltip>
                  )}
                </FileButton>
              </div>

              <Stack gap={4} style={{ flex: 1, minWidth: 240 }}>
                <Title order={3} className="font-college" style={{ color: textColor, fontSize: '1.4rem' }}>
                  {userName || 'Carlos Silva'}
                </Title>
                <Text size="sm" style={{ color: subTextColor }}>
                  Scrum Master & Administrator B2B
                </Text>
                <Badge style={{ backgroundColor: accentColor, color: '#ffffff', width: 'fit-content' }} size="xs" mt={4}>
                  {userEmail || 'carlos@coworker.app'}
                </Badge>

                <Group gap="xs" mt="xs">
                  <FileButton onChange={handleUploadProfilePhoto} accept="image/png,image/jpeg,image/webp">
                    {(props) => (
                      <Button
                        {...props}
                        size="xs"
                        variant="outline"
                        leftSection={<IconUpload size={14} />}
                        style={{ borderColor: accentColor, color: textColor }}
                      >
                        {t('change_photo')}
                      </Button>
                    )}
                  </FileButton>
                  {profileAvatarUrl && (
                    <Button
                      size="xs"
                      variant="subtle"
                      color="red"
                      leftSection={<IconTrash size={14} />}
                      onClick={() => setProfileAvatarUrl('')}
                    >
                      {t('remove_photo')}
                    </Button>
                  )}
                </Group>
              </Stack>
            </Group>

            <Divider mb="lg" color={cardBorder} />

            <Stack gap="md" style={{ maxWidth: 600 }}>
              <TextInput
                label={t('display_name_label')}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                }}
              />
              <TextInput
                label={t('access_email_label')}
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                styles={{
                  input: { backgroundColor: subcardBg, color: textColor, borderColor: cardBorder },
                  label: { color: textColor },
                }}
              />
            </Stack>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
