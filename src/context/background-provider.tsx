"use client";

import { createContext, useContext, useState, useEffect } from "react";

export const backgrounds = [
  "bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]",
  "bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)] bg-[size:70px_70px]",
  "bg-[linear-gradient(90deg,rgba(200,200,200,0.5)_1px,transparent_1px),linear-gradient(180deg,rgba(200,200,200,0.5)_1px,transparent_1px)] bg-[size:40px_40px]",
  "bg-[radial-gradient(circle_at_center,rgba(150,150,150,0.3)_1px,transparent_1px)] bg-[size:30px_30px]",
  "bg-[linear-gradient(45deg,#f3f4f6_25%,transparent_25%),linear-gradient(-45deg,#f3f4f6_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f3f4f6_75%),linear_gradient(-45deg,transparent_75%,#f3f4f6_75%)] bg-[size:40px_40px]",
  "dark:bg-black bg-white dark:bg-grid-white/[0.2] bg-grid-black/[0.2] relative"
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
    } else {
      // If the stored background is no longer valid, default to the first new one.
      setBackgroundState(backgrounds[0]);
      localStorage.setItem("app-background", backgrounds[0]);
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
