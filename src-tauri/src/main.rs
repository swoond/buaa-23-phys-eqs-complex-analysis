#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{webview::NewWindowResponse, AppHandle, Url, WebviewWindowBuilder};
use tauri_plugin_opener::OpenerExt;

fn open_reference(app: &AppHandle, url: &Url) {
    if matches!(url.scheme(), "https" | "http") {
        if let Err(error) = app.opener().open_url(url.as_str(), None::<&str>) {
            eprintln!("Could not open reference: {error}");
        }
    }
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::Builder::new().open_js_links_on_click(false).build())
        .setup(|app| {
            let config = &app.config().app.windows[0];
            let dev_origin = if cfg!(debug_assertions) {
                app.config().build.dev_url.as_ref().map(Url::origin)
            } else {
                None
            };
            let navigation_app = app.handle().clone();
            let popup_app = navigation_app.clone();
            WebviewWindowBuilder::from_config(app, config)?
                .on_navigation(move |url| {
                    let origin = url.origin();
                    if origin.ascii_serialization() == "http://tauri.localhost"
                        || dev_origin.as_ref() == Some(&origin)
                        || (url.scheme() == "tauri" && url.host_str() == Some("localhost"))
                    {
                        return true;
                    }
                    open_reference(&navigation_app, url);
                    false
                })
                .on_new_window(move |url, _| {
                    open_reference(&popup_app, &url);
                    NewWindowResponse::Deny
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("MathPhys Lab could not start");
}
