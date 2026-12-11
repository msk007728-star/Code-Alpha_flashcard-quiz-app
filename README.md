# Flashcard Quiz App

A modern, responsive educational Flashcard Quiz Application built for **CodeAlpha App Development Internship – Task 1**. Students can study interactive 3D flip flashcards, track their completion progress, organize cards by topic, shuffle decks, export/import decks as JSON, switch between light and dark themes, and manage cards with persistent browser `localStorage`.

---

## Features

- **Study Dashboard**: Live metrics for Total Flashcards, Questions Completed, Current Card Position, circular & linear Study Progress indicators, and quick actions (`Start Studying`, `Add New Flashcard`, `Reset Progress`).
- **Interactive 3D Flashcard Deck**:
  - Question and topic displayed on the front and Answer on the back.
  - Smooth 3D flip animation with `Show Answer` and `Hide Answer` buttons (plus click-to-flip and `Spacebar` shortcut).
  - Automatic `Card X of Y` numbering, quick-jump index buttons, `Shuffle` deck ordering, and automatic completion tracking.
- **Deck Navigation**:
  - `Previous` and `Next` navigation buttons (plus `Left` / `Right` arrow shortcuts).
  - `Previous` disabled on the first card and `Next` disabled on the last card.
  - Automatically resets answer visibility to the front Question side when switching cards.
- **Full CRUD & Deck Management**:
  - **Add Flashcard**: Form with Topic, Question, and Answer validation preventing empty submissions.
  - **Edit Flashcard**: Update existing flashcards cleanly without duplicates.
  - **Delete Flashcard**: Confirmation dialog before deletion, safe index adjustment, and instant statistics update.
  - **Search, Filter, Import & Export**: Search across questions, answers, and topics; filter by `All`, `Remaining`, or `Completed`; and export/import study decks as `.json` files.
- **Light & Dark Themes**: Persisted theme toggle with accessible contrast across all components.
- **Persistent Browser Storage**: Automatic `localStorage` synchronization with safe JSON validation and 5 pre-loaded educational sample flashcards on first launch.

---

## Technologies Used

- **HTML5 & CSS3 / Tailwind CSS v4**
- **TypeScript & React 19**
- **Vite** (Development server & production bundler)
- **Lucide React** (Accessible UI icons)
- **Browser LocalStorage API** (Zero paid APIs or backend databases required)

---

## How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Build for production**:
   ```bash
   npm run build
   ```

---

## CodeAlpha Internship Information

- **Internship Track**: App Development
- **Task**: Task 1 – Flashcard Quiz App
- **Recommended GitHub Repository Name**: `CodeAlpha_FlashcardQuizApp`
