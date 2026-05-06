import { useShallow } from "zustand/react/shallow"
import { AppShell } from "@/components/app/app-shell"
import { useSettingsBootstrap } from "@/hooks/app/use-settings-bootstrap"
import { useSettingsDisplayActions } from "@/hooks/app/use-settings-display-actions"
import { useSettingsSystemActions } from "@/hooks/app/use-settings-system-actions"
import { useSettingsTheme } from "@/hooks/app/use-settings-theme"
import { useAppPreferencesStore } from "@/stores/app-preferences-store"

function App() {
  const {
    themeMode,
    setThemeMode,
    setGlobalShortcut,
    setStartOnLogin,
  } = useAppPreferencesStore(
    useShallow((state) => ({
      themeMode: state.themeMode,
      setThemeMode: state.setThemeMode,
      setGlobalShortcut: state.setGlobalShortcut,
      setStartOnLogin: state.setStartOnLogin,
    }))
  )

  const { applyStartOnLogin } = useSettingsBootstrap({
    setThemeMode,
    setGlobalShortcut,
    setStartOnLogin,
  })

  useSettingsTheme(themeMode)

  const { handleThemeModeChange } = useSettingsDisplayActions({
    setThemeMode,
  })

  const {
    handleGlobalShortcutChange,
    handleStartOnLoginChange,
  } = useSettingsSystemActions({
    setGlobalShortcut,
    setStartOnLogin,
    applyStartOnLogin,
  })

  return (
    <AppShell
      appContentProps={{
        onThemeModeChange: handleThemeModeChange,
        onGlobalShortcutChange: handleGlobalShortcutChange,
        onStartOnLoginChange: handleStartOnLoginChange,
      }}
    />
  )
}

export { App }
