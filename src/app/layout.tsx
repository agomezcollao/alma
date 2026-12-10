import './globals.css';

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AlmaProviders } from '@/components/AlmaProviders';

export const metadata: Metadata = {
  title: 'ALMA — Si puedes decirlo, puedes crearlo',
  description:
    'Transforma tu voz en herramientas reales para tu iPhone. Sin código, sin Apple Intelligence y sin cambiar de teléfono.',
  openGraph: {
    title: 'ALMA — Si puedes decirlo, puedes crearlo',
    description:
      'Crea Atajos nativos de iPhone con tu voz o por escrito. Diseñado con la accesibilidad y la autonomía como prioridad.',
    locale: 'es_ES',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        <AlmaProviders>{children}</AlmaProviders>
      </body>
    </html>
  );
}
