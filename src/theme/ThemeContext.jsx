import { useEffect, useState } from 'react';
import { themes } from './themes';
import { ThemeContext } from './useTheme';

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState(() => {
    const saved = localStorage.getItem('cmr-theme');
    return saved && themes[saved] ? saved : 'dark';
  });

  const theme = themes[themeKey];

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });
    root.style.setProperty('--font-sans', theme.fonts.sans);
    root.style.setProperty('--font-mono', theme.fonts.mono);
    root.setAttribute('data-theme', themeKey);
    localStorage.setItem('cmr-theme', themeKey);
  }, [theme, themeKey]);

  const toggleTheme = () => {
    setThemeKey((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, themeKey, setThemeKey, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}