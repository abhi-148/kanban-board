/**
 * WHY this structure?
 * - Cards are stored separately to avoid duplication
 * - Columns only store card IDs → easy reorder & move
 * - This mirrors how real tools like Jira/Trello work
 */

export const initialData = {
  cards: {
    "card-1": { id: "card-1", title: "Design UI" },
    "card-2": { id: "card-2", title: "Setup Store" },
    "card-3": { id: "card-3", title: "Implement Drag & Drop" },
    "card-4": { id: "card-4", title: "Offline Guard" }
  },

  columns: {
    "todo": {
      id: "todo",
      title: "Todo",
      cardIds: ["card-1", "card-2"]
    },
    "inprogress": {
      id: "inprogress",
      title: "In Progress",
      cardIds: ["card-3"]
    },
    "review": {
      id: "review",
      title: "Review",
      cardIds: []
    },
    "done": {
      id: "done",
      title: "Done",
      cardIds: ["card-4"]
    }
  },

  columnOrder: ["todo", "inprogress", "review", "done"]
};
