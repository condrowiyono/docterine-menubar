import { AboutDialog } from "@/components/about-dialog"

interface PanelFooterProps {
  version: string
  showAbout: boolean
  onShowAbout: () => void
  onCloseAbout: () => void
}

export function PanelFooter({
  version,
  showAbout,
  onShowAbout,
  onCloseAbout,
}: PanelFooterProps) {
  return (
    <>
      <div className="flex h-8 items-center justify-between border-t pt-1.5">
        <button
          type="button"
          onClick={onShowAbout}
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Docterine {version}
        </button>
        <span className="text-xs text-muted-foreground">Tauri + React</span>
      </div>
      {showAbout ? <AboutDialog version={version} onClose={onCloseAbout} /> : null}
    </>
  )
}
