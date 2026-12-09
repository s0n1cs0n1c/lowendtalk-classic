# LowEndTalk Classic

Brings back the classic LowEndTalk UI from before the December 2026 redesign.

## Install

### Userscripts (Tampermonkey)

- **Desktop:** [`userscripts/desktop.js`](https://github.com/s0n1cs0n1c/lowendtalk-classic/raw/refs/heads/main/userscripts/desktop.js)
- **Android:** [`userscripts/mobile.js`](https://github.com/s0n1cs0n1c/lowendtalk-classic/raw/refs/heads/main/userscripts/mobile.js)

Open the file, click **Raw**, then copy the script into a new Tampermonkey script.

The Android script is packed (compressed and unpacked at runtime). I had issues getting the normal script to run in Android browsers, and packing it like this was the only way I got it working.

### Chrome extension

1. Download the [`extensions/chrome/lowendtalk-classic-extension`](extensions/chrome/lowendtalk-classic-extension) folder.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the folder.

### Firefox extension

Regular Firefox only installs signed add-ons permanently, so pick one:

- **Temporary:** open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, and pick [`extensions/firefox/lowendtalk-classic-firefox.xpi`](extensions/firefox/lowendtalk-classic-firefox.xpi). It's removed when Firefox restarts.
- **Permanent, unsigned:** Firefox Developer Edition, Nightly, ESR or an unbranded build. Set `xpinstall.signatures.required` to `false` in `about:config`, then drag the `.xpi` into the window.
- **Permanent, signed:** sign the `.xpi` for free as an unlisted add-on on [addons.mozilla.org](https://addons.mozilla.org/developers/), then install the signed file.
- **Or** just use the desktop userscript with Tampermonkey for Firefox.

Use either the extension or a userscript, not both. If both are installed, only one runs.

## Seeing a flicker of the new theme?

If the new theme flashes for a moment before the classic one loads, switch from the userscript to the extension.

**Why it happens:** the script has to put the classic CSS into the page before the browser paints anything. Otherwise you see the new theme for a frame or two, and then it swaps.

- **Extension:** it's a content script with `"run_at": "document_start"`. The browser injects it itself, synchronously, before it parses the page's HTML or loads any of its stylesheets. So the classic CSS is always there before the first paint.
- **Tampermonkey:** the script also asks for `document-start`, but the browser doesn't run it directly. Tampermonkey registers it through the browser's userscript API, and on some setups the injection is asynchronous. If the page is cached or loads fast, the browser can parse and paint the page before the script arrives. That's the flicker. The Android build also unpacks itself first, which adds a little more delay.

The extension has none of these extra steps, so it doesn't flicker.

## Notes

- Dark mode follows the site's own theme toggle.
- The theme's icon images are hosted on vgy.me.
- Not affiliated with LowEndTalk.
