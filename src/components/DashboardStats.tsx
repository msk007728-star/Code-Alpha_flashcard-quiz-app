import {
  CheckCircle2,
  Compass,
  Layers,
  Moon,
  Play,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react';
import type { ThemeMode } from '../types/flashcard';

interface DashboardStatsProps {
  totalCards: number;
  studiedCards: number;
  currentPosition: number;
  progressPercent: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onStartStudying: () => void;
  onOpenAddModal: () => void;
  onResetProgress: () => void;
}

export function DashboardStats({
  totalCards,
  studiedCards,
  currentPosition,
  progressPercent,
  theme,
  onToggleTheme,
  onStartStudying,
  onOpenAddModal,
  onResetProgress,
}: DashboardStatsProps) {
  const remainingCards = Math.max(0, totalCards - studiedCards);
  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (progressPercent / 100) * ringCircumference;

  return (
    <section id="dashboard-section" aria-labelledby="dashboard-heading" className="scroll-mt-8">
      {/* Landing Hero & Utility Controls */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            Active Recall Workspace
          </p>
          <h1
            id="dashboard-heading"
            className="font-display mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Study smarter, one card at a time.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Review key concepts with interactive 3D flashcards, monitor mastery across your deck,
            and organize custom cards saved automatically in your browser.
          </p>
        </div>

        {/* Utility controls: Reset Progress & Theme Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-end">
          {studiedCards > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Landing Dashboard Hero Card + KPI Stack */}
      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left/Primary Session Overview & CTAs (6 cols on desktop) */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-white to-blue-50/70 p-6 shadow-xs lg:col-span-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/35">
          <div className="flex items-center gap-5">
            {/* Circular SVG Progress Indicator */}
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84" aria-hidden="true">
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-slate-200/80 dark:text-slate-800"
                />
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="text-blue-600 transition-all duration-500 ease-out dark:text-blue-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono-tabular text-lg font-bold text-slate-900 dark:text-white">
                  {progressPercent}%
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Current Study Session
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {totalCards === 0
                  ? 'Your deck is empty'
                  : progressPercent === 100
                    ? 'All questions completed'
                    : `${remainingCards} ${remainingCards === 1 ? 'question' : 'questions'} remaining`}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {totalCards === 0
                  ? 'Add your first flashcard or restore the sample deck to begin.'
                  : `${studiedCards} of ${totalCards} questions completed in this session.`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={onStartStudying}
              disabled={totalCards === 0}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Start Studying</span>
            </button>

            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add New Flashcard</span>
            </button>
          </div>
        </div>

        {/* Right KPI Stack (6 cols on desktop) */}
        <div className="grid grid-cols-1 gap-4 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Total Flashcards
                </p>
                <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </div>
              <p className="font-mono-tabular mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                {totalCards}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {totalCards === 1 ? 'card in deck' : 'cards in deck'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Questions Completed
                </p>
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <p className="font-mono-tabular mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                {studiedCards}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                of {totalCards} studied
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Current Position
                </p>
                <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              </div>
              <p className="font-mono-tabular mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                {totalCards === 0 ? '0' : currentPosition}
                <span className="text-lg font-medium text-slate-400 dark:text-slate-500">
                  /{totalCards}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {totalCards === 0 ? 'no active card' : `card ${currentPosition} of ${totalCards}`}
              </p>
            </div>
          </div>

          {/* Linear Progress Bar Card */}
          <div className="flex flex-col justify-center rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Study Progress
              </p>
              <span className="font-mono-tabular text-sm font-bold text-slate-900 dark:text-white">
                {progressPercent}%
              </span>
            </div>
            <div
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Study progress percentage"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-300 dark:from-blue-500 dark:to-sky-400"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
              {totalCards > 0 && progressPercent === 100
                ? 'Session complete. Reset progress or shuffle the deck to quiz again.'
                : 'Cards are marked completed automatically when you reveal their answer.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
