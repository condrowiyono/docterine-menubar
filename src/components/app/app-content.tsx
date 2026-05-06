import { useShallow } from "zustand/react/shallow"
import { HomePage } from "@/pages/home"
import { SettingsPage } from "@/pages/settings"
import { useAppPreferencesStore } from "@/stores/app-preferences-store"
import { useAppUiStore } from "@/stores/app-ui-store"
import type {
  GlobalShortcut,
  ThemeMode,
} from "@/lib/settings"

export type AppContentActionProps = {
  onThemeModeChange: (mode: ThemeMode) => void
  onGlobalShortcutChange: (value: GlobalShortcut) => void
  onStartOnLoginChange: (value: boolean) => void
}

export function AppContent({
  onThemeModeChange,
  onGlobalShortcutChange,
  onStartOnLoginChange,
}: AppContentActionProps) {
  const { activeView } = useAppUiStore(
    useShallow((state) => ({
      activeView: state.activeView,
    }))
  )

  const {
    themeMode,
    globalShortcut,
    startOnLogin,
  } = useAppPreferencesStore(
    useShallow((state) => ({
      themeMode: state.themeMode,
      globalShortcut: state.globalShortcut,
      startOnLogin: state.startOnLogin,
    }))
  )

  if (activeView === "settings") {
    return (
      <SettingsPage
        themeMode={themeMode}
        onThemeModeChange={onThemeModeChange}
        globalShortcut={globalShortcut}
        onGlobalShortcutChange={onGlobalShortcutChange}
        startOnLogin={startOnLogin}
        onStartOnLoginChange={onStartOnLoginChange}
      />
    )
  }

  return <HomePage />
}
