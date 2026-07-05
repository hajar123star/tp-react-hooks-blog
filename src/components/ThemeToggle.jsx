import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      type="button"
      aria-label="Changer de thème"
    >
      <span className="theme-toggle__icon">{theme === 'light' ? '🌙' : '☀️'}</span>
      {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
    </button>
  );
}
