import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../lib/constants';

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sf-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useSavedIdeas() {
  const [savedIdeas, setSavedIdeas] = useLocalStorage(STORAGE_KEYS.SAVED_IDEAS, []);
  const [recentIdeas, setRecentIdeas] = useLocalStorage(STORAGE_KEYS.RECENT_IDEAS, []);

  const addRecentIdea = useCallback(
    (entry) => {
      const record = {
        id: entry.id || createId(),
        createdAt: entry.createdAt || new Date().toISOString(),
        meta: entry.meta,
        kit: entry.kit,
      };
      setRecentIdeas((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        const filtered = list.filter((item) => item.id !== record.id);
        return [record, ...filtered].slice(0, 6);
      });
      return record;
    },
    [setRecentIdeas]
  );

  const saveIdea = useCallback(
    (entry) => {
      const record = {
        id: entry.id || createId(),
        createdAt: entry.createdAt || new Date().toISOString(),
        savedAt: new Date().toISOString(),
        meta: entry.meta,
        kit: entry.kit,
      };
      setSavedIdeas((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        const existingIndex = list.findIndex((item) => item.id === record.id);
        if (existingIndex !== -1) {
          const next = [...list];
          next[existingIndex] = record;
          return next;
        }
        return [record, ...list];
      });
      return record;
    },
    [setSavedIdeas]
  );

  const deleteSavedIdea = useCallback(
    (id) => {
      setSavedIdeas((prev) => (Array.isArray(prev) ? prev.filter((item) => item.id !== id) : []));
    },
    [setSavedIdeas]
  );

  const isIdeaSaved = useCallback(
    (id) => {
      if (!id || !Array.isArray(savedIdeas)) return false;
      return savedIdeas.some((item) => item.id === id);
    },
    [savedIdeas]
  );

  return {
    savedIdeas: Array.isArray(savedIdeas) ? savedIdeas : [],
    recentIdeas: Array.isArray(recentIdeas) ? recentIdeas : [],
    saveIdea,
    deleteSavedIdea,
    addRecentIdea,
    isIdeaSaved,
  };
}
