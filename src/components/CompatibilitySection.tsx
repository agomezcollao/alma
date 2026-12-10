'use client';

import { Check, Cpu, ShieldCheck, Smartphone } from 'lucide-react';
import { Blockquote } from '@astryxdesign/core/Blockquote';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { COMPATIBILITY_CONTENT } from '@/data/alma';

const POINT_ICONS = [Cpu, ShieldCheck, Check] as const;

export function CompatibilitySection() {
  return (
    <Section variant="transparent" padding={0}>
      <VStack
        as="section"
        id="compatibilidad"
        aria-labelledby="compatibilidad-heading"
        gap={8}
        paddingBlock={10}
        className="scroll-mt-20"
      >
        <Grid columns={{ minWidth: 300, max: 2 }} gap={8} align="start">
          <VStack gap={5}>
            <VStack gap={3}>
              <Text type="label" color="accent" weight="semibold">
                {COMPATIBILITY_CONTENT.eyebrow}
              </Text>
              <Heading level={2} id="compatibilidad-heading" type="display-3" textWrap="balance">
                {COMPATIBILITY_CONTENT.title}
              </Heading>
              <Text as="p" type="large" color="secondary" textWrap="pretty">
                {COMPATIBILITY_CONTENT.lead}
              </Text>
            </VStack>

            <Blockquote cite="Principio de diseño de ALMA">
              <Text as="p" type="large" color="primary" weight="medium">
                {COMPATIBILITY_CONTENT.quote}
              </Text>
            </Blockquote>
          </VStack>

          <VStack gap={5}>
            <Card variant="muted" padding={5}>
              <HStack gap={4} vAlign="start">
                <VStack
                  padding={3}
                  className="rounded-lg border border-border bg-surface"
                >
                  <Icon icon={Smartphone} size="lg" color="primary" />
                </VStack>
                <VStack gap={1}>
                  <Text type="supporting" color="secondary">
                    {COMPATIBILITY_CONTENT.deviceHighlight.label}
                  </Text>
                  <Heading level={3}>{COMPATIBILITY_CONTENT.deviceHighlight.device}</Heading>
                  <Text as="p" type="body" color="secondary" textWrap="pretty">
                    {COMPATIBILITY_CONTENT.deviceHighlight.detail}
                  </Text>
                </VStack>
              </HStack>
            </Card>

            <List hasDividers edge="flush" density="spacious">
              {COMPATIBILITY_CONTENT.points.map((point, index) => {
                const PointIcon = POINT_ICONS[index] ?? Check;
                return (
                  <ListItem
                    key={point.title}
                    align="start"
                    startContent={<Icon icon={PointIcon} size="md" color="accent" />}
                    label={point.title}
                    description={point.detail}
                  />
                );
              })}
            </List>
          </VStack>
        </Grid>
      </VStack>
    </Section>
  );
}
