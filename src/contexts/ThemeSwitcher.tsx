import { useTheme } from './ThemeContext';
import './ThemeSwitcher.css';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    // Apply theme to CSS variables
    applyThemeStyles(newTheme);
  };

  return (
    <div className="theme-switcher">
      <button
        className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
        onClick={() => handleThemeChange('light')}
        title="Light Theme"
      >
        ☀️ Light
      </button>
      <button
        className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
        onClick={() => handleThemeChange('dark')}
        title="Dark Theme"
      >
        🌙 Dark
      </button>
    </div>
  );
}

const applyThemeStyles = (theme: 'light' | 'dark') => {
  const root = document.documentElement;

  if (theme === 'dark') {
    root.style.setProperty('--bg-primary', '#1a1a1a');
    root.style.setProperty('--bg-secondary', '#2d2d2d');
    root.style.setProperty('--text-primary', '#e0e0e0');
    root.style.setProperty('--text-secondary', '#a0a0a0');
    root.style.setProperty('--color-primary', '#64b5f6');
    root.style.setProperty('--border-color', '#404040');
    root.style.setProperty('--nav-bg', '#121212');
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else {
    root.style.setProperty('--bg-primary', '#ffffff');
    root.style.setProperty('--bg-secondary', '#f5f5f5');
    root.style.setProperty('--text-primary', '#2c3e50');
    root.style.setProperty('--text-secondary', '#666666');
    root.style.setProperty('--color-primary', '#3498db');
    root.style.setProperty('--border-color', '#ecf0f1');
    root.style.setProperty('--nav-bg', '#2c3e50');
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  }
};
