import React, { createContext, useContext, useState, useEffect } from 'react';
import { ColorSchemePreset, COLOR_SCHEMES, DEFAULT_COLOR_SCHEME } from '../types/theme';

interface ColorSchemeContextType {
  activeScheme: ColorSchemePreset;
  setColorScheme: (schemeId: string) => void;
  allSchemes: ColorSchemePreset[];
  isPaletteModalOpen: boolean;
  setIsPaletteModalOpen: (open: boolean) => void;
}

const ColorSchemeContext = createContext<ColorSchemeContextType | undefined>(undefined);

export const ColorSchemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeScheme, setActiveSchemeState] = useState<ColorSchemePreset>(() => {
    try {
      const saved = localStorage.getItem('lofs_color_scheme_id');
      if (saved) {
        const found = COLOR_SCHEMES.find(s => s.id === saved);
        if (found) return found;
      }
    } catch {
      // localStorage fallback
    }
    return DEFAULT_COLOR_SCHEME;
  });

  const [isPaletteModalOpen, setIsPaletteModalOpen] = useState(false);

  // Apply CSS custom properties whenever activeScheme changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-accent', activeScheme.accent);
    root.style.setProperty('--theme-accent-hover', activeScheme.accentHover);
    root.style.setProperty('--theme-accent-rgb', activeScheme.accentRgb);
    root.style.setProperty('--theme-accent-text-contrast', activeScheme.contrastText);
    root.setAttribute('data-color-scheme', activeScheme.id);
  }, [activeScheme]);

  const setColorScheme = (schemeId: string) => {
    const found = COLOR_SCHEMES.find(s => s.id === schemeId);
    if (found) {
      setActiveSchemeState(found);
      try {
        localStorage.setItem('lofs_color_scheme_id', found.id);
      } catch {
        // ignore
      }
    }
  };

  return (
    <ColorSchemeContext.Provider
      value={{
        activeScheme,
        setColorScheme,
        allSchemes: COLOR_SCHEMES,
        isPaletteModalOpen,
        setIsPaletteModalOpen,
      }}
    >
      {children}
    </ColorSchemeContext.Provider>
  );
};

export const useColorScheme = () => {
  const context = useContext(ColorSchemeContext);
  if (!context) {
    throw new Error('useColorScheme must be used within a ColorSchemeProvider');
  }
  return context;
};
