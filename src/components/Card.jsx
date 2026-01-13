import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useBoardStore } from "../store/useBoardStore";

const Card = ({ cardId }) => {
  const card = useBoardStore((s) => s.cards[cardId]);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: cardId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="card"
    >
      {card.title}
    </div>
  );
};

export default Card;
