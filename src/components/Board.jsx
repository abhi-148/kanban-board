import { DndContext, closestCorners } from "@dnd-kit/core";
import { useBoardStore } from "../store/useBoardStore";
import Column from "./Column";
import toast from "react-hot-toast";

const Board = () => {
  const { columns, columnOrder, moveCard, isOnline } = useBoardStore();

  const handleDragEnd = (event) => {
    if (!isOnline) {
      toast.error("Connection lost: Action disabled");
      return;
    }

    const { active, over } = event;
    if (!over) return;

    const activeCardId = active.id;
    const overCardId = over.id;

    let sourceColumnId;
    let destColumnId;

    // Find source & destination columns
    for (const colId of columnOrder) {
      if (columns[colId].cardIds.includes(activeCardId)) {
        sourceColumnId = colId;
      }
      if (columns[colId].cardIds.includes(overCardId)) {
        destColumnId = colId;
      }
    }

    if (!sourceColumnId || !destColumnId) return;

    const sourceIndex = columns[sourceColumnId].cardIds.indexOf(activeCardId);
    const destIndex = columns[destColumnId].cardIds.indexOf(overCardId);

    moveCard(
      { droppableId: sourceColumnId, index: sourceIndex },
      { droppableId: destColumnId, index: destIndex }
    );
  };

  return (
    <div className={`board ${!isOnline ? "offline" : ""}`}>
      <h1 className="title">Kanban Board</h1>

      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="columns">
          {columnOrder.map((colId) => (
            <Column key={colId} column={columns[colId]} />
          ))}
        </div>
      </DndContext>

      {!isOnline && (
        <div className="offline-overlay">
          <span>🔒 Offline – Board Locked</span>
        </div>
      )}
    </div>
  );
};

export default Board;
