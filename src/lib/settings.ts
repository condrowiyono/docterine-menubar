import { LazyStore } from "@tauri-apps/plugin-store"

export type ThemeMode = "system" | "light" | "dark"

export type GlobalShortcut = string | null

const SETTINGS_STORE_PATH = "settings.json"
const THEME_MODE_KEY = "themeMode"
const GLOBAL_SHORTCUT_KEY = "globalShortcut"
const START_ON_LOGIN_KEY = "startOnLogin"

export const DEFAULT_THEME_MODE: ThemeMode = "system"
export const DEFAULT_GLOBAL_SHORTCUT: GlobalShortcut = null
export const DEFAULT_START_ON_LOGIN = false

const THEME_MODES: ThemeMode[] = ["system", "light", "dark"]

export const THEME_OPTIONS: { value: ThemeMode; label: string }[] = THEME_MODES.map((value) => ({
  value,
  label: value.charAt(0).toUpperCase() + value.slice(1),
}))

const store = new LazyStore(SETTINGS_STORE_PATH)

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === "string" && THEME_MODES.includes(value as ThemeMode)
}

function isGlobalShortcut(value: unknown): value is GlobalShortcut {
  if (value === null) return true
  return typeof value === "string"
}

export async function loadThemeMode(): Promise<ThemeMode> {
  const stored = await store.get<unknown>(THEME_MODE_KEY)
  if (isThemeMode(stored)) return stored
  return DEFAULT_THEME_MODE
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  await store.set(THEME_MODE_KEY, mode)
  await store.save()
}

export async function loadGlobalShortcut(): Promise<GlobalShortcut> {
  const stored = await store.get<unknown>(GLOBAL_SHORTCUT_KEY)
  if (isGlobalShortcut(stored)) return stored
  return DEFAULT_GLOBAL_SHORTCUT
}

export async function saveGlobalShortcut(shortcut: GlobalShortcut): Promise<void> {
  await store.set(GLOBAL_SHORTCUT_KEY, shortcut)
  await store.save()
}

export async function loadStartOnLogin(): Promise<boolean> {
  const stored = await store.get<unknown>(START_ON_LOGIN_KEY)
  if (typeof stored === "boolean") return stored
  return DEFAULT_START_ON_LOGIN
}

export async function saveStartOnLogin(value: boolean): Promise<void> {
  await store.set(START_ON_LOGIN_KEY, value)
  await store.save()
}
