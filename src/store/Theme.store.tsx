import { create } from 'zustand';
import { DarkColors, LightColors } from '../utils/theme/colors';

type ThemeType = 'light' | 'dark';

interface ThemeState {
  theme: ThemeType;
  colors: typeof LightColors;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'light',
  colors: LightColors,
  toggleTheme: () => {
    const current = get().theme;
    const newTheme = current === 'light' ? 'dark' : 'light';
    set({
      theme: newTheme,
      colors: newTheme === 'dark' ? DarkColors : LightColors,
    });
  },
}));
