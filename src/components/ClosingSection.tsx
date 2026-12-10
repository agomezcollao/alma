'use client';

import { ArrowUp } from 'lucide-react';
import { Divider } from '@astryxdesign/core/Divider';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { LayoutFooter } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { CLOSING_CONTENT } from '@/data/alma';

export function ClosingSection() {
  return (
    <LayoutFooter hasDivider role="contentinfo" label="Cierre de ALMA">
      <VStack gap={8} paddingBlock={8} hAlign="center" width="100%">
        <VStack gap={3} hAlign="center" maxWidth={640}>
          <Heading level={2} type="display-1" justify="center">
            {CLOSING_CONTENT.brand}
          </Heading>
          <Text as="p" type="large" color="primary" weight="medium" justify="center">
            {CLOSING_CONTENT.motto}
          </Text>
          <Text as="p" type="body" color="secondary" justify="center">
            {CLOSING_CONTENT.spanishMotto}
          </Text>
        </VStack>

        <Divider variant="subtle" />

        <HStack
          width="100%"
          hAlign="between"
          vAlign="center"
          gap={4}
          wrap="wrap"
        >
          <Text type="supporting" color="secondary">
            {CLOSING_CONTENT.statusNote}
          </Text>
          <Link href="#inicio" color="secondary">
            <HStack as="span" gap={1.5} vAlign="center">
              <Icon icon={ArrowUp} size="sm" color="inherit" />
              <Text type="supporting" color="inherit">
                Volver al inicio
              </Text>
            </HStack>
          </Link>
        </HStack>
      </VStack>
    </LayoutFooter>
  );
}
