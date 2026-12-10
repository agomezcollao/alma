'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { VoiceToShortcutVisual } from '@/components/VoiceToShortcutVisual';
import { HERO_CONTENT } from '@/data/alma';

export function HeroSection() {
  return (
    <VStack
      as="section"
      id="inicio"
      aria-labelledby="hero-heading"
      gap={10}
      paddingBlock={8}
      className="scroll-mt-20"
    >
      <VStack gap={6} hAlign="center">
        <VStack gap={3} hAlign="center" maxWidth={720}>
          <VStack gap={1} hAlign="center">
            <Text type="label" color="accent" weight="bold">
              {HERO_CONTENT.brand}
            </Text>
            <Text type="supporting" color="secondary" justify="center">
              {HERO_CONTENT.tagline}
            </Text>
          </VStack>

          <Heading
            level={1}
            id="hero-heading"
            type="display-1"
            justify="center"
            textWrap="balance"
          >
            {HERO_CONTENT.title}
          </Heading>

          <Text
            as="p"
            type="large"
            color="secondary"
            justify="center"
            textWrap="balance"
          >
            {HERO_CONTENT.subtitle}
          </Text>
        </VStack>

        <HStack gap={3} hAlign="center" wrap="wrap">
          <Button
            label={HERO_CONTENT.primaryCta.label}
            href={HERO_CONTENT.primaryCta.href}
            variant="primary"
            endContent={<Icon icon={ArrowRight} size="sm" color="inherit" />}
          />
          <Button
            label={HERO_CONTENT.secondaryCta.label}
            href={HERO_CONTENT.secondaryCta.href}
            variant="secondary"
          />
        </HStack>
      </VStack>

      <Section variant="transparent" padding={0}>
        <VoiceToShortcutVisual />
      </Section>
    </VStack>
  );
}
