import React from 'react';
import { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';
import AcidSquares from '@/components/ui/AcidSquares';
import { IconRocket, IconUsers, IconVersions, IconChartBar } from '@tabler/icons-react';

export const metadata: Metadata = {
  title: 'CoWorker - Scrum Management',
  description:
    'Acesse a plataforma CoWorker. Gestão de equipes maleável, sprints versionados, calendários e relatórios em um ambiente Scrum de alta performance.',
};

export default function LoginPage() {
  // Schema.org JSON-LD for Search Engine Optimization
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CoWorker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Sistema CoWorker - Scrum Management para otimização de fluxos ágeis e alta produtividade de equipes.',
  };

  return (
    <main
      style={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#12171e',
        color: '#E8ECEE',
        margin: 0,
        padding: 0,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Inject SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 100% Full Width 2-Column Grid */}
      <div
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          alignItems: 'stretch',
        }}
      >
        {/* Left Column: Full-height Hero Branding (SEO content) */}
        <div
          style={{
            padding: 'clamp(2rem, 5vw, 5rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#12171e',
          }}
        >
          {/* AcidSquares WebGL Background (System Palette: #12171e, #155D6D, #1c7487) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              opacity: 0.85,
            }}
          >
            <AcidSquares
              color1="#12171e"
              color2="#155D6D"
              color3="#1c7487"
              speed={0.5}
              zoom={1.2}
              waveDepth={0.8}
              grain={true}
              grainIntensity={0.04}
            />
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1
              className="font-college"
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 4rem)',
                lineHeight: 1.15,
                margin: '0 0 2.5rem 0',
                color: '#E8ECEE',
              }}
            >
              CoWorker <br />
              <span style={{ color: '#155D6D' }}>Scrum Management</span>
            </h1>

          {/* Feature Highlights Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              maxWidth: '720px',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(22, 29, 38, 0.75)',
                backdropFilter: 'blur(8px)',
                padding: '1.25rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(232, 236, 238, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <IconUsers size={22} color="#155D6D" />
                <h3 className="font-college" style={{ margin: 0, fontSize: '0.95rem', color: '#E8ECEE' }}>
                  Equipes Flexíveis
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#9aa8b6', lineHeight: 1.5 }}>
                Múltiplas equipes e participantes em múltiplos times com categorização livre.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(22, 29, 38, 0.75)',
                backdropFilter: 'blur(8px)',
                padding: '1.25rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(232, 236, 238, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <IconVersions size={22} color="#155D6D" />
                <h3 className="font-college" style={{ margin: 0, fontSize: '0.95rem', color: '#E8ECEE' }}>
                  Sprints Versionadas
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#9aa8b6', lineHeight: 1.5 }}>
                Processos por versão que encerram com a conclusão das tarefas do ciclo.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(22, 29, 38, 0.75)',
                backdropFilter: 'blur(8px)',
                padding: '1.25rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(232, 236, 238, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <IconRocket size={22} color="#155D6D" />
                <h3 className="font-college" style={{ margin: 0, fontSize: '0.95rem', color: '#E8ECEE' }}>
                  Governança & Regras
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#9aa8b6', lineHeight: 1.5 }}>
                Adaptável às regras e metodologias da sua empresa.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(22, 29, 38, 0.75)',
                backdropFilter: 'blur(8px)',
                padding: '1.25rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(232, 236, 238, 0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <IconChartBar size={22} color="#155D6D" />
                <h3 className="font-college" style={{ margin: 0, fontSize: '0.95rem', color: '#E8ECEE' }}>
                  Burndown & Analytics
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#9aa8b6', lineHeight: 1.5 }}>
                Gráficos em tempo real para controle de tempo e capacidade do time.
              </p>
            </div>
          </div>
        </div>
      </div>

        {/* Right Column: Full-height Login Column */}
        <div
          style={{
            padding: 'clamp(2rem, 4vw, 4rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0c0f14',
            borderLeft: '1px solid rgba(232, 236, 238, 0.08)',
            position: 'relative',
          }}
        >
          <div style={{ width: '100%', maxWidth: '480px' }}>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
