import React from 'react';
import { Palette, Pen } from 'lucide-react';

export default function ColorPicker({ canvas }) {
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Yellow', value: '#f59e0b' },
    { name: 'Purple', value: '#8b5cf6' },
  ];

  const brushSizes = [1, 3, 5, 8, 12];

  const handleColorChange = (color) => {
    if (!canvas.canvas) return;

    const activeObject = canvas.canvas.getActiveObject();
    if (activeObject) {
      if (activeObject.type === 'text' || activeObject.type === 'i-text') {
        activeObject.set('fill', color);
      } else {
        activeObject.set('fill', color);
      }
      canvas.canvas.renderAll();
      canvas.saveToHistory();
    }
    
    // Also change drawing color if in drawing mode
    if (canvas.activeTool === 'pen') {
      canvas.changeDrawingColor(color);
    }
  };

  const handleBrushSizeChange = (size) => {
    if (canvas.activeTool === 'pen') {
      canvas.changeDrawingWidth(size);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex items-center gap-2 mb-3">
        <Palette size={18} className="text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">Colors & Drawing</h3>
      </div>

      {/* Drawing Controls */}
      {canvas.activeTool === 'pen' && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Pen size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Drawing Mode Active</span>
          </div>
          
<div className="mb-2">
  <label
    htmlFor="brush-size-group"
    className="text-xs font-medium text-gray-700 mb-1 block"
  >
    Brush Size
  </label>
  <div id="brush-size-group" className="flex gap-1">
    {brushSizes.map((size) => (
      <label key={size} className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 text-xs flex items-center justify-center transition-colors cursor-pointer">
        <input
          type="radio"
          name="brushSize"
          id={`brush-size-${size}`}
          value={size}
          style={{ display: 'none' }}
          onChange={() => handleBrushSizeChange(size)}
        />
        {size}
      </label>
    ))}
  </div>
</div>
        </div>
      )}

      {/* Color Picker */}
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            {canvas.activeTool === 'pen' ? 'Drawing Color' : 'Fill Color'}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() => handleColorChange(color.value)}
                className="w-8 h-8 rounded border-2 border-gray-200 hover:border-gray-300 transition-colors"
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {canvas.selectedObject && (
          <div className="pt-2 border-t">
            <p className="text-sm text-gray-600">
              Selected: <strong>{canvas.selectedObject.type}</strong>
            </p>
          </div>
        )}

        {!canvas.selectedObject && canvas.activeTool !== 'pen' && (
          <p className="text-sm text-gray-500 text-center py-2">
            Select an object or enable drawing to edit colors
          </p>
        )}
      </div>
    </div>
  );
}
