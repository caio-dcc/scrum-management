'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProjetosPage from '../projetos/page';

export default function ProcessosRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/projetos');
  }, [router]);

  return <ProjetosPage />;
}
