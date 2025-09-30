import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const createNewCanvas = () => {
    console.log("This is the first step of the application !!")
    const sceneId = generateSceneId();
    navigate(`/canvas/${sceneId}`);
  };

  const generateSceneId = () => {
     console.log("This is the second step of the application !!")
    return Math.random().toString(36).substring(2, 15);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          Solar Ladder Canvas
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create and share beautiful designs with our simple canvas editor
        </p>
        <button
          onClick={createNewCanvas}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center gap-2 mx-auto transition-colors"
        >
          <Plus size={24} />
          Create New Canvas
        </button>
      </div>
    </div>
  );
}
