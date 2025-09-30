import React, { useEffect, useState } from 'react';
import { Maximize, Minus, Plus } from 'lucide-react';

export default function CanvasEditor({ canvas }) {
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'z':
            e.preventDefault();
            if (e.shiftKey) {
              canvas.redo();
            } else {
              canvas.undo();
            }
            break;
          case 'y':
            e.preventDefault();
            canvas.redo();
            break;
          case 'd':
            e.preventDefault();
            if (canvas.selectedObject) {
              canvas.canvas.getActiveObject().clone((cloned) => {
                canvas.canvas.discardActiveObject();
                cloned.set({
                  left: cloned.left + 10,
                  top: cloned.top + 10
                });
                canvas.canvas.add(cloned);
                canvas.canvas.setActiveObject(cloned);
                canvas.saveToHistory();
              });
            }
            break;
          case 'Delete':
          case 'Backspace':
            e.preventDefault();
            canvas.deleteSelected();
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [canvas]);

  const handleZoomIn = () => {
    const newZoom = Math.min(zoom + 0.1, 3);
    setZoom(newZoom);
    if (canvas.canvas) {
      canvas.canvas.setZoom(newZoom);
    }
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoom - 0.1, 0.3);
    setZoom(newZoom);
    if (canvas.canvas) {
      canvas.canvas.setZoom(newZoom);
    }
  };

  const handleZoomReset = () => {
    setZoom(1);
    if (canvas.canvas) {
      canvas.canvas.setZoom(1);
      canvas.canvas.viewportTransform = [1, 0, 0, 1, 0, 0];
    }
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      {/* Canvas Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Zoom: {Math.round(zoom * 100)}%</span>
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 0.3}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
          >
            <Minus size={16} />
          </button>
          <button
            onClick={handleZoomReset}
            className="px-2 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100"
          >
            Reset
          </button>
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          onClick={toggleFullscreen}
          className="p-2 rounded hover:bg-gray-100"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        >
          <Maximize size={16} />
        </button>
      </div>

      {/* Canvas Area */}
      <div className="flex justify-center overflow-auto bg-gray-100 rounded border-2 border-dashed border-gray-300 p-4">
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}>
          <canvas
            ref={canvas.canvasRef}
            className="bg-white shadow-sm"
            style={{ 
              width: '800px', 
              height: '600px',
              cursor: canvas.activeTool === 'select' ? 'default' : 'crosshair'
            }}
          />
        </div>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-600">
        <strong>Keyboard Shortcuts:</strong> 
        <span className="ml-2">
          Ctrl+Z (Undo) • Ctrl+Y (Redo) • Ctrl+D (Duplicate) • Delete (Remove)
        </span>
      </div>
    </div>
  );
}
