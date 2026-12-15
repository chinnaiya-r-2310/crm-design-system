import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { applyCrmTheme } from '../src/design-system/foundations/reference-theme';

export function ReferenceThemePreview({ theme, mode, children }: { theme: string; mode: string; children: ReactNode }) {
  useEffect(() => applyCrmTheme(theme, mode), [theme, mode]);
  return children;
}
