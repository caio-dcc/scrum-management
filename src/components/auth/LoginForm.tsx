'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Text,
  Stack,
  Alert,
  Group,
  Checkbox,
} from '@mantine/core';
import { IconLock, IconMail, IconArrowRight } from '@tabler/icons-react';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('demo@coworker.app');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (email && password) {
        router.push('/inicio');
      } else {
        setError('Por favor preencha e-mail e senha.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <Paper
      p={{ base: 'md', sm: 'xl' }}
      radius="lg"
      style={{
        backgroundColor: '#12171e',
        border: '1px solid rgba(232, 236, 238, 0.12)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        width: '100%',
      }}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <div>
            <Title
              order={2}
              className="font-college"
              style={{ color: '#E8ECEE', fontSize: '1.75rem', marginBottom: 4 }}
            >
              Acessar CoWorker
            </Title>
            <Text size="sm" style={{ color: '#9aa8b6' }}>
              Entre no seu espaço corporativo de Scrum
            </Text>
          </div>

          {error && (
            <Alert color="red" radius="md" title="Erro no login">
              {error}
            </Alert>
          )}

          <TextInput
            label="E-mail Corporativo"
            placeholder="seu.nome@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftSection={<IconMail size={18} color="#155D6D" />}
            required
            styles={{
              input: {
                backgroundColor: '#12171e',
                color: '#E8ECEE',
                borderColor: 'rgba(232, 236, 238, 0.15)',
              },
              label: { color: '#E8ECEE', fontWeight: 500, marginBottom: 4 },
            }}
          />

          <PasswordInput
            label="Senha"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftSection={<IconLock size={18} color="#155D6D" />}
            required
            styles={{
              input: {
                backgroundColor: '#12171e',
                color: '#E8ECEE',
                borderColor: 'rgba(232, 236, 238, 0.15)',
              },
              label: { color: '#E8ECEE', fontWeight: 500, marginBottom: 4 },
            }}
          />

          <Group justify="space-between" mt={4}>
            <Checkbox
              label="Lembrar acesso"
              styles={{
                label: { color: '#9aa8b6', cursor: 'pointer', fontSize: '0.85rem' },
                input: { backgroundColor: '#12171e', borderColor: '#155D6D' },
              }}
            />
            <Text
              size="xs"
              style={{ color: '#155D6D', cursor: 'pointer', fontWeight: 600 }}
            >
              Esqueceu a senha?
            </Text>
          </Group>

          <Button
            type="submit"
            fullWidth
            size="md"
            loading={loading}
            rightSection={<IconArrowRight size={18} />}
            style={{
              backgroundColor: '#155D6D',
              color: '#E8ECEE',
              fontWeight: 700,
              fontSize: '1rem',
              letterSpacing: '0.02em',
              transition: 'background 0.2s',
            }}
            className="hover-item"
          >
            Entrar na Plataforma
          </Button>

          <Text size="xs" ta="center" style={{ color: '#718696', marginTop: 8 }}>
            Ao acessar, você concorda com os Termos Corporativos do CoWorker.
          </Text>
        </Stack>
      </form>
    </Paper>
  );
}
