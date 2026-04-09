import React, { createContext, useContext, useEffect, useState } from "react";

interface DarkModeCtx {
  dark: boolean;
  toggle: () => void;
}

const DarkModeContext = createContext<DarkModeCtx>({ dark: false, toggle: () => {} });

export const DarkModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <DarkModeContext.Provider value={{ dark, toggle: () => setDark((v) => !v) }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => useContext(DarkModeContext);
