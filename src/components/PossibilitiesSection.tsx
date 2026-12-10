'use client';

import {
  BatteryCharging,
  Camera,
  Flashlight,
  QrCode,
  Receipt,
  Timer,
} from 'lucide-react';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { POSSIBILITIES_IDEAS, type PossibilityIdea } from '@/data/alma';

const IDEA_ICONS: Record<PossibilityIdea['iconName'], typeof Flashlight> = {
  flashlight: Flashlight,
  camera: Camera,
  timer: Timer,
  receipt: Receipt,
  battery: BatteryCharging,
  qrcode: QrCode,
};

export function PossibilitiesSection() {
  return (
    <Section variant="transparent" padding={0}>
      <VStack
        as="section"
        id="posibilidades"
        aria-labelledby="posibilidades-heading"
        gap={8}
        paddingBlock={10}
        className="scroll-mt-20"
      >
        <VStack gap={3} maxWidth={680}>
          <Text type="label" color="accent" weight="semibold">
            Posibilidades infinitas
          </Text>
          <Heading level={2} id="posibilidades-heading" type="display-3" textWrap="balance">
            Empieza por lo que necesitas hoy.
          </Heading>
          <Text as="p" type="large" color="secondary" textWrap="pretty">
            Estas seis ideas ilustran lo que cualquier persona podría pedirle a ALMA con sus propias palabras para crear herramientas adaptadas a su día a día.
          </Text>
        </VStack>

        <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
          {POSSIBILITIES_IDEAS.map((idea) => {
            const IdeaIcon = IDEA_ICONS[idea.iconName];
            return (
              <Card key={idea.id} padding={5}>
                <VStack as="article" gap={4} height="100%" vAlign="between">
                  <VStack gap={3}>
                    <HStack vAlign="center" hAlign="between" gap={3}>
                      <VStack
                        padding={2}
                        className="rounded-md bg-muted"
                      >
                        <Icon icon={IdeaIcon} size="md" color="primary" />
                      </VStack>
                      <Text type="supporting" color="secondary">
                        {idea.capability}
                      </Text>
                    </HStack>

                    <Heading level={3}>{idea.title}</Heading>

                    <Text as="p" type="body" color="secondary" textWrap="pretty">
                      {idea.prompt}
                    </Text>
                  </VStack>
                </VStack>
              </Card>
            );
          })}
        </Grid>
      </VStack>
    </Section>
  );
}
