#!/usr/bin/env bash
# Build an UNSIGNED IPA of the Tampa Fun WKWebView wrapper.
# Requires macOS with Xcode and xcodegen (`brew install xcodegen`).
# The resulting IPA is a valid app bundle but is NOT installable on a device
# until it is signed with a certificate/provisioning profile (or sideloaded
# with a tool that re-signs it, such as AltStore or Sideloadly).
set -euo pipefail
cd "$(dirname "$0")"

xcodegen generate

xcodebuild \
  -project TampaFun.xcodeproj \
  -scheme TampaFun \
  -configuration Release \
  -sdk iphoneos \
  -archivePath build/TampaFun.xcarchive \
  CODE_SIGNING_ALLOWED=NO \
  CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" \
  PROVISIONING_PROFILE_SPECIFIED="" \
  archive

rm -rf build/Payload build/TampaFun-unsigned.ipa
mkdir -p build/Payload
APP=$(find build/TampaFun.xcarchive/Products/Applications -maxdepth 1 -name '*.app' -print -quit)
test -n "$APP"
cp -R "$APP" build/Payload/TampaFun.app
cd build
zip -qry TampaFun-unsigned.ipa Payload
echo "Created: $(pwd)/TampaFun-unsigned.ipa"
