import { useEffect } from "react"
import { Button } from "@/components/ui/button"

interface AboutDialogProps {
  version: string
  onClose: () => void
}

export function AboutDialog({ version, onClose }: AboutDialogProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.preventDefault()
      onClose()
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center rounded-xl bg-black/50 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="mx-4 w-full max-w-xs rounded-lg border bg-card p-6 text-center shadow-xl">
        <img src="/icon.png" alt="Docterine" className="mx-auto mb-3 h-16 w-16 rounded-xl" />
        <h2 className="mb-1 text-xl font-semibold">Docterine</h2>
        <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          v{version}
        </span>
        <p className="mt-4 text-sm text-muted-foreground">
          Keeps the tray panel, the settings flow, and the auto-height behavior.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Lightweight tray-first baseline for the next app.
        </p>
        <Button size="sm" variant="outline" className="mt-5 w-full" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  )
}
