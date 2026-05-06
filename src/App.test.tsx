import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

const state = vi.hoisted(() => ({
  invokeMock: vi.fn(),
  isTauriMock: vi.fn(() => false),
  loadThemeModeMock: vi.fn(),
  saveThemeModeMock: vi.fn(),
  loadGlobalShortcutMock: vi.fn(),
  saveGlobalShortcutMock: vi.fn(),
  loadStartOnLoginMock: vi.fn(),
  saveStartOnLoginMock: vi.fn(),
  autostartEnableMock: vi.fn(),
  autostartDisableMock: vi.fn(),
  autostartIsEnabledMock: vi.fn(),
}))

vi.mock("@tauri-apps/api/core", () => ({
  invoke: state.invokeMock,
  isTauri: state.isTauriMock,
}))

vi.mock("@tauri-apps/api/app", () => ({
  getVersion: vi.fn(async () => "0.0.0-test"),
}))

vi.mock("@tauri-apps/plugin-autostart", () => ({
  enable: state.autostartEnableMock,
  disable: state.autostartDisableMock,
  isEnabled: state.autostartIsEnabledMock,
}))

vi.mock("@tauri-apps/plugin-opener", () => ({
  openUrl: vi.fn(async () => undefined),
}))

vi.mock("@/lib/settings", async () => {
  const actual = await vi.importActual<typeof import("@/lib/settings")>("@/lib/settings")
  return {
    ...actual,
    loadThemeMode: state.loadThemeModeMock,
    saveThemeMode: state.saveThemeModeMock,
    loadGlobalShortcut: state.loadGlobalShortcutMock,
    saveGlobalShortcut: state.saveGlobalShortcutMock,
    loadStartOnLogin: state.loadStartOnLoginMock,
    saveStartOnLogin: state.saveStartOnLoginMock,
  }
})

import { App } from "@/App"
import { useAppPreferencesStore } from "@/stores/app-preferences-store"
import { useAppUiStore } from "@/stores/app-ui-store"

describe("App", () => {
  beforeEach(() => {
    useAppUiStore.getState().resetState()
    useAppPreferencesStore.getState().resetState()

    state.invokeMock.mockReset()
    state.isTauriMock.mockReset()
    state.isTauriMock.mockReturnValue(false)
    state.loadThemeModeMock.mockReset()
    state.loadThemeModeMock.mockResolvedValue("dark")
    state.saveThemeModeMock.mockReset()
    state.saveThemeModeMock.mockResolvedValue(undefined)
    state.loadGlobalShortcutMock.mockReset()
    state.loadGlobalShortcutMock.mockResolvedValue("CommandOrControl+Shift+U")
    state.saveGlobalShortcutMock.mockReset()
    state.saveGlobalShortcutMock.mockResolvedValue(undefined)
    state.loadStartOnLoginMock.mockReset()
    state.loadStartOnLoginMock.mockResolvedValue(true)
    state.saveStartOnLoginMock.mockReset()
    state.saveStartOnLoginMock.mockResolvedValue(undefined)
    state.autostartEnableMock.mockReset()
    state.autostartDisableMock.mockReset()
    state.autostartIsEnabledMock.mockReset()
    state.autostartIsEnabledMock.mockResolvedValue(false)
  })

  it("renders the scaffold home and opens settings", async () => {
    render(<App />)

    expect(await screen.findByText("Scaffold Ready")).toBeInTheDocument()

    await waitFor(() => {
      expect(state.loadThemeModeMock).toHaveBeenCalled()
      expect(state.loadGlobalShortcutMock).toHaveBeenCalled()
      expect(state.loadStartOnLoginMock).toHaveBeenCalled()
    })

    await userEvent.click(screen.getByRole("button", { name: "Settings" }))

    expect(screen.getByText("App Theme")).toBeInTheDocument()
    expect(screen.getByText("Global Shortcut")).toBeInTheDocument()
    expect(screen.getByText("Start on Login")).toBeInTheDocument()
    expect(screen.getByText("Cmd + Shift + U")).toBeInTheDocument()
  })
})
