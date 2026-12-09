'use client';
import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) setStoredValue(JSON.parse(item));
    } catch (e) {
      console.error(e);
    } finally {
      setIsMounted(true);
    }
  }, [key]);

  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (value) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        if (isMounted) {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (e) {
        console.error(e);
      }
    },
    [key, storedValue, isMounted]
  );

  return [storedValue, setValue];
}