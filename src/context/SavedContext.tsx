import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

const KEY = "saved-listings";

type SavedValue = {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggle: (id: string) => void;
};

const SavedContext = createContext<SavedValue | null>(null);

export function SavedProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load once when the app starts
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) setSavedIds(JSON.parse(raw));
      setLoaded(true);
    });
  }, []);

  // Save whenever the list changes, but only after loading,
  // so we don't overwrite storage with the empty starting list
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(savedIds));
  }, [savedIds, loaded]);

  const toggle = (id: string) =>
    setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const isSaved = (id: string) => savedIds.includes(id);

  return (
    <SavedContext.Provider value={{ savedIds, isSaved, toggle }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const value = useContext(SavedContext);
  if (!value) throw new Error("useSaved must be used inside SavedProvider");
  return value;
}