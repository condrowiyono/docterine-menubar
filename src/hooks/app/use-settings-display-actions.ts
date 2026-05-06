import { useCallback } from "react"
import {
  saveThemeMode,
  type ThemeMode,
} from "@/lib/settings"

type UseSettingsDisplayActionsArgs = {
  setThemeMode: (value: ThemeMode) => void
}

export function useSettingsDisplayActions({
  setThemeMode,
}: UseSettingsDisplayActionsArgs) {
  const handleThemeModeChange = useCallback((mode: ThemeMode) => {
    setThemeMode(mode)
    void saveThemeMode(mode).catch((error) => {
      console.error("Failed to save theme mode:", error)
    })
  }, [setThemeMode])

  return {
    handleThemeModeChange,
  }
}
