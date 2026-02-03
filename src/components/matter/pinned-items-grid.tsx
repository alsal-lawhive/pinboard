"use client";

import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PinnedItemCard } from "./pinned-item-card";
import { PinnedItem } from "@/types/matter";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

interface PinnedItemsGridProps {
  items: PinnedItem[];
}

export function PinnedItemsGrid({ items: initialItems }: PinnedItemsGridProps) {
  const [items, setItems] = useState(initialItems);
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());

  const toggleStarred = (id: string) => {
    setStarredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <main className="flex-1 flex flex-col h-full bg-[#f5f5f5]">
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <h1 className="text-xl font-medium text-[#0a0a0a] tracking-tight font-pressura">
            Matter pinboard
          </h1>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={items.map((item) => item.id)}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {items.map((item) => (
                  <PinnedItemCard
                    key={item.id}
                    item={item}
                    isStarred={starredIds.has(item.id)}
                    onToggleStar={() => toggleStarred(item.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      </ScrollArea>
    </main>
  );
}
