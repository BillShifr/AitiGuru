import { KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { arrayMove } from '@dnd-kit/sortable';
import type { DragEndEvent } from '@dnd-kit/core';

interface UseDragAndDropProps<T> {
  items: T[];
  customOrder: number[] | null;
  getId: (item: T) => number;
  onReorder: (newOrder: number[]) => void;
  onClearSort?: () => void;
}

export const useDragAndDrop = <T>({
  items,
  customOrder,
  getId,
  onReorder,
  onClearSort,
}: UseDragAndDropProps<T>) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const currentOrder =
      customOrder && customOrder.length === items.length ? customOrder : items.map(getId);

    const oldIndex = currentOrder.indexOf(Number(active.id));
    const newIndex = currentOrder.indexOf(Number(over.id));

    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(currentOrder, oldIndex, newIndex);
    onReorder(reordered);
    onClearSort?.();
  };

  return {
    sensors,
    handleDragEnd,
  };
};
