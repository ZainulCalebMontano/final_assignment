export const themes = {
  light: {
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#2c3e50',
    textSecondary: '#666666',
    primary: '#3498db',
    primaryDark: '#2980b9',
    border: '#ecf0f1',
    navBg: '#2c3e50',
  },
  dark: {
    background: '#1a1a1a',
    surface: '#2d2d2d',
    text: '#e0e0e0',
    textSecondary: '#a0a0a0',
    primary: '#64b5f6',
    primaryDark: '#42a5f5',
    border: '#404040',
    navBg: '#121212',
  },
};

export type ThemeName = keyof typeof themes;

export const applyTheme = (themeName: ThemeName) => {
  const theme = themes[themeName];
  const root = document.documentElement;

  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });
};
