'use client';

import { Mic, Smartphone, Sparkles } from 'lucide-react';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { HOW_IT_WORKS_STEPS, type ProcessStep } from '@/data/alma';

const STEP_ICONS: Record<ProcessStep['iconName'], typeof Mic> = {
  mic: Mic,
  sparkles: Sparkles,
  smartphone: Smartphone,
};

export function HowItWorksSection() {
  return (
    <Section variant="transparent" padding={0}>
      <VStack
        as="section"
        id="como-funciona"
        aria-labelledby="como-funciona-heading"
        gap={8}
        paddingBlock={10}
        className="scroll-mt-20"
      >
        <VStack gap={3} maxWidth={680}>
          <Text type="label" color="accent" weight="semibold">
            Cómo funciona
          </Text>
          <Heading level={2} id="como-funciona-heading" type="display-3" textWrap="balance">
            De una necesidad cotidiana a un Atajo propio, en tres pasos.
          </Heading>
          <Text as="p" type="large" color="secondary" textWrap="pretty">
            Sin programar, sin configurar flujos complejos y con explicación clara antes de instalar nada en tu iPhone.
          </Text>
        </VStack>

        <Grid columns={{ minWidth: 240, max: 3 }} gap={6}>
          {HOW_IT_WORKS_STEPS.map((step) => {
            const StepIcon = STEP_ICONS[step.iconName];
            return (
              <VStack key={step.number} as="article" gap={4}>
                <Divider variant="subtle" />
                <HStack vAlign="center" hAlign="between" gap={3}>
                  <Text type="code" color="secondary" hasTabularNumbers weight="semibold">
                    {step.number}
                  </Text>
                  <Icon icon={StepIcon} size="md" color="accent" />
                </HStack>
                <VStack gap={2}>
                  <Heading level={3}>{step.title}</Heading>
                  <Text as="p" type="body" color="secondary" textWrap="pretty">
                    {step.description}
                  </Text>
                </VStack>
              </VStack>
            );
          })}
        </Grid>
      </VStack>
    </Section>
  );
}
