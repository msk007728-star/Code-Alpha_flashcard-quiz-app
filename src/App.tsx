import { useCallback, useEffect, useMemo, useState } from 'react';
import { DashboardStats } from './components/DashboardStats';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { FlashcardModal } from './components/FlashcardModal';
import { FlashcardViewer } from './components/FlashcardViewer';
import { ManageFlashcards } from './components/ManageFlashcards';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/ToastContainer';
import { createSampleFlashcards } from './data/sampleFlashcards';
import type {
  AppSection,
  CardFilter,
  Flashcard,
  ThemeMode,
  ToastMessage,
} from './types/flashcard';
import {
  generateFlashcardId,
  loadFlashcardsFromStorage,
  loadThemeFromStorage,
  parseImportedFlashcards,
  saveFlashcardsToStorage,
  saveThemeToStorage,
} from './utils/storage';

export default function App() {
  const [cards, setCards] = useState<Flashcard[]>(() => loadFlashcardsFromStorage());
  const [theme, setTheme] = useState<ThemeMode>(() => loadThemeFromStorage());
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filter, setFilter] = useState<CardFilter>('all');

  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null);
  const [deletingCard, setDeletingCard] = useState<Flashcard | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply light/dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemeToStorage(theme);
  }, [theme]);

  // Persist flashcards automatically whenever cards change
  useEffect(() => {
    const saved = saveFlashcardsToStorage(cards);
    if (!saved) {
      setToasts((prev) => [
        ...prev.slice(-2),
        {
          id: `storage-err-${Date.now()}`,
          type: 'error',
          message: 'Unable to save flashcards to browser LocalStorage.',
        },
      ]);
    }
  }, [cards]);

  const showToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Derived statistics
  const totalCards = cards.length;
  const studiedCards = useMemo(() => cards.filter((card) => card.studied).length, [cards]);
  const progressPercent = useMemo(() => {
    if (totalCards === 0) {
      return 0;
    }
    return Math.round((studiedCards / totalCards) * 100);
  }, [studiedCards, totalCards]);

  // Safe current index & active card
  const safeIndex = totalCards > 0 ? Math.min(Math.max(0, currentIndex), totalCards - 1) : 0;
  const currentPosition = totalCards > 0 ? safeIndex + 1 : 0;
  const activeCard = totalCards > 0 ? cards[safeIndex] : null;

  // Filtered flashcards for Manage section (supports question, answer, and topic search)
  const filteredCards = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return cards.filter((card) => {
      if (filter === 'studied' && !card.studied) {
        return false;
      }
      if (filter === 'unstudied' && card.studied) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        card.question.toLowerCase().includes(normalizedQuery) ||
        card.answer.toLowerCase().includes(normalizedQuery) ||
        card.topic.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [cards, filter, searchQuery]);

  const handleNavigate = useCallback((section: AppSection) => {
    setActiveSection(section);
    const targetId =
      section === 'dashboard'
        ? 'dashboard-section'
        : section === 'study'
          ? 'study-section'
          : 'manage-section';
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleStartStudying = useCallback(() => {
    if (totalCards === 0) {
      return;
    }
    setActiveSection('study');
    setIsFlipped(false);
    const studyEl = document.getElementById('study-section');
    if (studyEl) {
      studyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      document.getElementById('show-answer-btn')?.focus({ preventScroll: true });
    }, 300);
  }, [totalCards]);

  const markCardStudied = useCallback((cardId: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === cardId && !card.studied
          ? { ...card, studied: true, updatedAt: new Date().toISOString() }
          : card
      )
    );
  }, []);

  const handleShowAnswer = useCallback(() => {
    setIsFlipped(true);
    if (activeCard) {
      markCardStudied(activeCard.id);
    }
  }, [activeCard, markCardStudied]);

  const handleHideAnswer = useCallback(() => {
    setIsFlipped(false);
  }, []);

  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => {
      const next = !prev;
      if (next && activeCard) {
        markCardStudied(activeCard.id);
      }
      return next;
    });
  }, [activeCard, markCardStudied]);

  const handlePrevious = useCallback(() => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
      setIsFlipped(false);
    }
  }, [safeIndex]);

  const handleNext = useCallback(() => {
    if (safeIndex < totalCards - 1) {
      setCurrentIndex(safeIndex + 1);
      setIsFlipped(false);
    }
  }, [safeIndex, totalCards]);

  const handleSelectIndex = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalCards) {
        setCurrentIndex(index);
        setIsFlipped(false);
      }
    },
    [totalCards]
  );

  const handleShuffleDeck = useCallback(() => {
    if (cards.length < 2) {
      return;
    }
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    showToast('info', 'Study deck shuffled.');
  }, [cards, showToast]);

  // Keyboard shortcuts for study mode when no modal or input is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFormModalOpen || deletingCard !== null || totalCards === 0) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      if (tagName === 'input' || tagName === 'textarea' || tagName === 'select') {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === ' ' && tagName !== 'button' && target?.getAttribute('role') !== 'button') {
        e.preventDefault();
        handleToggleFlip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isFormModalOpen,
    deletingCard,
    totalCards,
    handlePrevious,
    handleNext,
    handleToggleFlip,
  ]);

  const handleToggleStudied = useCallback((cardId: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === cardId
          ? { ...card, studied: !card.studied, updatedAt: new Date().toISOString() }
          : card
      )
    );
  }, []);

  const handleResetProgress = useCallback(() => {
    setCards((prev) =>
      prev.map((card) => ({
        ...card,
        studied: false,
        updatedAt: new Date().toISOString(),
      }))
    );
    setIsFlipped(false);
    showToast('info', 'Study progress has been reset.');
  }, [showToast]);

  const handleOpenAddModal = useCallback(() => {
    setEditingCard(null);
    setIsFormModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((card: Flashcard) => {
    setEditingCard(card);
    setIsFormModalOpen(true);
  }, []);

  const handleSaveFlashcard = useCallback(
    (question: string, answer: string, topic: string, editingId?: string) => {
      const now = new Date().toISOString();

      if (editingId) {
        setCards((prev) =>
          prev.map((card) =>
            card.id === editingId
              ? { ...card, question, answer, topic, updatedAt: now }
              : card
          )
        );
        setIsFormModalOpen(false);
        setEditingCard(null);
        showToast('success', 'Flashcard updated successfully.');
        return;
      }

      const newCard: Flashcard = {
        id: generateFlashcardId(),
        question,
        answer,
        topic,
        studied: false,
        createdAt: now,
        updatedAt: now,
      };

      const nextCards = [...cards, newCard];
      setCards(nextCards);
      setCurrentIndex(nextCards.length - 1);
      setIsFlipped(false);
      setFilter('all');
      setSearchQuery('');
      setIsFormModalOpen(false);
      setEditingCard(null);
      showToast('success', 'New flashcard added to your deck.');
    },
    [cards, showToast]
  );

  const handleConfirmDelete = useCallback(
    (cardId: string) => {
      const deletedIndex = cards.findIndex((c) => c.id === cardId);
      const nextCards = cards.filter((c) => c.id !== cardId);

      setCards(nextCards);
      setCurrentIndex((prevIndex) => {
        if (nextCards.length === 0) {
          return 0;
        }
        if (deletedIndex !== -1 && deletedIndex < prevIndex) {
          return Math.max(0, prevIndex - 1);
        }
        return Math.min(prevIndex, nextCards.length - 1);
      });

      setIsFlipped(false);
      setDeletingCard(null);
      showToast('success', 'Flashcard deleted.');
    },
    [cards, showToast]
  );

  const handleSelectStudyCard = useCallback(
    (cardId: string) => {
      const index = cards.findIndex((c) => c.id === cardId);
      if (index !== -1) {
        setCurrentIndex(index);
        setIsFlipped(false);
        setActiveSection('study');
        const studyEl = document.getElementById('study-section');
        if (studyEl) {
          studyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [cards]
  );

  const handleRestoreSamples = useCallback(() => {
    const samples = createSampleFlashcards();
    setCards(samples);
    setCurrentIndex(0);
    setIsFlipped(false);
    setSearchQuery('');
    setFilter('all');
    showToast('success', 'Default sample flashcards restored.');
  }, [showToast]);

  const handleExportDeck = useCallback(() => {
    if (cards.length === 0) {
      return;
    }
    const payload = JSON.stringify(cards, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flashcards-deck.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('success', 'Flashcard deck exported as JSON.');
  }, [cards, showToast]);

  const handleImportDeck = useCallback(
    (rawJson: string) => {
      try {
        const imported = parseImportedFlashcards(rawJson);
        const existingIds = new Set(cards.map((c) => c.id));
        const normalized = imported.map((card) =>
          existingIds.has(card.id) ? { ...card, id: generateFlashcardId() } : card
        );
        const nextCards = [...cards, ...normalized];
        setCards(nextCards);
        setFilter('all');
        setSearchQuery('');
        showToast(
          'success',
          `Imported ${normalized.length} ${normalized.length === 1 ? 'flashcard' : 'flashcards'}.`
        );
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to import JSON flashcard file.';
        showToast('error', message);
      }
    },
    [cards, showToast]
  );

  return (
    <div className="app-canvas-gradient min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAddModal={handleOpenAddModal}
      />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <DashboardStats
          totalCards={totalCards}
          studiedCards={studiedCards}
          currentPosition={currentPosition}
          progressPercent={progressPercent}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onStartStudying={handleStartStudying}
          onOpenAddModal={handleOpenAddModal}
          onResetProgress={handleResetProgress}
        />

        <FlashcardViewer
          cards={cards}
          currentIndex={safeIndex}
          isFlipped={isFlipped}
          onShowAnswer={handleShowAnswer}
          onHideAnswer={handleHideAnswer}
          onToggleFlip={handleToggleFlip}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onSelectIndex={handleSelectIndex}
          onShuffleDeck={handleShuffleDeck}
          onToggleStudied={handleToggleStudied}
          onEditCard={handleOpenEditModal}
          onDeleteCard={(card) => setDeletingCard(card)}
          onOpenAddModal={handleOpenAddModal}
          onRestoreSamples={handleRestoreSamples}
        />

        <ManageFlashcards
          cards={cards}
          filteredCards={filteredCards}
          searchQuery={searchQuery}
          filter={filter}
          activeCardId={activeCard?.id ?? null}
          onSearchChange={setSearchQuery}
          onFilterChange={setFilter}
          onSelectStudyCard={handleSelectStudyCard}
          onEditCard={handleOpenEditModal}
          onDeleteCard={(card) => setDeletingCard(card)}
          onOpenAddModal={handleOpenAddModal}
          onRestoreSamples={handleRestoreSamples}
          onExportDeck={handleExportDeck}
          onImportDeck={handleImportDeck}
        />
      </main>

      <footer className="mt-10 border-t border-slate-200 bg-white/70 py-6 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <span>Flashcard Quiz App · CodeAlpha App Development Internship (Task 1)</span>
          <span>Saved automatically in browser LocalStorage</span>
        </div>
      </footer>

      <FlashcardModal
        isOpen={isFormModalOpen}
        editingCard={editingCard}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingCard(null);
        }}
        onSave={handleSaveFlashcard}
      />

      <DeleteConfirmModal
        card={deletingCard}
        onCancel={() => setDeletingCard(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
