"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface InterfaceContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  toggleTerminal: () => void;
  activeLabSystemId: string;
  setActiveLabSystemId: (id: string) => void;
}

const InterfaceContext = createContext<InterfaceContextValue | null>(null);

export function InterfaceProvider({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeLabSystemId, setActiveLabSystemId] = useState(
    "health-insurance-claims-system"
  );

  const toggleCommandPalette = useCallback(() => {
    setCommandOpen((prev) => {
      const next = !prev;
      if (next) setTerminalOpen(false);
      return next;
    });
  }, []);

  const toggleTerminal = useCallback(() => {
    setTerminalOpen((prev) => {
      const next = !prev;
      if (next) setCommandOpen(false);
      return next;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleCommandPalette();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleCommandPalette]);

  return (
    <InterfaceContext.Provider
      value={{
        commandOpen,
        setCommandOpen,
        toggleCommandPalette,
        terminalOpen,
        setTerminalOpen,
        toggleTerminal,
        activeLabSystemId,
        setActiveLabSystemId,
      }}
    >
      {children}
    </InterfaceContext.Provider>
  );
}

export function useInterface() {
  const ctx = useContext(InterfaceContext);
  if (!ctx) {
    throw new Error("useInterface must be used within an InterfaceProvider");
  }
  return ctx;
}
