mod panel;
mod tray;

use std::sync::{Mutex, OnceLock};

use tauri_plugin_log::{Target, TargetKind};

#[cfg(desktop)]
use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};

const GLOBAL_SHORTCUT_STORE_KEY: &str = "globalShortcut";

#[cfg(desktop)]
fn managed_shortcut_slot() -> &'static Mutex<Option<String>> {
    static SLOT: OnceLock<Mutex<Option<String>>> = OnceLock::new();
    SLOT.get_or_init(|| Mutex::new(None))
}

#[cfg(desktop)]
fn handle_global_shortcut(
    app: &tauri::AppHandle,
    event: tauri_plugin_global_shortcut::ShortcutEvent,
) {
    if event.state == ShortcutState::Pressed {
        panel::toggle_panel(app);
    }
}

#[tauri::command]
fn init_panel(app_handle: tauri::AppHandle) -> Result<(), String> {
    panel::init(&app_handle).map_err(|error| error.to_string())
}

#[tauri::command]
fn hide_panel(app_handle: tauri::AppHandle) {
    use tauri_nspanel::ManagerExt;

    if let Ok(panel) = app_handle.get_webview_panel("main") {
        panel.hide();
    }
}

#[tauri::command]
fn open_devtools(#[allow(unused)] app_handle: tauri::AppHandle) {
    #[cfg(debug_assertions)]
    {
        use tauri::Manager;

        if let Some(window) = app_handle.get_webview_window("main") {
            window.open_devtools();
        }
    }
}

#[cfg(desktop)]
#[tauri::command]
fn update_global_shortcut(
    app_handle: tauri::AppHandle,
    shortcut: Option<String>,
) -> Result<(), String> {
    let global_shortcut = app_handle.global_shortcut();
    let normalized_shortcut = shortcut.and_then(|value| {
        let trimmed = value.trim().to_string();
        if trimmed.is_empty() {
            None
        } else {
            Some(trimmed)
        }
    });

    let mut managed_shortcut = managed_shortcut_slot()
        .lock()
        .map_err(|error| format!("failed to lock managed shortcut state: {}", error))?;

    if *managed_shortcut == normalized_shortcut {
        return Ok(());
    }

    if let Some(existing) = managed_shortcut.as_deref() {
        if let Err(error) = global_shortcut.unregister(existing) {
            log::warn!("Failed to unregister existing shortcut '{}': {}", existing, error);
        }
    }

    *managed_shortcut = None;

    if let Some(shortcut) = normalized_shortcut {
        global_shortcut
            .on_shortcut(shortcut.as_str(), |app, _shortcut, event| {
                handle_global_shortcut(app, event);
            })
            .map_err(|error| format!("Failed to register shortcut '{}': {}", shortcut, error))?;
        *managed_shortcut = Some(shortcut);
    }

    Ok(())
}

#[cfg(desktop)]
fn register_initial_global_shortcut(app_handle: &tauri::AppHandle) {
    use tauri_plugin_store::StoreExt;

    let Ok(store) = app_handle.store("settings.json") else {
        return;
    };

    let Some(shortcut) = store
        .get(GLOBAL_SHORTCUT_STORE_KEY)
        .and_then(|value| value.as_str().map(|value| value.trim().to_string()))
    else {
        return;
    };

    if shortcut.is_empty() {
        return;
    }

    if let Err(error) = update_global_shortcut(app_handle.clone(), Some(shortcut)) {
        log::warn!("Failed to register initial global shortcut: {}", error);
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_nspanel::init())
        .plugin(
            tauri_plugin_log::Builder::new()
                .targets([
                    Target::new(TargetKind::Stdout),
                    Target::new(TargetKind::LogDir { file_name: None }),
                ])
                .level(log::LevelFilter::Info)
                .level_for("tao", log::LevelFilter::Warn)
                .build(),
        )
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_autostart::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            init_panel,
            hide_panel,
            open_devtools,
            update_global_shortcut
        ])
        .setup(|app| {
            #[cfg(target_os = "macos")]
            app.set_activation_policy(tauri::ActivationPolicy::Accessory);

            tray::create(app.handle())?;

            #[cfg(desktop)]
            register_initial_global_shortcut(app.handle());

            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building tauri application")
        .run(|_, _| {});
}
