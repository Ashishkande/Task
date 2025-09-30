import React from 'react';
import { MousePointer, Square, Circle, Type, Pen, Undo, Redo, Trash2 } from 'lucide-react';

export default function Toolbar({ canvas }) {
  const tools = [
    { id: 'select', icon: MousePointer, label: 'Select' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'pen', icon: Pen, label: 'Draw' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => {
              if (tool.id === 'pen') {
                canvas.enableDrawing();
              } else {
                canvas.disableDrawing();
                canvas.setActiveTool(tool.id);
              }
            }}
            className={`p-3 rounded-lg border-2 transition-colors ${
              canvas.activeTool === tool.id
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <tool.icon size={20} className="mx-auto" />
            <span className="text-xs mt-1 block">{tool.label}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={canvas.undo}
          disabled={!canvas.canUndo}
          className="flex-1 p-2 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50"
        >
          <Undo size={16} className="mx-auto" />
        </button>
        <button
          onClick={canvas.redo}
          disabled={!canvas.canRedo}
          className="flex-1 p-2 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50"
        >
          <Redo size={16} className="mx-auto" />
        </button>
        <button
          onClick={canvas.deleteSelected}
          className="flex-1 p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded"
        >
          <Trash2 size={16} className="mx-auto" />
        </button>
      </div>
    </div>
  );
}
