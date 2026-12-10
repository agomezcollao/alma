'use client';

import { ArrowDown, ArrowRight, CheckCircle2, Flashlight, Mic, Smartphone } from 'lucide-react';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HERO_CONTENT } from '@/data/alma';

const WAVE_BARS: readonly { readonly x: number; readonly height: number }[] = [
  { x: 10, height: 14 },
  { x: 22, height: 26 },
  { x: 34, height: 42 },
  { x: 46, height: 22 },
  { x: 58, height: 54 },
  { x: 70, height: 68 },
  { x: 82, height: 48 },
  { x: 94, height: 64 },
  { x: 106, height: 34 },
  { x: 118, height: 58 },
  { x: 130, height: 40 },
  { x: 142, height: 24 },
  { x: 154, height: 46 },
  { x: 166, height: 30 },
  { x: 178, height: 18 },
];

export function VoiceToShortcutVisual() {
  return (
    <VStack as="figure" gap={4} width="100%">
      <Card variant="muted" padding={6} elevation="low">
        <VStack
          gap={6}
          className="md:flex-row md:items-center"
        >
          {/* Etapa 1: Onda de voz */}
          <VStack className="w-full md:flex-1">
            <Card variant="default" padding={5}>
            <VStack gap={4}>
              <HStack vAlign="center" hAlign="between" gap={2}>
                <HStack vAlign="center" gap={2}>
                  <Icon icon={Mic} size="sm" color="accent" />
                  <Text type="label" color="primary" weight="semibold">
                    Tu voz
                  </Text>
                </HStack>
                <Text type="supporting" color="secondary">
                  Lenguaje natural
                </Text>
              </HStack>

              <VStack
                paddingBlock={4}
                paddingInline={3}
                hAlign="center"
                className="rounded-lg bg-muted"
              >
                <svg
                  viewBox="0 0 192 84"
                  className="h-20 w-full max-w-56"
                  role="img"
                  aria-label="Onda de voz representando una solicitud hablada dirigida a ALMA"
                >
                  {WAVE_BARS.map((bar, idx) => {
                    const y = (84 - bar.height) / 2;
                    const isAccent = idx >= 4 && idx <= 10;
                    return (
                      <rect
                        key={bar.x}
                        x={bar.x}
                        y={y}
                        width={6}
                        height={bar.height}
                        rx={3}
                        fill={isAccent ? 'var(--color-accent)' : 'var(--color-text-secondary)'}
                        fillOpacity={isAccent ? 0.92 : 0.45}
                        className="alma-wave-bar alma-wave-bar-animated"
                      />
                    );
                  })}
                </svg>
              </VStack>

              <VStack gap={1}>
                <Text type="supporting" color="secondary">
                  Solicitud de ejemplo
                </Text>
                <Text as="p" type="body" color="primary" weight="medium">
                  {HERO_CONTENT.spokenExample}
                </Text>
              </VStack>
            </VStack>
          </Card>
          </VStack>

          {/* Conexión visual entre voz y Atajo */}
          <VStack gap={2} hAlign="center" vAlign="center" paddingBlock={1} className="md:shrink-0">
            <HStack vAlign="center" gap={2} className="hidden md:flex">
              <svg
                viewBox="0 0 56 16"
                className="h-4 w-14"
                aria-hidden="true"
              >
                <line
                  x1="2"
                  y1="8"
                  x2="54"
                  y2="8"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="alma-signal-line-animated"
                />
              </svg>
              <VStack
                padding={2}
                className="rounded-full border border-border bg-surface"
              >
                <Icon icon={ArrowRight} size="sm" color="accent" />
              </VStack>
              <svg
                viewBox="0 0 56 16"
                className="h-4 w-14"
                aria-hidden="true"
              >
                <line
                  x1="2"
                  y1="8"
                  x2="54"
                  y2="8"
                  stroke="var(--color-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="alma-signal-line-animated"
                />
              </svg>
            </HStack>

            <VStack
              padding={2}
              className="rounded-full border border-border bg-surface md:hidden"
            >
              <Icon icon={ArrowDown} size="sm" color="accent" />
            </VStack>

            <Text type="supporting" color="secondary" justify="center">
              ALMA traduce tu idea
            </Text>
          </VStack>

          {/* Etapa 2: Atajo dentro de un iPhone */}
          <VStack
            padding={3}
            gap={3}
            className="w-full rounded-xl border border-border-strong bg-surface shadow-sm md:flex-1"
          >
            {/* Barra superior sutil de marco de iPhone */}
            <HStack hAlign="between" vAlign="center" paddingInline={2} paddingBlockStart={1}>
              <HStack gap={1.5} vAlign="center">
                <Icon icon={Smartphone} size="xsm" color="secondary" />
                <Text type="supporting" color="secondary">
                  iPhone · Atajos
                </Text>
              </HStack>
              <VStack
                className="h-1.5 w-12 rounded-full bg-muted"
                aria-hidden="true"
              />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                iOS
              </Text>
            </HStack>

            <Card variant="muted" padding={4}>
              <VStack gap={3}>
                <HStack vAlign="center" hAlign="between" gap={3}>
                  <HStack vAlign="center" gap={3}>
                    <VStack
                      padding={2}
                      className="rounded-md bg-accent-bg text-on-accent"
                    >
                      <Icon icon={Flashlight} size="md" color="inherit" />
                    </VStack>
                    <VStack gap={0.5}>
                      <Text as="p" type="large" weight="semibold" color="primary">
                        {HERO_CONTENT.shortcutPreviewTitle}
                      </Text>
                      <Text type="supporting" color="secondary">
                        {HERO_CONTENT.shortcutPreviewMeta}
                      </Text>
                    </VStack>
                  </HStack>
                </HStack>

                <Divider variant="subtle" />

                <HStack vAlign="center" hAlign="between" gap={2} wrap="wrap">
                  <HStack vAlign="center" gap={1.5}>
                    <StatusDot variant="accent" label="Atajo preparado para autorización" />
                    <Text type="supporting" color="primary" weight="medium">
                      Listo para instalar y autorizar
                    </Text>
                  </HStack>
                  <HStack vAlign="center" gap={1}>
                    <Icon icon={CheckCircle2} size="xsm" color="secondary" />
                    <Text type="supporting" color="secondary">
                      Independiente
                    </Text>
                  </HStack>
                </HStack>
              </VStack>
            </Card>
          </VStack>
        </VStack>
      </Card>

      <VStack as="figcaption" hAlign="center">
        <Text as="p" type="supporting" color="secondary" justify="center">
          {HERO_CONTENT.visualCaption}
        </Text>
      </VStack>
    </VStack>
  );
}
