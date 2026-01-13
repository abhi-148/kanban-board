import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Card from "./Card";

const Column = ({ column }) => {
  return (
    <div className="column">
      <h2 className="column-title">
        {column.title}
        <span className="count">{column.cardIds.length}</span>
      </h2>

      <SortableContext
        items={column.cardIds}
        strategy={verticalListSortingStrategy}
      >
        {column.cardIds.map((cardId) => (
          <Card key={cardId} cardId={cardId} />
        ))}
      </SortableContext>
    </div>
  );
};

export default Column;
