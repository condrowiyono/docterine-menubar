use tauri::image::Image;
use tauri::menu::{Menu, MenuItem, PredefinedMenuItem};
use tauri::path::BaseDirectory;
use tauri::tray::{MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{AppHandle, Emitter, Manager};
use tauri_nspanel::ManagerExt;

use crate::panel::{get_or_init_panel, position_panel_at_tray_icon, show_panel};

pub fn create(app_handle: &AppHandle) -> tauri::Result<()> {
    let tray_icon_path = app_handle
        .path()
        .resolve("icons/tray-icon.png", BaseDirectory::Resource)?;
    let icon = Image::from_path(tray_icon_path)?;

    let show_home = MenuItem::with_id(app_handle, "show_home", "Open Home", true, None::<&str>)?;
    let open_settings = MenuItem::with_id(
        app_handle,
        "open_settings",
        "Open Settings",
        true,
        None::<&str>,
    )?;
    let about = MenuItem::with_id(app_handle, "about", "About Docterine", true, None::<&str>)?;
    let separator = PredefinedMenuItem::separator(app_handle)?;
    let quit = MenuItem::with_id(app_handle, "quit", "Quit", true, None::<&str>)?;

    let menu = Menu::with_items(
        app_handle,
        &[&show_home, &open_settings, &about, &separator, &quit],
    )?;

    TrayIconBuilder::with_id("tray")
        .icon(icon)
        .icon_as_template(true)
        .tooltip("Docterine")
        .menu(&menu)
        .show_menu_on_left_click(false)
        .on_menu_event(move |app_handle, event| match event.id.as_ref() {
            "show_home" => {
                show_panel(app_handle);
                let _ = app_handle.emit("tray:navigate", "home");
            }
            "open_settings" => {
                show_panel(app_handle);
                let _ = app_handle.emit("tray:navigate", "settings");
            }
            "about" => {
                show_panel(app_handle);
                let _ = app_handle.emit("tray:show-about", ());
            }
            "quit" => {
                app_handle.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            let app_handle = tray.app_handle();

            if let TrayIconEvent::Click {
                button_state, rect, ..
            } = event
            {
                if button_state == MouseButtonState::Up {
                    let Some(panel) = get_or_init_panel!(app_handle) else {
                        return;
                    };

                    if panel.is_visible() {
                        panel.hide();
                        return;
                    }

                    panel.show_and_make_key();
                    position_panel_at_tray_icon(app_handle, rect.position, rect.size);
                }
            }
        })
        .build(app_handle)?;

    Ok(())
}
