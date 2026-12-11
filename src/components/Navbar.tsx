import { Plus } from 'lucide-react';
import type { AppSection } from '../types/flashcard';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onOpenAddModal: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenAddModal }: NavbarProps) {
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'study', label: 'Study Deck' },
    { id: 'manage', label: 'Manage Cards' },
  ];

  return (
    <header className="border-b border-slate-200/90 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#dashboard-section"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('dashboard');
          }}
          className="font-display shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:text-lg dark:text-white"
        >
          Flashcard Quiz App
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}-section`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-3.5 h-0.5 bg-blue-600 dark:bg-blue-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-sm active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:gap-2 sm:px-4 sm:text-sm dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Flashcard</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      <nav
        aria-label="Mobile Navigation"
        className="flex items-center justify-around border-t border-slate-100 px-4 py-1.5 md:hidden dark:border-slate-800/80"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'text-blue-600 underline decoration-2 underline-offset-4 dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
