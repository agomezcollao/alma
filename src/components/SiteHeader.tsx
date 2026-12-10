'use client';

import { useState } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { IconButton } from '@astryxdesign/core/IconButton';
import { LayoutHeader } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { VStack } from '@astryxdesign/core/VStack';
import { NAV_LINKS } from '@/data/alma';
import { useColorMode } from '@/components/AlmaProviders';

const MODE_META = {
  system: {
    icon: Monitor,
    label: 'Tema según el sistema. Pulsar para cambiar a tema claro.',
    tooltip: 'Tema: sistema',
  },
  light: {
    icon: Sun,
    label: 'Tema claro activo. Pulsar para cambiar a tema oscuro.',
    tooltip: 'Tema: claro',
  },
  dark: {
    icon: Moon,
    label: 'Tema oscuro activo. Pulsar para seguir el tema del sistema.',
    tooltip: 'Tema: oscuro',
  },
} as const;

export function SiteHeader() {
  const { mode, cycleMode } = useColorMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentMode = MODE_META[mode];

  return (
    <LayoutHeader
      hasDivider
      role="banner"
      label="Navegación principal"
      className="sticky top-0 z-40 bg-body/90 backdrop-blur-md"
    >
      <VStack gap={3} width="100%">
        <HStack hAlign="between" vAlign="center" gap={4} width="100%">
          <Link href="#inicio" color="primary" type="large" weight="bold">
            ALMA
          </Link>

          <HStack
            as="nav"
            aria-label="Secciones de la página"
            gap={5}
            vAlign="center"
            className="hidden md:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} color="secondary">
                {item.label}
              </Link>
            ))}
          </HStack>

          <HStack gap={2} vAlign="center">
            <IconButton
              label={currentMode.label}
              tooltip={currentMode.tooltip}
              icon={<Icon icon={currentMode.icon} size="sm" />}
              variant="ghost"
              size="sm"
              onClick={cycleMode}
            />
            <VStack className="md:hidden">
              <IconButton
                label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                tooltip={menuOpen ? 'Cerrar menú' : 'Menú'}
                icon={<Icon icon={menuOpen ? X : Menu} size="sm" />}
                variant="ghost"
                size="sm"
                aria-expanded={menuOpen}
                aria-controls="alma-mobile-nav"
                onClick={() => setMenuOpen((prev) => !prev)}
              />
            </VStack>
          </HStack>
        </HStack>

        {menuOpen && (
          <VStack
            as="nav"
            id="alma-mobile-nav"
            aria-label="Navegación móvil"
            gap={3}
            paddingBlockEnd={2}
            className="md:hidden"
          >
            <Divider variant="subtle" />
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                color="primary"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </VStack>
        )}
      </VStack>
    </LayoutHeader>
  );
}
