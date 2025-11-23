import { SavedScreenshot } from '../types';

const STORAGE_KEY = 'stl_viewer_history';

export const saveScreenshot = (imageData: string, label: string): SavedScreenshot => {
  const newShot: SavedScreenshot = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    imageData,
    label,
  };

  const existing = getHistory();
  // Keep only last 10 to avoid localStorage quota limits
  const updated = [newShot, ...existing].slice(0, 10);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newShot;
};

export const getHistory = (): SavedScreenshot[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to parse history", e);
    return [];
  }
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};
