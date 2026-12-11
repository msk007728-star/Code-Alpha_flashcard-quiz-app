import { AlertCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { Flashcard } from '../types/flashcard';

interface FlashcardModalProps {
  isOpen: boolean;
  editingCard: Flashcard | null;
  onClose: () => void;
  onSave: (question: string, answer: string, topic: string, editingId?: string) => void;
}

export function FlashcardModal({
  isOpen,
  editingCard,
  onClose,
  onSave,
}: FlashcardModalProps) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [topic, setTopic] = useState('General');
  const [errors, setErrors] = useState<{ question?: string; answer?: string }>({});
  const questionInputRef = useRef<HTMLTextAreaElement>(null);
  const answerInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuestion(editingCard ? editingCard.question : '');
      setAnswer(editingCard ? editingCard.answer : '');
      setTopic(editingCard ? editingCard.topic : 'General');
      setErrors({});
      const timer = window.setTimeout(() => {
        questionInputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, editingCard]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const isEditMode = Boolean(editingCard);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedQuestion = question.trim();
    const trimmedAnswer = answer.trim();
    const trimmedTopic = topic.trim() || 'General';
    const nextErrors: { question?: string; answer?: string } = {};

    if (!trimmedQuestion) {
      nextErrors.question = 'Please enter a question before saving.';
    }
    if (!trimmedAnswer) {
      nextErrors.answer = 'Please enter an answer before saving.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.question) {
        questionInputRef.current?.focus();
      } else if (nextErrors.answer) {
        answerInputRef.current?.focus();
      }
      return;
    }

    onSave(trimmedQuestion, trimmedAnswer, trimmedTopic, editingCard?.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flashcard-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-enter max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="flashcard-modal-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              {isEditMode ? 'Edit Flashcard' : 'Add New Flashcard'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {isEditMode
                ? 'Update the topic, front question, and back answer for this card.'
                : 'Author a clear prompt on the front and a concise answer on the back.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="flashcard-topic-input"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Topic / Subject <span className="text-xs font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="flashcard-topic-input"
              type="text"
              list="flashcard-topic-suggestions"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Web Programming, Biology, Math"
              maxLength={48}
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-shadow focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
            />
            <datalist id="flashcard-topic-suggestions">
              <option value="General" />
              <option value="Web Markup" />
              <option value="Styling" />
              <option value="Web Programming" />
              <option value="Programming" />
              <option value="Computer Science" />
            </datalist>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="flashcard-question-input"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Question (Card Front) <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <span className="font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                {question.trim().length} chars
              </span>
            </div>
            <textarea
              ref={questionInputRef}
              id="flashcard-question-input"
              rows={3}
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                if (errors.question && e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, question: undefined }));
                }
              }}
              placeholder="e.g., What does HTTP stand for?"
              aria-invalid={Boolean(errors.question)}
              aria-describedby={errors.question ? 'question-error' : undefined}
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-shadow focus:outline-none dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 ${
                errors.question
                  ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20 dark:border-red-500'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:focus:border-blue-400'
              }`}
            />
            {errors.question && (
              <p
                id="question-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.question}</span>
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="flashcard-answer-input"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Answer (Card Back) <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <span className="font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                {answer.trim().length} chars
              </span>
            </div>
            <textarea
              ref={answerInputRef}
              id="flashcard-answer-input"
              rows={4}
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                if (errors.answer && e.target.value.trim()) {
                  setErrors((prev) => ({ ...prev, answer: undefined }));
                }
              }}
              placeholder="e.g., HyperText Transfer Protocol, the foundation of data communication on the Web."
              aria-invalid={Boolean(errors.answer)}
              aria-describedby={errors.answer ? 'answer-error' : undefined}
              className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-shadow focus:outline-none dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 ${
                errors.answer
                  ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20 dark:border-red-500'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:focus:border-blue-400'
              }`}
            />
            {errors.answer && (
              <p
                id="answer-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.answer}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-150 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {isEditMode ? 'Save Changes' : 'Save Flashcard'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
