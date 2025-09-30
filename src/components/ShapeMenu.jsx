import React from 'react';
import { Square, Circle, Type, Pen } from 'lucide-react';

export default function ShapeMenu({ canvas }) {
  const shapes = [
    {
      id: 'rectangle',
      icon: Square,
      label: 'Rectangle',
      action: canvas.addRectangle,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      id: 'circle',
      icon: Circle,
      label: 'Circle',
      action: canvas.addCircle,
      color: 'bg-red-500 hover:bg-red-600'
    },
    {
      id: 'text',
      icon: Type,
      label: 'Add Text',
      action: canvas.addText,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'pen',
      icon: Pen,
      label: 'Free Draw',
      action: canvas.enableDrawing,
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Add Shapes</h3>
      <div className="grid grid-cols-2 gap-3">
        {shapes.map((shape) => (
          <button
            key={shape.id}
            onClick={shape.action}
            className={`${shape.color} text-white p-3 rounded-lg flex flex-col items-center justify-center transition-colors`}
          >
            <shape.icon size={20} />
            <span className="text-xs mt-1 font-medium">{shape.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
