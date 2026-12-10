'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Flashlight,
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@astryxdesign/core/SegmentedControl';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Text } from '@astryxdesign/core/Text';
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden';
import { VStack } from '@astryxdesign/core/VStack';
import {
  SOS_DEMO_CONTENT,
  SOS_DIALOGUE,
  SOS_SHORTCUT_STEPS,
} from '@/data/alma';

type DemoMode = 'complete' | 'step';

export function SosDemoSection() {
  const [mode, setMode] = useState<DemoMode>('complete');
  const [visibleSteps, setVisibleSteps] = useState<number>(SOS_DIALOGUE.length);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simulatedInstalled, setSimulatedInstalled] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisibleSteps(SOS_DIALOGUE.length);
      setIsPlaying(false);
      return;
    }

    if (visibleSteps >= SOS_DIALOGUE.length) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisibleSteps((prev) => Math.min(prev + 1, SOS_DIALOGUE.length));
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleSteps]);

  const handleModeChange = (nextValue: string) => {
    const nextMode = nextValue === 'step' ? 'step' : 'complete';
    setMode(nextMode);
    setIsPlaying(false);
    if (nextMode === 'complete') {
      setVisibleSteps(SOS_DIALOGUE.length);
    } else {
      setVisibleSteps(1);
    }
  };

  const handleReplay = () => {
    setMode('step');
    setSimulatedInstalled(false);
    setVisibleSteps(1);
    setIsPlaying(true);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    setVisibleSteps((prev) => Math.min(prev + 1, SOS_DIALOGUE.length));
  };

  const shownTurns =
    mode === 'complete' ? SOS_DIALOGUE : SOS_DIALOGUE.slice(0, visibleSteps);
  const isShortcutReady =
    mode === 'complete' || visibleSteps >= SOS_DIALOGUE.length;
  const activeTurn = shownTurns[shownTurns.length - 1];

  return (
    <Section variant="transparent" padding={0}>
      <VStack
        as="section"
        id="demostracion"
        aria-labelledby="demostracion-heading"
        gap={8}
        paddingBlock={10}
        className="scroll-mt-20"
      >
        <VStack gap={4} maxWidth={720}>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Badge label={SOS_DEMO_CONTENT.badge} variant="neutral" />
            <Text type="supporting" color="secondary">
              Ejemplo de creación por voz · Señal SOS
            </Text>
          </HStack>

          <Heading level={2} id="demostracion-heading" type="display-3" textWrap="balance">
            {SOS_DEMO_CONTENT.title}
          </Heading>

          <Text as="p" type="large" color="secondary" textWrap="pretty">
            {SOS_DEMO_CONTENT.description}
          </Text>
        </VStack>

        {/* Controles accesibles de la escena */}
        <HStack gap={3} vAlign="center" hAlign="between" wrap="wrap">
          <SegmentedControl
            label="Modo de visualización de la demostración"
            value={mode}
            onChange={handleModeChange}
            size="sm"
          >
            <SegmentedControlItem value="complete" label="Escena completa" />
            <SegmentedControlItem value="step" label="Paso a paso" />
          </SegmentedControl>

          <HStack gap={2} vAlign="center" wrap="wrap">
            {mode === 'step' && visibleSteps < SOS_DIALOGUE.length && (
              <Button
                label="Siguiente intervención"
                variant="secondary"
                size="sm"
                onClick={handleNextStep}
              />
            )}
            <Button
              label={isPlaying ? 'Reproduciendo secuencia' : 'Reproducir secuencia'}
              variant="secondary"
              size="sm"
              icon={<Icon icon={isPlaying ? RotateCcw : Play} size="sm" />}
              onClick={handleReplay}
            />
          </HStack>
        </HStack>

        <VisuallyHidden as="div" aria-live="polite" aria-atomic="true">
          {simulatedInstalled
            ? 'Simulación conceptual actualizada: el Atajo Señal SOS figura como instalado y listo para ejecutarse por voz.'
            : mode === 'step' && activeTurn
              ? `Paso ${visibleSteps} de ${SOS_DIALOGUE.length}. ${activeTurn.speaker} dice: ${activeTurn.message}${
                  isShortcutReady ? ' Atajo Señal SOS preparado para instalar.' : ''
                }`
              : ''}
        </VisuallyHidden>

        <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="start">
          {/* Columna izquierda: Diálogo completo disponible en texto */}
          <Card variant="default" padding={5}>
            <VStack gap={5}>
              <HStack hAlign="between" vAlign="center" gap={2}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={Mic} size="sm" color="accent" />
                  <Heading level={3}>Diálogo de voz</Heading>
                </HStack>
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  {shownTurns.length} / {SOS_DIALOGUE.length}
                </Text>
              </HStack>

              <Divider variant="subtle" />

              <VStack as="ol" gap={4}>
                {shownTurns.map((turn) => {
                  const isAlma = turn.speaker === 'ALMA';
                  return (
                    <VStack
                      key={turn.id}
                      as="li"
                      gap={1.5}
                      padding={4}
                      className={
                        isAlma
                          ? 'rounded-lg border border-border bg-muted'
                          : 'rounded-lg border border-border bg-surface'
                      }
                    >
                      <HStack hAlign="between" vAlign="center" gap={2}>
                        <HStack gap={1.5} vAlign="center">
                          <Icon
                            icon={isAlma ? Sparkles : Mic}
                            size="xsm"
                            color={isAlma ? 'accent' : 'secondary'}
                          />
                          <Text
                            type="label"
                            color={isAlma ? 'accent' : 'primary'}
                            weight="semibold"
                          >
                            {turn.speaker}
                          </Text>
                        </HStack>
                        <Text type="supporting" color="secondary">
                          {turn.stageLabel}
                        </Text>
                      </HStack>
                      <Text as="p" type="body" color="primary" textWrap="pretty">
                        {turn.message}
                      </Text>
                    </VStack>
                  );
                })}
              </VStack>

              {mode === 'step' && visibleSteps < SOS_DIALOGUE.length && (
                <Text as="p" type="supporting" color="secondary">
                  Avanza en la secuencia o selecciona «Escena completa» para leer el diálogo íntegro en texto.
                </Text>
              )}
            </VStack>
          </Card>

          {/* Columna derecha: Aparición del Atajo Señal SOS */}
          <Card variant="muted" padding={5} elevation="low">
            <VStack gap={5}>
              <HStack hAlign="between" vAlign="center" gap={2} wrap="wrap">
                <Text type="label" color="secondary" weight="semibold">
                  Vista previa del Atajo en iPhone
                </Text>
                <HStack gap={1.5} vAlign="center">
                  <StatusDot
                    variant={
                      !isShortcutReady
                        ? 'neutral'
                        : simulatedInstalled
                          ? 'success'
                          : 'accent'
                    }
                    label={
                      !isShortcutReady
                        ? 'Esperando descripción de la herramienta'
                        : simulatedInstalled
                          ? 'Simulación: Atajo instalado'
                          : 'Atajo preparado para autorización'
                    }
                  />
                  <Text type="supporting" color="secondary">
                    {!isShortcutReady
                      ? 'Escuchando solicitud…'
                      : simulatedInstalled
                        ? 'Ejemplo: Atajo instalado'
                        : 'Pendiente de tu autorización'}
                  </Text>
                </HStack>
              </HStack>

              {isShortcutReady ? (
                <Card variant="default" padding={5}>
                  <VStack gap={4}>
                    <HStack vAlign="center" hAlign="between" gap={3}>
                      <HStack vAlign="center" gap={3}>
                        <VStack
                          padding={2}
                          className="rounded-md bg-accent-bg text-on-accent alma-sos-pulse-animated"
                        >
                          <Icon icon={Flashlight} size="md" color="inherit" />
                        </VStack>
                        <VStack gap={0.5}>
                          <Heading level={3}>{SOS_DEMO_CONTENT.shortcutName}</Heading>
                          <Text type="supporting" color="secondary">
                            {SOS_DEMO_CONTENT.shortcutSubtitle}
                          </Text>
                        </VStack>
                      </HStack>
                    </HStack>

                    <Text as="p" type="body" color="secondary" textWrap="pretty">
                      {SOS_DEMO_CONTENT.shortcutExplanation}
                    </Text>

                    {/* Representación visual + textual del patrón SOS */}
                    <VStack
                      padding={3}
                      gap={2}
                      className="rounded-md bg-muted"
                    >
                      <HStack hAlign="between" vAlign="center" gap={2}>
                        <Text type="supporting" color="secondary">
                          Patrón luminoso (SOS)
                        </Text>
                        <Text type="code" color="primary" hasTabularNumbers aria-hidden="true">
                          · · ·   — — —   · · ·
                        </Text>
                        <VisuallyHidden>
                          Tres destellos cortos, tres largos y tres cortos
                        </VisuallyHidden>
                      </HStack>
                    </VStack>

                    <List hasDividers edge="flush" density="compact">
                      {SOS_SHORTCUT_STEPS.map((step, index) => (
                        <ListItem
                          key={step.id}
                          align="start"
                          startContent={
                            <Text type="code" color="secondary" hasTabularNumbers>
                              0{index + 1}
                            </Text>
                          }
                          label={step.label}
                          description={step.detail}
                        />
                      ))}
                    </List>

                    <Divider variant="subtle" />

                    <HStack hAlign="between" vAlign="center" gap={3} wrap="wrap">
                      <HStack gap={1.5} vAlign="center">
                        <Icon
                          icon={simulatedInstalled ? CheckCircle2 : ShieldCheck}
                          size="sm"
                          color={simulatedInstalled ? 'success' : 'accent'}
                        />
                        <Text type="supporting" color="secondary">
                          {simulatedInstalled
                            ? 'Listo para decir: «Ejecuta mi señal SOS»'
                            : 'ALMA te explica cada acción antes de instalar'}
                        </Text>
                      </HStack>
                      <Button
                        label={
                          simulatedInstalled
                            ? 'Reiniciar simulación'
                            : 'Simular autorización'
                        }
                        variant="secondary"
                        size="sm"
                        onClick={() => setSimulatedInstalled((prev) => !prev)}
                      />
                    </HStack>
                  </VStack>
                </Card>
              ) : (
                <Card variant="default" padding={6}>
                  <VStack gap={3} hAlign="center" paddingBlock={4}>
                    <Icon icon={Flashlight} size="lg" color="secondary" />
                    <Heading level={3} justify="center">
                      El Atajo aparecerá al completar el pedido
                    </Heading>
                    <Text as="p" type="body" color="secondary" justify="center" textWrap="pretty">
                      Cuando describas la señal SOS, ALMA preparará las acciones y te preguntará si deseas instalarla.
                    </Text>
                  </VStack>
                </Card>
              )}

              <VStack gap={2}>
                <Text as="p" type="body" color="primary" textWrap="pretty">
                  {SOS_DEMO_CONTENT.postInstallNote}
                </Text>
                <Text as="p" type="supporting" color="secondary" textWrap="pretty">
                  {SOS_DEMO_CONTENT.scopeNote}
                </Text>
              </VStack>
            </VStack>
          </Card>
        </Grid>
      </VStack>
    </Section>
  );
}
