import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export type AppView = 'explorer' | 'lab' | 'calculator' | 'synergy' | 'cycles' | 'interactions' | 'nutrition' | 'brief';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  userDisplayName: string | null;
  onAuthAction: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'explorer', label: 'Explorer' },
  { id: 'lab', label: '3D Lab' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'synergy', label: 'Synergy' },
  { id: 'cycles', label: 'Cycles' },
  { id: 'interactions', label: 'Interactions' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'brief', label: 'Clinician Brief' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  userDisplayName,
  onAuthAction,
}) => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="no-print border-b border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#07090E] transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:h-16 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="min-h-[3.5rem] lg:min-h-0 flex flex-wrap items-center justify-between gap-2 sm:gap-4 lg:contents">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('explorer')}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 rounded"
          >
            Peptidelab Atlas
          </button>

          {/* Zone 3 (mobile right / desktop right via lg:order-3): Theme toggle + Auth */}
          <div className="flex items-center gap-2 sm:gap-3 lg:order-3 shrink-0">
            <div
              role="group"
              aria-label="Color theme"
              className="inline-flex items-center p-0.5 rounded-lg border border-slate-300 dark:border-[#1E293B] bg-slate-100 dark:bg-[#0F141F]"
            >
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                aria-label="Switch to Dark Lab theme"
                onClick={() => setTheme('dark')}
                className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-600 ${
                  theme === 'dark'
                    ? 'bg-slate-900 text-cyan-400 dark:bg-[#151C2C] dark:text-cyan-400 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Dark</span>
                <span className="hidden sm:inline">Dark Lab</span>
              </button>
              <button
                type="button"
                aria-pressed={theme === 'light'}
                aria-label="Switch to Clinical White theme"
                onClick={() => setTheme('light')}
                className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-600 ${
                  theme === 'light'
                    ? 'bg-white text-cyan-800 shadow-xs ring-1 ring-slate-300/80'
                    : 'text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">White</span>
                <span className="hidden sm:inline">Clinical White</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onAuthAction}
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-medium rounded-lg bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 max-w-[140px] sm:max-w-[180px] truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
            >
              {userDisplayName ? userDisplayName : 'Sign In'}
            </button>
          </div>
        </div>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200 dark:border-[#1E293B] py-2 lg:order-2 lg:w-auto lg:flex-1 lg:justify-center lg:border-t-0 lg:py-0 xl:gap-x-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 text-xs xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-cyan-600 ${
                  isActive
                    ? 'text-cyan-700 border-cyan-700 dark:text-cyan-400 dark:border-cyan-400'
                    : 'text-slate-600 border-transparent hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
