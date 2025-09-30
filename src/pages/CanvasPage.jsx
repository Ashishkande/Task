import  React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useCanvas } from '../hooks/useCanvas';
import Toolbar from '../components/Toolbar';
import ShapeMenu from '../components/ShapeMenu';
import ColorPicker from '../components/ColorPicker';
import ShareButton from '../components/ShareButton';
import ExportButton from '../components/ExportButton';
import CanvasEditor from '../components/CanvasEditor';

export default function CanvasPage() {
  const { sceneId } = useParams();  
  const navigate = useNavigate();

  useEffect(() => {
    if (!sceneId) {
      navigate('/');
    }
  }, [sceneId, navigate]);

  if (!sceneId) {
    return null;
  }

  const { sceneData, loading, error, saveScene } = useLocalStorage(sceneId);
  const canvas = useCanvas(sceneId, sceneData, saveScene);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-600">Loading canvas...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with status */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Canvas</h1>
              {error && (
                <span className="px-2 py-1 bg-red-100 text-red-800 text-sm rounded-md">
                  ⚠️ {error}
                </span>
              )}
            </div>
            <div className="flex items-center gap-4">
              <ExportButton canvas={canvas.canvas} />
              <ShareButton sceneId={sceneId} />
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <Toolbar canvas={canvas} />
            <ShapeMenu canvas={canvas} />
            <ColorPicker canvas={canvas} />
          </div>

          {/* Canvas Area */}
          <div className="lg:col-span-3">
            <CanvasEditor canvas={canvas} />
          </div>
        </div>

        {/* Info message */}
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800 text-sm">
            <strong>Local Storage:</strong> Your work is automatically saved to your browser's local storage.
            Share the URL with others to collaborate!
          </p>
        </div>
      </div>
    </div>
  );
}
