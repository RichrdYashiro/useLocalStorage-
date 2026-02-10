import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Не удалось сохранить в localStorage", error);
    }
  }, [key, storedValue]);

  const setItem = (value) => {
    setStoredValue(value);
  };

  const removeItem = () => {
    try {
      localStorage.removeItem(key);
      setStoredValue(null);
    } catch (error) {
      console.error("Не удалось удалить из localStorage", error);
    }
  };

  return [storedValue, { setItem, removeItem }];
}
