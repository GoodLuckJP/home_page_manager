"use client";

import { Business } from "@/type/business";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { GripVertical, Pencil } from "lucide-react";
import Link from "next/link";

type BusinessTableProps = {
  businesses: Business[];
  onReorder: (businesses: Business[]) => void;
};

export default function BusinessTable({
  businesses,
  onReorder,
}: BusinessTableProps) {
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(businesses);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update sequence numbers
    const updatedItems = items.map((item, index) => ({
      ...item,
      sequence: index + 1,
    }));

    onReorder(updatedItems);
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="businesses">
          {(provided) => (
            <table
              className="min-w-full divide-y divide-gray-200"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="w-16 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    順番
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    タイトル
                  </th>
                  <th
                    scope="col"
                    className="w-20 px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {businesses.map((business, index) => (
                  <Draggable
                    key={business.id}
                    draggableId={String(business.id)}
                    index={index}
                  >
                    {(provided) => (
                      <tr
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                          <span
                            {...provided.dragHandleProps}
                            className="mr-2 cursor-grab"
                          >
                            <GripVertical className="w-4 h-4" />
                          </span>
                          {business.sequence}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {business.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <Link
                            href={`/dashboard/business/${business.id}/edit`}
                            className="text-indigo-600 hover:text-indigo-900"
                          >
                            <Pencil className="w-4 h-4 inline-block" />
                          </Link>
                        </td>
                      </tr>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </tbody>
            </table>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
