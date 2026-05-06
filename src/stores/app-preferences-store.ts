import { create } from "zustand"
import {
  DEFAULT_GLOBAL_SHORTCUT,
  DEFAULT_START_ON_LOGIN,
  DEFAULT_THEME_MODE,
  type GlobalShortcut,
  type ThemeMode,
} from "@/lib/settings"

type AppPreferencesStore = {
  themeMode: ThemeMode
  globalShortcut: GlobalShortcut
  startOnLogin: boolean
  setThemeMode: (value: ThemeMode) => void
  setGlobalShortcut: (value: GlobalShortcut) => void
  setStartOnLogin: (value: boolean) => void
  resetState: () => void
}

const initialState = {
  themeMode: DEFAULT_THEME_MODE,
  globalShortcut: DEFAULT_GLOBAL_SHORTCUT,
  startOnLogin: DEFAULT_START_ON_LOGIN,
}

export const useAppPreferencesStore = create<AppPreferencesStore>((set) => ({
  ...initialState,
  setThemeMode: (value) => set({ themeMode: value }),
  setGlobalShortcut: (value) => set({ globalShortcut: value }),
  setStartOnLogin: (value) => set({ startOnLogin: value }),
  resetState: () => set(initialState),
}))
