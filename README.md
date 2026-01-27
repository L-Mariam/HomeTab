Initially, the extension was meant to display a split view of multiple user-provided websites on Chrome’s New Tab page, allowing users to choose their preferred layout and instantly access several tools upon opening the browser.

However, during development, it became clear that Chrome extensions are fundamentally restricted from embedding most modern websites. Chrome enforces strict security mechanisms—specificall:y Content Security Policy (CSP) and X-Frame-Options—which prevent third-party sites such as Gmail, Notion, GitHub, and Google Docs from being rendered inside iframes. These protections cannot be bypassed or disabled by extensions.

Additionally, Chrome’s newer native split-view is not currently available to developers through the extension APIs, making programmatic control over true split layouts nearly impossible.

As a result, the extension was intentionally re-scoped to align with Chrome’s supported capabilities. Rather than embedding external websites, the new extension provides a home-tab launcher experience, where user interactions open or focus websites in real browser tabs. This approach ensures full compatibility with all sites while remaining compliant with Chrome’s security model and extension policies.

A true multi-site split-view experience requires control over the browser runtime itself and is therefore better suited for a custom Chromium-based application (e.g., Electron or Tauri), rather than a Chrome extension.
