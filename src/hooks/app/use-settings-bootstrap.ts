import { useCallback, useEffect } from "react"
import { isTauri } from "@tauri-apps/api/core"
import {
  disable as disableAutostart,
  enable as enableAutostart,
  isEnabled as isAutostartEnabled,
} from "@tauri-apps/plugin-autostart"
import {
  DEFAULT_GLOBAL_SHORTCUT,
  DEFAULT_START_ON_LOGIN,
  DEFAULT_THEME_MODE,
  loadGlobalShortcut,
  loadStartOnLogin,
  loadThemeMode,
  type GlobalShortcut,
  type ThemeMode,
} from "@/lib/settings"

type UseSettingsBootstrapArgs = {
  setThemeMode: (value: ThemeMode) => void
  setGlobalShortcut: (value: GlobalShortcut) => void
  setStartOnLogin: (value: boolean) => void
}

export function useSettingsBootstrap({
  setThemeMode,
  setGlobalShortcut,
  setStartOnLogin,
}: UseSettingsBootstrapArgs) {
  const applyStartOnLogin = useCallback(async (value: boolean) => {
    if (!isTauri()) return

    const currentlyEnabled = await isAutostartEnabled()
    if (currentlyEnabled === value) return

    if (value) {
      await enableAutostart()
      return
    }

    await disableAutostart()
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadSettings = async () => {
      let storedThemeMode = DEFAULT_THEME_MODE
      let storedGlobalShortcut = DEFAULT_GLOBAL_SHORTCUT
      let storedStartOnLogin = DEFAULT_START_ON_LOGIN

      try {
        storedThemeMode = await loadThemeMode()
      } catch (error) {
        console.error("Failed to load theme mode:", error)
      }

      try {
        storedGlobalShortcut = await loadGlobalShortcut()
      } catch (error) {
        console.error("Failed to load global shortcut:", error)
      }

      try {
        storedStartOnLogin = await loadStartOnLogin()
      } catch (error) {
        console.error("Failed to load start on login:", error)
      }

      try {
        await applyStartOnLogin(storedStartOnLogin)
      } catch (error) {
        console.error("Failed to apply start on login setting:", error)
      }

      if (!isMounted) return

      setThemeMode(storedThemeMode)
      setGlobalShortcut(storedGlobalShortcut)
      setStartOnLogin(storedStartOnLogin)
    }

    void loadSettings()

    return () => {
      isMounted = false
    }
  }, [applyStartOnLogin, setGlobalShortcut, setStartOnLogin, setThemeMode])

  return {
    applyStartOnLogin,
  }
}
