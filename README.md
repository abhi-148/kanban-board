# Kanban Board – Frontend Technical Assessment

## Overview
This project is a single-screen Kanban Board built as part of a Frontend Technical Assessment.
The objective of this assignment is to demonstrate UI engineering maturity, global state
management, drag-and-drop interactions, and real-time browser event handling.

The application allows users to:
- Reorder tasks within the same column
- Move tasks across different columns
- Experience a proactive UI response when the browser goes offline

---

## Tech Stack
- React JS (Vite)
- Zustand (Global State Management)
- @dnd-kit (Drag and Drop)
- Custom CSS (UI & Layout)
- react-hot-toast (User notifications)

---

## Project Structure

src/
├── components/
│ ├── Board.jsx
│ ├── Column.jsx
│ ├── Card.jsx
│
├── store/
│ └── useBoardStore.js
│
├── hooks/
│ └── useNetworkStatus.js
│
├── data/
│ └── initialData.js
│
├── App.jsx
├── main.jsx
└── index.css



---

## State Management
The entire Kanban board state is managed globally using Zustand.

- Cards are stored separately using unique IDs
- Columns only maintain arrays of card IDs
- This avoids duplication and keeps state updates predictable

This structure is similar to how production tools like Jira and Trello manage board data.

---

## Drag and Drop Logic
- Implemented using @dnd-kit
- Each card uses a stable and unique identifier
- Drag logic is handled centrally in the Board component
- State updates are immutable to maintain integrity

This ensures smooth interactions and avoids unnecessary re-renders.

---

## Offline Guard
The application actively monitors the browser’s network status.

- When the browser goes offline:
  - Drag-and-drop is disabled immediately
  - The board UI appears visually locked
  - A toast message is shown:  
    "Connection lost: Action disabled"

This provides a proactive user experience instead of passive error handling.

---

## Lifecycle Management
- Network listeners are added using a custom React hook
- Cleanup is handled correctly on component unmount
- Prevents memory leaks and unwanted side effects

---

## UI and UX Highlights
- Single-screen Kanban layout
- No page scrolling
- Scroll confined to individual columns
- Modern dark UI
- Clear offline state indication

---

## Getting Started

npm install
npm run dev



Open the app at:
http://localhost:5173

---

## Live Demo
(https://kanban-board-beta-olive.vercel.app/)

---

## Submission
- GitHub Repository
- Live Demo Link
- Clean commit history
- Documented architectural decisions
