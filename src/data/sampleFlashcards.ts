import type { Flashcard } from '../types/flashcard';

export function createSampleFlashcards(): Flashcard[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'sample-html-01',
      question: 'What is HTML?',
      answer: 'HTML stands for HyperText Markup Language.',
      topic: 'Web Markup',
      studied: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-css-02',
      question: 'What is CSS?',
      answer: 'CSS stands for Cascading Style Sheets.',
      topic: 'Styling',
      studied: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-js-03',
      question: 'What is JavaScript?',
      answer: 'JavaScript is a programming language used to make web pages interactive.',
      topic: 'Web Programming',
      studied: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-python-04',
      question: 'What is Python?',
      answer: 'Python is a high-level programming language.',
      topic: 'Programming',
      studied: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-algorithm-05',
      question: 'What is an algorithm?',
      answer: 'An algorithm is a sequence of steps used to solve a problem.',
      topic: 'Computer Science',
      studied: false,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
