import { create } from "zustand";
import { initialData } from "../data/initialData";

/**
 * WHY Zustand?
 * - Lightweight
 * - No boilerplate
 * - Perfect for UI-heavy apps
 */

export const useBoardStore = create((set) => ({
  ...initialData,

  isOnline: navigator.onLine,

  setOnlineStatus: (status) => set({ isOnline: status }),

  /**
   * WHY immutable updates?
   * - Prevents state corruption
   * - Ensures React re-renders correctly
   */
  moveCard: (source, destination) =>
    set((state) => {
      if (!destination) return state;

      const sourceColumn = state.columns[source.droppableId];
      const destColumn = state.columns[destination.droppableId];

      const sourceCards = [...sourceColumn.cardIds];
      const [movedCard] = sourceCards.splice(source.index, 1);

      if (source.droppableId === destination.droppableId) {
        sourceCards.splice(destination.index, 0, movedCard);

        return {
          columns: {
            ...state.columns,
            [sourceColumn.id]: {
              ...sourceColumn,
              cardIds: sourceCards
            }
          }
        };
      }

      const destCards = [...destColumn.cardIds];
      destCards.splice(destination.index, 0, movedCard);

      return {
        columns: {
          ...state.columns,
          [sourceColumn.id]: {
            ...sourceColumn,
            cardIds: sourceCards
          },
          [destColumn.id]: {
            ...destColumn,
            cardIds: destCards
          }
        }
      };
    })
}));
