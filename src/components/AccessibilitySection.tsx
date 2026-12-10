'use client';

import { AudioLines, EyeOff, ShieldCheck } from 'lucide-react';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ACCESSIBILITY_CONTENT } from '@/data/alma';

const PILLAR_ICONS = [AudioLines, ShieldCheck, EyeOff] as const;

export function AccessibilitySection() {
  return (
    <Section variant="muted" padding={8} dividers={['top', 'bottom']}>
      <VStack
        as="section"
        id="accesibilidad"
        aria-labelledby="accesibilidad-heading"
        gap={8}
        paddingBlock={4}
        className="scroll-mt-20"
      >
        <VStack gap={4} maxWidth={760}>
          <Text type="label" color="accent" weight="semibold">
            {ACCESSIBILITY_CONTENT.eyebrow}
          </Text>
          <Heading
            level={2}
            id="accesibilidad-heading"
            type="display-2"
            textWrap="balance"
          >
            {ACCESSIBILITY_CONTENT.statement}
          </Heading>
          <Text as="p" type="large" color="secondary" textWrap="pretty">
            {ACCESSIBILITY_CONTENT.description}
          </Text>
          <Text as="p" type="body" color="secondary" textWrap="pretty">
            {ACCESSIBILITY_CONTENT.detail}
          </Text>
        </VStack>

        <Divider variant="subtle" />

        <Grid columns={{ minWidth: 240, max: 3 }} gap={6}>
          {ACCESSIBILITY_CONTENT.pillars.map((pillar, index) => {
            const PillarIcon = PILLAR_ICONS[index] ?? AudioLines;
            return (
              <VStack key={pillar.id} as="article" gap={3}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={PillarIcon} size="md" color="accent" />
                  <Heading level={3}>{pillar.title}</Heading>
                </HStack>
                <Text as="p" type="body" color="secondary" textWrap="pretty">
                  {pillar.description}
                </Text>
              </VStack>
            );
          })}
        </Grid>
      </VStack>
    </Section>
  );
}
