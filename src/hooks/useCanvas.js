import { useState, useRef, useCallback, useEffect } from 'react';
import { fabric } from 'fabric';

export const useCanvas = (sceneId, sceneData, saveScene) => {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const [activeTool, setActiveTool] = useState('select');
  const [selectedObject, setSelectedObject] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Save to history
  const saveToHistory = useCallback(() => {
    if (!canvas) {
      console.error('Cannot save to history: canvas is null');
      return;
    }
    try {
      const canvasState = canvas.toJSON();
      const newHistory = history.slice(0, historyIndex + 1);
      const updatedHistory = [...newHistory, canvasState];

      setHistory(updatedHistory);
      setHistoryIndex(updatedHistory.length - 1);

      if (saveScene) {
        saveScene(canvasState);
      }
      console.log('📝 History saved, index:', updatedHistory.length - 1);
    } catch (error) {
      console.error('Error saving history:', error);
    }
  }, [canvas, history, historyIndex, saveScene]);

  // Initialize canvas
  useEffect(() => {
    if (!fabric) {
      console.error('Fabric.js not loaded');
      return;
    }
    if (!canvasRef.current) {
      // Don’t spam console — just skip until <canvas> mounts
      return;
    }

    console.log('🔄 Initializing canvas with full features...');

    const canvasInstance = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
      selection: true,
      preserveObjectStacking: true,
    });

    // Drawing setup
    canvasInstance.isDrawingMode = false;
    canvasInstance.freeDrawingBrush = new fabric.PencilBrush(canvasInstance);
    canvasInstance.freeDrawingBrush.width = 5;
    canvasInstance.freeDrawingBrush.color = '#000000';
    canvasInstance.freeDrawingBrush.shadowBlur = 0;

    // Event listeners
    canvasInstance.on('selection:created', (e) => {
      console.log('Selection created:', e.selected[0]);
      setSelectedObject(e.selected[0]);
    });

    canvasInstance.on('selection:updated', (e) => {
      console.log('Selection updated:', e.selected[0]);
      setSelectedObject(e.selected[0]);
    });

    canvasInstance.on('selection:cleared', () => {
      console.log('Selection cleared');
      setSelectedObject(null);
    });

    canvasInstance.on('object:modified', () => {
      console.log('Object modified');
      saveToHistory();
    });

    canvasInstance.on('object:added', (e) => {
      console.log('Object added:', e.target);
      if (e.target.type !== 'path') {
        saveToHistory();
      }
    });

    canvasInstance.on('object:removed', () => {
      console.log('Object removed');
      saveToHistory();
    });

    canvasInstance.on('path:created', (e) => {
      console.log('🎨 Path created:', e.path);
      if (e.path) {
        e.path.set({
          stroke: canvasInstance.freeDrawingBrush.color,
          strokeWidth: canvasInstance.freeDrawingBrush.width,
          fill: '',
          strokeLineCap: 'round',
          strokeLineJoin: 'round',
          selectable: true,
          objectCaching: false,
        });

        canvasInstance.renderAll();
        setTimeout(() => {
          saveToHistory();
        }, 100);
      }
    });

    // Initialize with empty state for history
    const initialState = canvasInstance.toJSON();
    setHistory([initialState]);
    setHistoryIndex(0);

    setCanvas(canvasInstance);
    console.log('✅ Full-featured canvas ready!');

    return () => {
      console.log('🧹 Cleaning up canvas');
      if (canvasInstance) {
        canvasInstance.dispose();
      }
    };
  }, [canvasRef.current]); // <-- depend on ref

  // Update drawing mode when tool changes
  useEffect(() => {
    if (!canvas) return;

    console.log('🔧 Updating drawing mode, activeTool:', activeTool);

    if (activeTool === 'pen') {
      canvas.isDrawingMode = true;
      canvas.defaultCursor = 'crosshair';
      canvas.selection = false;
    } else {
      canvas.isDrawingMode = false;
      canvas.defaultCursor = 'default';
      canvas.selection = true;
    }

    canvas.renderAll();
  }, [activeTool, canvas]);

  // Load scene data
  useEffect(() => {
    if (canvas && sceneData) {
      console.log('📥 Loading scene data:', sceneData);
      const wasDrawing = canvas.isDrawingMode;

      canvas.loadFromJSON(sceneData, () => {
        canvas.renderAll();
        if (wasDrawing) {
          canvas.isDrawingMode = true;
        }
        console.log('✅ Scene data loaded successfully');
      });
    }
  }, [canvas, sceneData]);

  // Tool functions
  const addRectangle = useCallback(() => {
    if (!canvas) return;
    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      width: 100,
      height: 100,
      fill: '#3b82f6',
      stroke: '#1d4ed8',
      strokeWidth: 2,
      selectable: true,
    });
    canvas.add(rect);
    canvas.setActiveObject(rect);
    canvas.renderAll();
  }, [canvas]);

  const addCircle = useCallback(() => {
    if (!canvas) return;
    const circle = new fabric.Circle({
      left: 100,
      top: 100,
      radius: 50,
      fill: '#ef4444',
      stroke: '#dc2626',
      strokeWidth: 2,
      selectable: true,
    });
    canvas.add(circle);
    canvas.setActiveObject(circle);
    canvas.renderAll();
  }, [canvas]);

  const addText = useCallback(() => {
    if (!canvas) return;
    const text = new fabric.Text('Double click to edit', {
      left: 100,
      top: 100,
      fontSize: 20,
      fill: '#000000',
      fontFamily: 'Arial',
      selectable: true,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  }, [canvas]);

  const enableDrawing = useCallback(() => {
    console.log('✏️ Enabling drawing mode');
    setActiveTool('pen');
  }, []);

  const disableDrawing = useCallback(() => {
    console.log('🖱️ Disabling drawing mode');
    setActiveTool('select');
  }, []);

  const deleteSelected = useCallback(() => {
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length > 0) {
      canvas.discardActiveObject();
      canvas.remove(...activeObjects);
      canvas.renderAll();
    }
  }, [canvas]);

  const changeDrawingColor = useCallback(
    (color) => {
      if (!canvas) return;
      console.log('🎨 Changing drawing color to:', color);
      canvas.freeDrawingBrush.color = color;
      const activeObject = canvas.getActiveObject();
      if (activeObject) {
        activeObject.set('fill', color);
        canvas.renderAll();
      }
    },
    [canvas]
  );

  const changeDrawingWidth = useCallback(
    (width) => {
      if (!canvas) return;
      console.log('🖌️ Changing drawing width to:', width);
      canvas.freeDrawingBrush.width = width;
    },
    [canvas]
  );

  // Undo/Redo
  const undo = useCallback(() => {
    if (historyIndex > 0 && canvas) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      const wasDrawing = canvas.isDrawingMode;
      canvas.loadFromJSON(history[newIndex], () => {
        if (wasDrawing) {
          canvas.isDrawingMode = true;
        }
        canvas.renderAll();
      });
      console.log('↩️ Undo to index:', newIndex);
    }
  }, [canvas, history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1 && canvas) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      const wasDrawing = canvas.isDrawingMode;
      canvas.loadFromJSON(history[newIndex], () => {
        if (wasDrawing) {
          canvas.isDrawingMode = true;
        }
        canvas.renderAll();
      });
      console.log('↪️ Redo to index:', newIndex);
    }
  }, [canvas, history, historyIndex]);

  return {
    canvasRef,
    canvas,
    activeTool,
    setActiveTool,
    selectedObject,
    addRectangle,
    addCircle,
    addText,
    enableDrawing,
    disableDrawing,
    deleteSelected,
    changeDrawingColor,
    changeDrawingWidth,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    saveToHistory,
  };
};

