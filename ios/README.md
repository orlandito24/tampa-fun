# iOS wrapper for Tampa Fun

This folder contains a minimal native iOS shell (`WKWebView`) that opens the
hosted Tampa Fun app: https://orlandito24.github.io/tampa-fun/

Keeping the web app remote means the IPA never needs rebuilding when listings,
themes or pins change — it always loads the latest GitHub Pages version.

## Why there is no `.ipa` file in this repository yet

An installable IPA contains a compiled **Mach-O executable**, which can only be
produced with Xcode on macOS. This project was developed on Linux, where no
iOS SDK/`xcodebuild` exists, so generating a real unsigned IPA here is not
possible. Anything named `.ipa` created on this machine would be a fake archive
and would not install.

## Build an unsigned IPA on a Mac

```bash
cd ios
chmod +x build-unsigned-ipa.sh
brew install xcodegen            # once
./build-unsigned-ipa.sh
```

Output: `ios/build/TampaFun-unsigned.ipa`

That IPA is structurally valid but **unsigned**. To put it on a device you must
either:

- open `TampaFun.xcodeproj` in Xcode and archive with your Apple Developer team
  (then distribute/sign normally), or
- re-sign it with AltStore, Sideloadly, or `codesign` plus a provisioning profile.

## Easiest no-build option on iPhone

Open the site in Safari and choose **Share → Add to Home Screen**. Because the
app already has a web manifest and icon, it behaves like an installed app
without any IPA at all.

## Files

| File | Purpose |
| --- | --- |
| `TampaFun/AppDelegate.swift` | App entry point and scene configuration |
| `TampaFun/SceneDelegate.swift` | Creates the window |
| `TampaFun/ViewController.swift` | Full-screen WKWebView loading the live site |
| `TampaFun/Info.plist` | Bundle metadata and scene manifest |
| `project.yml` | xcodegen project definition |
| `build-unsigned-ipa.sh` | macOS archive + IPA packaging script |
