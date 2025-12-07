import { useState, useEffect, useCallback } from 'react';

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (
  key: string
) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  }
];

export const useLocalStorage: UseLocalStorage = (key) => {
  const [value, setValue] = useState<LocalStorageReturnValue>(null);

  const getStoredValue = useCallback(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }, [key]);

  const setItem = useCallback((newValue: LocalStorageSetValue) => {
    try {
      window.localStorage.setItem(key, newValue);
      setValue(newValue);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key]);

  const removeItem = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setValue(null);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  }, [key]);

  useEffect(() => {
    const storedValue = getStoredValue();
    setValue(storedValue);
  }, [getStoredValue]);

  return [value, { setItem, removeItem }];
};
