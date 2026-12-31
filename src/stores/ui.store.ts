import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UiState {
  /** The dashboard menu shows only icons. Remembered in this browser. */
  sidebarNarrow: boolean;
  toggleSidebar: () => void;
}
export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarNarrow: false,
      toggleSidebar: () => set((s) => ({ sidebarNarrow: !s.sidebarNarrow })),
    }),
    { name: "ui" },
  ),
);
