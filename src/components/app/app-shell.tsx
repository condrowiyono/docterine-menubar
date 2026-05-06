import { useShallow } from "zustand/react/shallow"
import { AppContent, type AppContentActionProps } from "@/components/app/app-content"
import { PanelFooter } from "@/components/panel-footer"
import { SideNav } from "@/components/side-nav"
import { useAppVersion } from "@/hooks/app/use-app-version"
import { usePanel } from "@/hooks/app/use-panel"
import { useAppUiStore } from "@/stores/app-ui-store"

const ARROW_OVERHEAD_PX = 37

type AppShellProps = {
  appContentProps: AppContentActionProps
}

export function AppShell({ appContentProps }: AppShellProps) {
  const {
    activeView,
    setActiveView,
    showAbout,
    setShowAbout,
  } = useAppUiStore(
    useShallow((state) => ({
      activeView: state.activeView,
      setActiveView: state.setActiveView,
      showAbout: state.showAbout,
      setShowAbout: state.setShowAbout,
    }))
  )

  const {
    containerRef,
    scrollRef,
    canScrollDown,
    maxPanelHeightPx,
  } = usePanel({
    activeView,
    setActiveView,
    showAbout,
    setShowAbout,
  })

  const appVersion = useAppVersion()

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      className="flex flex-col items-center bg-transparent p-6 pt-1.5 outline-none"
    >
      <div className="tray-arrow" />
      <div
        className="relative flex w-full flex-col overflow-hidden rounded-xl border bg-card shadow-lg"
        style={maxPanelHeightPx ? { maxHeight: `${maxPanelHeightPx - ARROW_OVERHEAD_PX}px` } : undefined}
      >
        <div className="flex min-h-0 flex-1 flex-row">
          <SideNav activeView={activeView} onViewChange={setActiveView} />
          <div className="flex min-w-0 flex-1 flex-col bg-card px-3 pt-2 pb-1.5 dark:bg-muted/50">
            <div className="relative min-h-0 flex-1">
              <div ref={scrollRef} className="panel-scrollbar h-full overflow-y-auto">
                <AppContent {...appContentProps} />
              </div>
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-card to-transparent transition-opacity duration-200 dark:from-muted/50 ${canScrollDown ? "opacity-100" : "opacity-0"}`}
              />
            </div>
            <PanelFooter
              version={appVersion}
              showAbout={showAbout}
              onShowAbout={() => setShowAbout(true)}
              onCloseAbout={() => setShowAbout(false)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
