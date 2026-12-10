'use client';

import { Divider } from '@astryxdesign/core/Divider';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { AccessibilitySection } from '@/components/AccessibilitySection';
import { ClosingSection } from '@/components/ClosingSection';
import { CompatibilitySection } from '@/components/CompatibilitySection';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { PossibilitiesSection } from '@/components/PossibilitiesSection';
import { SiteHeader } from '@/components/SiteHeader';
import { SosDemoSection } from '@/components/SosDemoSection';

export default function AlmaLandingPage() {
  return (
    <Layout
      height="auto"
      contentWidth={960}
      header={<SiteHeader />}
      footer={<ClosingSection />}
      content={
        <LayoutContent
          id="contenido-principal"
          role="main"
          label="Contenido principal de ALMA"
          padding={6}
          isScrollable={false}
        >
          <VStack gap={10}>
            <HeroSection />
            <Divider variant="subtle" />
            <SosDemoSection />
            <Divider variant="subtle" />
            <HowItWorksSection />
            <Divider variant="subtle" />
            <PossibilitiesSection />
            <Divider variant="subtle" />
            <CompatibilitySection />
            <AccessibilitySection />
          </VStack>
        </LayoutContent>
      }
    />
  );
}
