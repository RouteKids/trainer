"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Os = "mac" | "win";

const STORAGE_KEY = "route-kids-trainer:os";

type OsApi = {
  os: Os;
  setOs: (value: Os) => void;
};

const OsContext = createContext<OsApi | null>(null);

export function OsProvider({ children }: { children: ReactNode }) {
  const [os, setOsState] = useState<Os>("mac");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "mac" || saved === "win") {
        setOsState(saved);
        return;
      }
      const platform = `${navigator.platform} ${navigator.userAgent}`.toLowerCase();
      if (platform.includes("win")) setOsState("win");
    } catch {
      // Нет доступа к localStorage — остаёмся на значении по умолчанию.
    }
  }, []);

  const setOs = useCallback((value: Os) => {
    setOsState(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Настройка не сохранится, но переключение сработает до перезагрузки.
    }
  }, []);

  const api = useMemo<OsApi>(() => ({ os, setOs }), [os, setOs]);

  return <OsContext.Provider value={api}>{children}</OsContext.Provider>;
}

export function useOs(): OsApi {
  const context = useContext(OsContext);
  if (!context) {
    throw new Error("useOs должен вызываться внутри OsProvider");
  }
  return context;
}
