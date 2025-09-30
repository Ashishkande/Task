// import { useState, useEffect } from 'react';
// import { 
//   doc, 
//   getDoc, 
//   setDoc, 
//   onSnapshot,
//   serverTimestamp 
// } from 'firebase/firestore';
// import { db } from '../services/firebase';
// import { debounce } from '../utils/debounce';

// export const useFirestore = (sceneId) => {
//   const [sceneData, setSceneData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Debounced save function
//   const debouncedSave = debounce(async (data) => {
//     if (!sceneId) return;
    
//     try {
//       const sceneRef = doc(db, 'canvases', sceneId);
//       await setDoc(sceneRef, {
//         ...data,
//         lastUpdated: serverTimestamp()
//       }, { merge: true });
//     } catch (err) {
//       console.error('Error saving scene:', err);
//       setError(err.message);
//     }
//   }, 1500);

//   // Load scene data
//   useEffect(() => {
//     if (!sceneId) {
//       setLoading(false);
//       return;
//     }

//     let unsubscribe;

//     const loadScene = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         const sceneRef = doc(db, 'canvases', sceneId);
//         const sceneSnap = await getDoc(sceneRef);
        
//         if (sceneSnap.exists()) {
//           setSceneData(sceneSnap.data());
//         } else {
//           // Create new scene if it doesn't exist
//           await setDoc(sceneRef, {
//             objects: [],
//             createdAt: serverTimestamp(),
//             lastUpdated: serverTimestamp()
//           });
//           setSceneData({ objects: [] });
//         }

//         // Set up real-time listener
//         unsubscribe = onSnapshot(
//           sceneRef, 
//           (doc) => {
//             if (doc.exists()) {
//               setSceneData(doc.data());
//             }
//           },
//           (err) => {
//             console.error('Firestore listener error:', err);
//             setError(err.message);
//           }
//         );

//       } catch (err) {
//         console.error('Error loading scene:', err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadScene();

//     return () => {
//       if (unsubscribe) {
//         unsubscribe();
//       }
//     };
//   }, [sceneId]);

//   const saveScene = (data) => {
//     debouncedSave(data);
//   };

//   // Make sure to return saveScene
//   return { 
//     sceneData, 
//     loading, 
//     error, 
//     saveScene  // This was missing!
//   };
// };

import { useState, useEffect } from 'react';
import { 
  doc, 
  getDoc, 
  setDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { debounce } from '../utils/debounce';

export const useFirestore = (sceneId) => {
  const [sceneData, setSceneData] = useState({ objects: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Simple debounced save function
  const debouncedSave = debounce(async (data) => {
    if (!sceneId) {
      console.log('💾 Save skipped - no sceneId');
      return;
    }
    
    if (!isOnline) {
      console.log('💾 Save skipped - offline');
      // Store locally for when we come back online
      localStorage.setItem(`canvas_${sceneId}`, JSON.stringify(data));
      return;
    }
    
    try {
      const sceneRef = doc(db, 'canvases', sceneId);
      await setDoc(sceneRef, {
        ...data,
        lastUpdated: serverTimestamp()
      }, { merge: true });
      console.log('✅ Scene saved to Firestore');
      
      // Clear local storage after successful save
      localStorage.removeItem(`canvas_${sceneId}`);
    } catch (err) {
      console.error('❌ Error saving scene:', err);
      
      // Fallback to local storage
      localStorage.setItem(`canvas_${sceneId}`, JSON.stringify(data));
      
      if (err.code === 'unavailable') {
        setError('Offline - changes saved locally');
        setIsOnline(false);
      } else {
        setError(`Save failed: ${err.message}`);
      }
    }
  }, 1000);

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => {
      console.log('🌐 App is online');
      setIsOnline(true);
      setError(null);
      
      // Try to sync local data when coming online
      if (sceneId) {
        const localData = localStorage.getItem(`canvas_${sceneId}`);
        if (localData) {
          console.log('🔄 Syncing local data...');
          debouncedSave(JSON.parse(localData));
        }
      }
    };
    
    const handleOffline = () => {
      console.warn('🔴 App is offline');
      setIsOnline(false);
      setError('Offline - working locally');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [sceneId]);

  // Load scene data
  useEffect(() => {
    if (!sceneId) {
      setLoading(false);
      return;
    }

    const loadScene = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('📥 Loading scene:', sceneId);
        
        // First check local storage for offline data
        const localData = localStorage.getItem(`canvas_${sceneId}`);
        if (localData) {
          console.log('📂 Loading from local storage');
          setSceneData(JSON.parse(localData));
          setLoading(false);
          return;
        }

        // Try to load from Firestore
        if (isOnline) {
          const sceneRef = doc(db, 'canvases', sceneId);
          const sceneSnap = await getDoc(sceneRef);
          
          if (sceneSnap.exists()) {
            const data = sceneSnap.data();
            setSceneData(data);
            console.log('✅ Loaded from Firestore');
          } else {
            // Create new scene
            console.log('🆕 Creating new scene');
            const newSceneData = {
              objects: [],
              createdAt: serverTimestamp(),
              lastUpdated: serverTimestamp()
            };
            await setDoc(sceneRef, newSceneData);
            setSceneData(newSceneData);
          }
        } else {
          // Offline and no local data - create empty scene
          console.log('📝 Creating empty scene for offline use');
          setSceneData({ objects: [] });
        }

      } catch (err) {
        console.error('❌ Error loading scene:', err);
        
        if (err.code === 'unavailable' || !isOnline) {
          setError('Offline mode - using local storage');
          // Try to load from local storage as fallback
          const localData = localStorage.getItem(`canvas_${sceneId}`);
          if (localData) {
            setSceneData(JSON.parse(localData));
          }
        } else {
          setError(`Failed to load: ${err.message}`);
        }
      } finally {
        setLoading(false);
      }
    };

    loadScene();
  }, [sceneId, isOnline]);

  const saveScene = (data) => {
    console.log('💾 Saving scene data');
    debouncedSave(data);
  };

  return { 
    sceneData, 
    loading, 
    error,
    isOnline,
    saveScene
  };
};
