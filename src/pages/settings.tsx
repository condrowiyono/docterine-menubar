import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { GlobalShortcutSection } from "@/components/global-shortcut-section"
import {
  THEME_OPTIONS,
  type GlobalShortcut,
  type ThemeMode,
} from "@/lib/settings"

interface SettingsPageProps {
  themeMode: ThemeMode
  onThemeModeChange: (value: ThemeMode) => void
  globalShortcut: GlobalShortcut
  onGlobalShortcutChange: (value: GlobalShortcut) => void
  startOnLogin: boolean
  onStartOnLoginChange: (value: boolean) => void
}

export function SettingsPage({
  themeMode,
  onThemeModeChange,
  globalShortcut,
  onGlobalShortcutChange,
  startOnLogin,
  onStartOnLoginChange,
}: SettingsPageProps) {
  return (
    <div className="space-y-4 py-3">
      <section>
        <h3 className="mb-0 text-lg font-semibold">App Theme</h3>
        <p className="mb-2 text-sm text-muted-foreground">Keep the same light, dark, and system behavior.</p>
        <div className="rounded-lg bg-muted/50 p-1">
          <div className="flex gap-1" role="radiogroup" aria-label="Theme mode">
            {THEME_OPTIONS.map((option) => {
              const isActive = option.value === themeMode
              return (
                <Button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className="flex-1"
                  onClick={() => onThemeModeChange(option.value)}
                >
                  {option.label}
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      <GlobalShortcutSection
        globalShortcut={globalShortcut}
        onGlobalShortcutChange={onGlobalShortcutChange}
      />

      <section>
        <h3 className="mb-0 text-lg font-semibold">Start on Login</h3>
        <p className="mb-2 text-sm text-muted-foreground">Keep the app available from the tray as soon as you sign in.</p>
        <label className="flex select-none items-center gap-2 text-sm text-foreground">
          <Checkbox
            key={`start-on-login-${startOnLogin}`}
            checked={startOnLogin}
            onCheckedChange={(checked) => onStartOnLoginChange(checked === true)}
          />
          Start on login
        </label>
      </section>
    </div>
  )
}
