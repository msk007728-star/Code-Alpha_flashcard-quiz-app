import {
  CheckCircle2,
  Circle,
  Download,
  Pencil,
  Play,
  Plus,
  RotateCw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRef } from 'react';
import type { ChangeEvent } from 'react';
import type { CardFilter, Flashcard } from '../types/flashcard';

interface ManageFlashcardsProps {
  cards: Flashcard[];
  filteredCards: Flashcard[];
  searchQuery: string;
  filter: CardFilter;
  activeCardId: string | null;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: CardFilter) => void;
  onSelectStudyCard: (cardId: string) => void;
  onEditCard: (card: Flashcard) => void;
  onDeleteCard: (card: Flashcard) => void;
  onOpenAddModal: () => void;
  onRestoreSamples: () => void;
  onExportDeck: () => void;
  onImportDeck: (rawJson: string) => void;
}

export function ManageFlashcards({
  cards,
  filteredCards,
  searchQuery,
  filter,
  activeCardId,
  onSearchChange,
  onFilterChange,
  onSelectStudyCard,
  onEditCard,
  onDeleteCard,
  onOpenAddModal,
  onRestoreSamples,
  onExportDeck,
  onImportDeck,
}: ManageFlashcardsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filterTabs: { id: CardFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: cards.length },
    { id: 'unstudied', label: 'Remaining', count: cards.filter((c) => !c.studied).length },
    { id: 'studied', label: 'Completed', count: cards.filter((c) => c.studied).length },
  ];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportDeck(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section
      id="manage-section"
      aria-labelledby="manage-heading"
      className="scroll-mt-8 border-t border-slate-200/90 pt-10 dark:border-slate-800"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="manage-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Manage Flashcards
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Search by keyword or topic, import/export decks, or update existing cards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-50 active:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportDeck}
            disabled={cards.length === 0}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-50 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Flashcard</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search questions, answers, or topics..."
            aria-label="Search flashcards"
            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white py-2 pr-4 pl-10 text-sm text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
          />
        </div>

        {/* Interactive Segmented Filter */}
        <div
          role="tablist"
          aria-label="Filter flashcards by study status"
          className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200/80 bg-slate-100/90 p-1 sm:self-auto dark:border-slate-800 dark:bg-slate-900"
        >
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(tab.id)}
                className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label} <span className="font-mono-tabular">({tab.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards List or Empty State */}
      {cards.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Your flashcard library is empty
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-300">
            Add a new flashcard, import a JSON deck, or reload the five default sample cards.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Flashcard</span>
            </button>
            <button
              type="button"
              onClick={onRestoreSamples}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>Load Sample Deck</span>
            </button>
          </div>
        </div>
      ) : filteredCards.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            No flashcards match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onFilterChange('all');
            }}
            className="mt-3 inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
          <ul className="divide-y divide-slate-200/90 dark:divide-slate-800">
            {filteredCards.map((card) => {
              const globalIndex = cards.findIndex((c) => c.id === card.id);
              const isCurrent = card.id === activeCardId;

              return (
                <li
                  key={card.id}
                  className={`flex flex-col justify-between gap-4 p-4 transition-colors duration-150 sm:flex-row sm:items-center sm:px-6 sm:py-5 ${
                    isCurrent
                      ? 'bg-blue-50/60 dark:bg-blue-950/25'
                      : 'hover:bg-slate-50/90 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    {/* Unboxed inline metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-300">
                        #{globalIndex + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        {card.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          card.studied
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {card.studied ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{card.studied ? 'Completed' : 'Remaining'}</span>
                      </span>
                      {isCurrent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-blue-600 dark:text-blue-400">
                            Active Card
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display mt-1.5 text-base font-semibold break-words text-slate-900 dark:text-white">
                      {card.question}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed break-words text-slate-600 dark:text-slate-300">
                      {card.answer}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectStudyCard(card.id)}
                      aria-label={`Study flashcard: ${card.question}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Study</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditCard(card)}
                      aria-label={`Edit flashcard: ${card.question}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteCard(card)}
                      aria-label={`Delete flashcard: ${card.question}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-red-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-red-900/60 dark:bg-slate-800 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
