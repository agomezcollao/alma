'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import NextLink from 'next/link';
import { Link, LinkProvider } from '@astryxdesign/core/Link';
import { Theme } from '@astryxdesign/core/theme';
import { defaultThemeSlug, themes } from '@/astryx-themes';

export type ColorMode = 'system' | 'light' | 'dark';

interface ColorModeContextValue {
  readonly mode: ColorMode;
  readonly cycleMode: () => void;
}

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: 'system',
  cycleMode: () => {},
});

const MODE_ORDER: readonly ColorMode[] = ['system', 'light', 'dark'];

export function useColorMode(): ColorModeContextValue {
  return useContext(ColorModeContext);
}

interface AlmaProvidersProps {
  readonly children: ReactNode;
}

export function AlmaProviders({ children }: AlmaProvidersProps) {
  const [mode, setMode] = useState<ColorMode>('system');

  const cycleMode = useCallback(() => {
    setMode((prev) => {
      const idx = MODE_ORDER.indexOf(prev);
      return MODE_ORDER[(idx + 1) % MODE_ORDER.length];
    });
  }, []);

  const contextValue = useMemo(
    () => ({ mode, cycleMode }),
    [mode, cycleMode],
  );

  return (
    <ColorModeContext.Provider value={contextValue}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LinkProvider component={NextLink}>
          <Link href="#contenido-principal" className="alma-skip-link">
            Saltar al contenido principal
          </Link>
          {children}
        </LinkProvider>
      </Theme>
    </ColorModeContext.Provider>
  );
}
