// import { useState, useEffect } from 'react';
// import { debounce } from '../utils/debounce';

// export const useLocalStorage = (sceneId) => {
//   const [sceneData, setSceneData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Debounced save function
//   const debouncedSave = debounce(async (data) => {
//     if (!sceneId) return;
    
//     try {
//       localStorage.setItem(`canvas-${sceneId}`, JSON.stringify({
//         ...data,
//         lastUpdated: new Date().toISOString()
//       }));
//     } catch (err) {
//       console.error('Error saving scene to localStorage:', err);
//       setError(err.message);
//     }
//   }, 1000);

//   // Load scene data
//   useEffect(() => {
//     if (!sceneId) {
//       setLoading(false);
//       return;
//     }

//     const loadScene = () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         const saved = localStorage.getItem(`canvas-${sceneId}`);
        
//         if (saved) {
//           setSceneData(JSON.parse(saved));
//         } else {
//           // Create new scene if it doesn't exist
//           const newScene = {
//             objects: [],
//             createdAt: new Date().toISOString(),
//             lastUpdated: new Date().toISOString()
//           };
//           localStorage.setItem(`canvas-${sceneId}`, JSON.stringify(newScene));
//           setSceneData(newScene);
//         }
//       } catch (err) {
//         console.error('Error loading scene from localStorage:', err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadScene();
//   }, [sceneId]);

//   const saveScene = (data) => {
//     debouncedSave(data);
//   };

//   return { 
//     sceneData, 
//     loading, 
//     error, 
//     saveScene
//   };
// };

import { useState, useEffect, useCallback } from 'react';
import { debounce } from '../utils/debounce';

export const useLocalStorage = (sceneId) => {
  const [sceneData, setSceneData] = useState({ objects: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debounced save function
  const debouncedSave = debounce((data) => {
    if (!sceneId) return;
    
    try {
      localStorage.setItem(`canvas_${sceneId}`, JSON.stringify(data));
      console.log('💾 Saved to localStorage');
    } catch (err) {
      console.error('❌ Error saving to localStorage:', err);
      setError('Failed to save locally');
    }
  }, 500);

  // Load scene data
  useEffect(() => {
    if (!sceneId) {
      setLoading(false);
      return;
    }

    const loadScene = () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('📥 Loading scene from localStorage:', sceneId);
        
        const savedData = localStorage.getItem(`canvas_${sceneId}`);
        
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          setSceneData(parsedData);
          console.log('✅ Loaded existing scene data');
        } else {
          // Create new empty scene
          const newSceneData = { objects: [] };
          setSceneData(newSceneData);
          localStorage.setItem(`canvas_${sceneId}`, JSON.stringify(newSceneData));
          console.log('🆕 Created new scene');
        }
      } catch (err) {
        console.error('❌ Error loading scene:', err);
        setError('Failed to load scene');
        // Provide fallback empty scene
        setSceneData({ objects: [] });
      } finally {
        setLoading(false);
      }
    };

    loadScene();
  }, [sceneId]);

  const saveScene = useCallback((data) => {
    console.log('💾 Saving scene data');
    setSceneData(data); // Update local state immediately
    debouncedSave(data);
  }, [sceneId, debouncedSave]);

  return { 
    sceneData, 
    loading, 
    error,
    saveScene
  };
};
