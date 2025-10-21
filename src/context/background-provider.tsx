"use client";

import { createContext, useContext, useState, useEffect } from "react";

export const backgrounds = [
  "bg-gradient-to-br from-background to-muted/50",
  "bg-gradient-to-r from-rose-100 to-teal-100 dark:from-rose-950 dark:to-teal-950",
  "bg-gradient-to-r from-amber-200 to-yellow-400 dark:from-amber-900 dark:to-yellow-800",
  "bg-gradient-to-r from-blue-200 to-cyan-200 dark:from-blue-900 dark:to-cyan-800",
  "bg-gradient-to-r from-purple-200 to-purple-400 dark:from-purple-900 dark:to-purple-800",
  "bg-gradient-to-r from-green-200 to-green-400 dark:from-green-900 dark:to-green-800",
];

type BackgroundProviderProps = {
  children: React.ReactNode;
};

type BackgroundContextType = {
  background: string;
  setBackground: (background: string) => void;
};

const BackgroundContext = createContext<BackgroundContextType | undefined>(
  undefined
);

export function BackgroundProvider({ children }: BackgroundProviderProps) {
  const [background, setBackgroundState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem("app-background") || backgrounds[0];
    }
    return backgrounds[0];
  });

  useEffect(() => {
    const storedBackground = localStorage.getItem("app-background");
    if (storedBackground && backgrounds.includes(storedBackground)) {
      setBackgroundState(storedBackground);
    }
  }, []);

  const setBackground = (newBackground: string) => {
    if (backgrounds.includes(newBackground)) {
      localStorage.setItem("app-background", newBackground);
      setBackgroundState(newBackground);
    }
  };

  return (
    <BackgroundContext.Provider value={{ background, setBackground }}>
      {children}
    </BackgroundContext.Provider>
  );
}

export const useBackground = (): BackgroundContextType => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error("useBackground must be used within a BackgroundProvider");
  }
  return context;
};
