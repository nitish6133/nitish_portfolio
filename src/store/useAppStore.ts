import { create } from "zustand";

interface AppState {
  activeSection: string;
  isMenuOpen: boolean;
  isContactModalOpen: boolean;
  cursorPosition: { x: number; y: number };
  setActiveSection: (section: string) => void;
  setMenuOpen: (open: boolean) => void;
  setContactModalOpen: (open: boolean) => void;
  setCursorPosition: (pos: { x: number; y: number }) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeSection: "hero",
  isMenuOpen: false,
  isContactModalOpen: false,
  cursorPosition: { x: 0, y: 0 },
  setActiveSection: (section) => set({ activeSection: section }),
  setMenuOpen: (open) => set({ isMenuOpen: open }),
  setContactModalOpen: (open) => set({ isContactModalOpen: open }),
  setCursorPosition: (pos) => set({ cursorPosition: pos }),
}));
