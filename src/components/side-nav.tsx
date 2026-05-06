import type { ReactNode } from "react"
import { House, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAppUiStore } from "@/stores/app-ui-store"

type ActiveView = "home" | "settings"

interface SideNavProps {
  activeView: ActiveView
  onViewChange: (view: ActiveView) => void
}

interface NavButtonProps {
  isActive: boolean
  onClick: () => void
  children: ReactNode
  "aria-label"?: string
}

function NavButton({ isActive, onClick, children, "aria-label": ariaLabel }: NavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "relative flex w-full items-center justify-center p-2.5 text-muted-foreground transition-colors hover:bg-accent",
        isActive
          ? "text-foreground before:absolute before:top-1.5 before:bottom-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-primary dark:before:bg-page-accent"
          : "text-muted-foreground"
      )}
    >
      {children}
    </button>
  )
}

export function SideNav({ activeView, onViewChange }: SideNavProps) {
  const setShowAbout = useAppUiStore((state) => state.setShowAbout)

  return (
    <nav className="flex w-12 flex-col border-r bg-muted/50 py-3 dark:bg-card">
      <NavButton
        isActive={activeView === "home"}
        onClick={() => onViewChange("home")}
        aria-label="Home"
      >
        <House className="size-5" />
      </NavButton>

      <div className="flex-1" />

      <NavButton
        isActive={activeView === "settings"}
        onClick={() => {
          setShowAbout(false)
          onViewChange("settings")
        }}
        aria-label="Settings"
      >
        <Settings className="size-5" />
      </NavButton>
    </nav>
  )
}

export type { ActiveView }
