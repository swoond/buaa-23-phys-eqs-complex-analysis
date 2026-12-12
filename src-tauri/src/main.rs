#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{
    webview::NewWindowResponse, AppHandle, Manager, Url, WebviewUrl, WebviewWindow,
    WebviewWindowBuilder,
};

fn is_reference(url: &Url) -> bool {
    matches!(url.scheme(), "https" | "http")
        && url.host_str().is_some_and(|host| {
            let host = host.trim_end_matches('.');
            host != "localhost" && !host.ends_with(".localhost")
        })
        && !matches!(url.host(), Some(url::Host::Ipv4(ip)) if ip.is_loopback())
        && !matches!(url.host(), Some(url::Host::Ipv6(ip)) if ip.is_loopback())
}

fn show_reference(app: &AppHandle, url: Url) -> tauri::Result<()> {
    if let Some(view) = app.get_webview_window("reference") {
        view.navigate(url)?;
        view.unminimize()?;
        return view.set_focus();
    }
    WebviewWindowBuilder::new(app, "reference", WebviewUrl::External(url))
        .title("参考资料")
        .inner_size(1050.0, 760.0)
        .incognito(true)
        .on_navigation(is_reference)
        .on_page_load(|view, page| {
            let _ = view.set_title(&format!(
                "参考资料 · {}",
                page.url().origin().ascii_serialization()
            ));
        })
        .on_new_window(|_, _| NewWindowResponse::Deny)
        .build()?;
    Ok(())
}

#[tauri::command]
async fn open_reference(window: WebviewWindow, url: Url) -> Result<(), String> {
    if window.label() != "main" || !is_reference(&url) {
        return Err("只支持外部 HTTP 和 HTTPS 网页".into());
    }
    show_reference(window.app_handle(), url).map_err(|err| err.to_string())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![open_reference])
        .setup(|app| {
            let config = &app.config().app.windows[0];
            let dev_origin = if cfg!(debug_assertions) {
                app.config().build.dev_url.as_ref().map(Url::origin)
            } else {
                None
            };
            let handle = app.handle().clone();
            WebviewWindowBuilder::from_config(app, config)?
                .on_navigation(move |url| {
                    let origin = url.origin();
                    origin.ascii_serialization() == "http://tauri.localhost"
                        || dev_origin.as_ref() == Some(&origin)
                        || (url.scheme() == "tauri" && url.host_str() == Some("localhost"))
                })
                .on_new_window(move |url, _| {
                    if is_reference(&url) {
                        // Window creation must run outside the WebView2 callback.
                        let app = handle.clone();
                        tauri::async_runtime::spawn(async move {
                            let _ = show_reference(&app, url);
                        });
                    }
                    NewWindowResponse::Deny
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("MathPhys Lab could not start");
}

#[test]
fn reference_window_only_accepts_external_web_pages() {
    for link in [
        "https://dlmf.nist.gov/1.9.i",
        "http://example.org/?a=1&b=2#section",
    ] {
        assert!(is_reference(&Url::parse(link).unwrap()), "{link}");
    }
    for link in [
        "file:///C:/lesson.md",
        "javascript:void(0)",
        "tauri://localhost/",
        "http://tauri.localhost/",
        "https://ipc.localhost./",
        "http://127.0.0.1:1420/",
        "http://[::1]/",
    ] {
        assert!(!is_reference(&Url::parse(link).unwrap()), "{link}");
    }
}
