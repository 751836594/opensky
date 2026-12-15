#!/bin/bash
# Validate what a user downloads, including the stapled ticket when offline.
set -euo pipefail
archive=${1:?Pass a macOS release ZIP}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
ditto -x -k "$archive" "$work"
app="$work/Opensky.app"
test "$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$app/Contents/Info.plist")" = app.opensky.desktop
codesign --verify --deep --strict --verbose=1 "$app"
signature=$(codesign --display --verbose=4 "$app" 2>&1)
grep -F 'Authority=Developer ID Application:' <<< "$signature"
grep -F '(runtime)' <<< "$signature"
xcrun stapler validate "$app"
spctl --assess --type execute --verbose=2 "$app"
shasum -a 256 "$archive"
