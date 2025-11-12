import { PropsWithChildren, createContext, useContext, useMemo } from "react";
import { ThemeProvider as EmotionProvider, Theme, useTheme as useEmotionTheme } from "@emotion/react";
import designConfig from "@crush/design-config";

export interface DesignTheme extends Theme {
  colors: Record<string, string>;
  radii: Record<string, number>;
  fonts: Record<string, string>;
}

const ThemeContext = createContext<DesignTheme | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useMemo<DesignTheme>(() => ({
    colors: designConfig.theme.colors,
    radii: designConfig.theme.radii,
    fonts: designConfig.theme.fonts
  }), []);

  return (
    <ThemeContext.Provider value={theme}>
      <EmotionProvider theme={theme}>{children}</EmotionProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): DesignTheme {
  const ctx = useContext(ThemeContext) ?? (useEmotionTheme() as DesignTheme);
  if (!ctx) {
    throw new Error("ThemeProvider manquant");
  }
  return ctx;
}
