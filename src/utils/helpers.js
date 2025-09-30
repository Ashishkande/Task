// Helper functions for canvas operations
export const generateSceneId = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export const isViewOnlyMode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('viewOnly') === 'true';
};

export const validateSceneId = (sceneId) => {
  return /^[a-zA-Z0-9_-]{20,}$/.test(sceneId);
};