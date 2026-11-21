import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../utils/theme';
import { playClickThock, playHoverTick } from '../utils/soundEffects';

interface ThemeSwitcherProps {
  surface?: 'obsidian' | 'adaptive';
  compact?: boolean;
}

export function ThemeSwitcher({
  surface = 'adaptive',
  compact = false,
}: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  const wrapperClass =
    surface === 'obsidian'
      ? 'bg-[#3e1f0f]/80 border-[#d39a6a]/30 text-[#E8C9B5]'
      : 'bg-[var(--surface-card)] border-[var(--border-copper)] text-[var(--ink-secondary)]';

  const activePillClass =
    surface === 'obsidian'
      ? 'bg-[#9a5a2e] text-[#fff1e8] shadow-xs'
      : 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] shadow-xs';

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-xl border backdrop-blur-xl transition-colors duration-200 shrink-0 ${wrapperClass}`}
    >
      <button
        type="button"
        aria-pressed={!isDark}
        title="Espresso Light Theme"
        onMouseEnter={playHoverTick}
        onClick={() => {
          playClickThock();
          setTheme('espresso');
        }}
        className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap ${
          !isDark
            ? surface === 'obsidian'
              ? 'text-[#fff1e8]'
              : 'text-[var(--btn-solid-text)]'
            : surface === 'obsidian'
            ? 'text-[#E8C9B5]/75 hover:text-[#fff1e8]'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
        }`}
      >
        {!isDark && (
          <motion.span
            layoutId={`theme-pill-${surface}`}
            transition={{ type: 'spring', stiffness: 480, damping: 34 }}
            aria-hidden="true"
            className={`absolute inset-0 rounded-lg ${activePillClass}`}
          />
        )}
        <Sun className="w-3.5 h-3.5 relative z-10 shrink-0" aria-hidden="true" />
        {!compact && <span className="relative z-10 hidden sm:inline">Espresso</span>}
      </button>

      <button
        type="button"
        aria-pressed={isDark}
        title="High-Contrast Dark Mode"
        onMouseEnter={playHoverTick}
        onClick={() => {
          playClickThock();
          setTheme('dark');
        }}
        className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-medium transition-colors cursor-pointer whitespace-nowrap ${
          isDark
            ? surface === 'obsidian'
              ? 'text-[#fff1e8]'
              : 'text-[var(--btn-solid-text)]'
            : surface === 'obsidian'
            ? 'text-[#E8C9B5]/75 hover:text-[#fff1e8]'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
        }`}
      >
        {isDark && (
          <motion.span
            layoutId={`theme-pill-${surface}`}
            transition={{ type: 'spring', stiffness: 480, damping: 34 }}
            aria-hidden="true"
            className={`absolute inset-0 rounded-lg ${activePillClass}`}
          />
        )}
        <Moon className="w-3.5 h-3.5 relative z-10 shrink-0" aria-hidden="true" />
        {!compact && <span className="relative z-10 hidden sm:inline">Dark</span>}
      </button>
    </div>
  );
}
