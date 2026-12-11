import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RotateCw,
  Shuffle,
  Trash2,
} from 'lucide-react';
import type { Flashcard } from '../types/flashcard';

interface FlashcardViewerProps {
  cards: Flashcard[];
  currentIndex: number;
  isFlipped: boolean;
  onShowAnswer: () => void;
  onHideAnswer: () => void;
  onToggleFlip: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
  onShuffleDeck: () => void;
  onToggleStudied: (cardId: string) => void;
  onEditCard: (card: Flashcard) => void;
  onDeleteCard: (card: Flashcard) => void;
  onOpenAddModal: () => void;
  onRestoreSamples: () => void;
}

export function FlashcardViewer({
  cards,
  currentIndex,
  isFlipped,
  onShowAnswer,
  onHideAnswer,
  onToggleFlip,
  onPrevious,
  onNext,
  onSelectIndex,
  onShuffleDeck,
  onToggleStudied,
  onEditCard,
  onDeleteCard,
  onOpenAddModal,
  onRestoreSamples,
}: FlashcardViewerProps) {
  const totalCards = cards.length;
  const safeIndex = totalCards > 0 ? Math.min(Math.max(0, currentIndex), totalCards - 1) : 0;
  const activeCard = totalCards > 0 ? cards[safeIndex] : null;
  const isFirst = safeIndex === 0;
  const isLast = safeIndex >= totalCards - 1;

  if (!activeCard) {
    return (
      <section
        id="study-section"
        aria-labelledby="study-heading"
        className="scroll-mt-8 border-t border-slate-200/90 pt-10 dark:border-slate-800"
      >
        <div className="flex items-center justify-between">
          <h2
            id="study-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Interactive Study Deck
          </h2>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-2xs dark:border-slate-700 dark:bg-slate-900">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            No flashcards available to study
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Create your own question-and-answer flashcard or restore the default sample deck to
            start practicing.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add First Flashcard</span>
            </button>
            <button
              type="button"
              onClick={onRestoreSamples}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>Load Sample Deck</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const deckPositionPercent = Math.round(((safeIndex + 1) / totalCards) * 100);

  return (
    <section
      id="study-section"
      aria-labelledby="study-heading"
      className="scroll-mt-8 border-t border-slate-200/90 pt-10 dark:border-slate-800"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="study-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Interactive Study Deck
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Test your recall on the question front, then flip to verify the answer.
          </p>
        </div>

        {/* Card Index, Shuffle & Studied Status */}
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <span
            aria-live="polite"
            className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-100"
          >
            Card {safeIndex + 1} of {totalCards}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            |
          </span>
          <button
            type="button"
            onClick={onShuffleDeck}
            disabled={totalCards < 2}
            aria-label="Shuffle flashcards order"
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-50 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shuffle</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleStudied(activeCard.id)}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
              activeCard.studied
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-400 dark:hover:bg-emerald-900/50'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {activeCard.studied ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" aria-hidden="true" />
                <span>Mark Completed</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3D Flip Card Stage */}
      <div className="mx-auto mt-6 max-w-3xl">
        {/* Subtle deck position indicator */}
        <div className="mb-3 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-500"
              style={{ width: `${deckPositionPercent}%` }}
            />
          </div>
          <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
            {safeIndex + 1}/{totalCards}
          </span>
        </div>

        <div className="flashcard-perspective h-[330px] w-full sm:h-[360px]" aria-live="polite">
          <div
            role="button"
            tabIndex={0}
            aria-label={
              isFlipped
                ? `Flashcard ${safeIndex + 1} answer side: ${activeCard.answer}. Press Enter or Space to show question.`
                : `Flashcard ${safeIndex + 1} question side: ${activeCard.question}. Press Enter or Space to reveal answer.`
            }
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleFlip();
              }
            }}
            className={`flashcard-inner cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
              isFlipped ? 'is-flipped' : ''
            }`}
          >
            {/* FRONT FACE: QUESTION */}
            <div
              aria-hidden={isFlipped}
              className={`flashcard-face flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-white to-slate-50/90 p-5 shadow-md transition-shadow duration-200 hover:shadow-lg sm:p-8 dark:border-slate-700/90 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/85 ${
                isFlipped ? 'pointer-events-none' : ''
              }`}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-100 pb-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span className="truncate">Question · {activeCard.topic}</span>
                <span className="font-mono-tabular shrink-0">
                  Card {safeIndex + 1} of {totalCards}
                </span>
              </div>

              <div className="my-auto max-h-full overflow-y-auto px-2 py-4 text-center">
                <p
                  className="font-display text-xl font-bold leading-snug tracking-tight break-words text-slate-900 sm:text-[1.85rem] dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {activeCard.question}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Click card or press Show Answer</span>
                <span
                  className={`shrink-0 ${
                    activeCard.studied ? 'font-medium text-emerald-700 dark:text-emerald-400' : ''
                  }`}
                >
                  {activeCard.studied ? 'Completed' : 'Pending review'}
                </span>
              </div>
            </div>

            {/* BACK FACE: ANSWER */}
            <div
              aria-hidden={!isFlipped}
              className={`flashcard-face flashcard-face-back flex flex-col justify-between rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/85 via-white to-sky-50/70 p-5 shadow-md transition-shadow duration-200 hover:shadow-lg sm:p-8 dark:border-blue-800/80 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/50 ${
                !isFlipped ? 'pointer-events-none' : ''
              }`}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-blue-100/80 pb-3 text-xs font-semibold text-blue-700 dark:border-blue-900/60 dark:text-blue-300">
                <span className="truncate">Answer · {activeCard.topic}</span>
                <span className="font-mono-tabular shrink-0">
                  Card {safeIndex + 1} of {totalCards}
                </span>
              </div>

              <div className="my-auto flex max-h-full flex-col items-center justify-center gap-3 overflow-y-auto px-2 py-4 text-center">
                <p className="max-w-xl text-xs font-medium break-words text-slate-500 dark:text-slate-400">
                  {activeCard.question}
                </p>
                <p
                  className="font-display max-w-2xl text-lg font-semibold leading-relaxed break-words text-slate-900 sm:text-2xl dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {activeCard.answer}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-blue-100/80 pt-3 text-xs text-slate-500 dark:border-blue-900/60 dark:text-slate-400">
                <span>Click card or press Hide Answer</span>
                <span className="shrink-0 font-medium text-emerald-700 dark:text-emerald-400">
                  Marked Completed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Study Controls Bar */}
        <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          {/* Previous / Next Navigation */}
          <div className="flex items-center justify-between gap-2.5 sm:justify-start">
            <button
              type="button"
              onClick={onPrevious}
              disabled={isFirst}
              aria-label="Previous flashcard"
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:shadow-none sm:flex-initial dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={isLast}
              aria-label="Next flashcard"
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-xs active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:shadow-none sm:flex-initial dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Explicit Show Answer / Hide Answer Buttons */}
          <div className="flex items-center justify-center">
            {!isFlipped ? (
              <button
                type="button"
                id="show-answer-btn"
                onClick={onShowAnswer}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Show Answer</span>
              </button>
            ) : (
              <button
                type="button"
                id="hide-answer-btn"
                onClick={onHideAnswer}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-blue-600 bg-blue-50 px-6 py-2.5 text-sm font-semibold text-blue-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-100 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/60"
              >
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Hide Answer</span>
              </button>
            )}
          </div>

          {/* Quick Card Edit / Delete */}
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => onEditCard(activeCard)}
              aria-label={`Edit flashcard: ${activeCard.question}`}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-initial dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={() => onDeleteCard(activeCard)}
              aria-label={`Delete flashcard: ${activeCard.question}`}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-red-200 bg-white px-3.5 py-2 text-sm font-medium text-red-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:flex-initial dark:border-red-900/60 dark:bg-slate-900 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Direct Card Quick-Jump Index */}
        {totalCards > 1 && totalCards <= 20 && (
          <div
            aria-label="Quick jump to flashcard"
            className="mt-5 flex flex-wrap items-center justify-center gap-1.5"
          >
            {cards.map((card, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`Jump to card ${idx + 1}: ${card.question}${card.studied ? ' (Completed)' : ''}`}
                  aria-current={isSelected ? 'step' : undefined}
                  className={`font-mono-tabular inline-flex h-8 min-w-[32px] cursor-pointer items-center justify-center rounded-md px-2 text-xs font-semibold transition-all duration-150 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs dark:bg-blue-500'
                      : card.studied
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}

        {/* Unobtrusive keyboard hint */}
        <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
          Keyboard shortcuts: Left / Right arrows to switch cards · Spacebar to flip card
        </p>
      </div>
    </section>
  );
}
