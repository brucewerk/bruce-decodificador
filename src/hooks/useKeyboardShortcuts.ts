import { useEffect } from "react";

interface Shortcuts {
  onSave?: () => void;
  onClear?: () => void;
  onSwap?: () => void;
  onSearch?: () => void;
}

export function useKeyboardShortcuts(shortcuts: Shortcuts) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Ctrl+Enter - Salvar
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        shortcuts.onSave?.();
      }

      // Ctrl+K - Limpar input
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        shortcuts.onClear?.();
      }

      // Ctrl+I - Inverter
      if (e.ctrlKey && e.key === "i") {
        e.preventDefault();
        shortcuts.onSwap?.();
      }

      // Ctrl+F - Focar busca
      if (e.ctrlKey && e.key === "f") {
        // Não prevenir se estiver em um input para não quebrar a busca nativa
        if (e.target instanceof HTMLInputElement) {
          return;
        }
        e.preventDefault();
        shortcuts.onSearch?.();
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [shortcuts]);
}
