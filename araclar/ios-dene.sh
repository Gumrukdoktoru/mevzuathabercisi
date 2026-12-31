#!/usr/bin/env bash
# iOS uygulamasını imzasız derler, sanal iPhone'da açar ve ekran görüntüsü alır.
set -euo pipefail; PS4='+${SECONDS}s '; set -x
mkdir -p ekran; xcodebuild -version
# ekran görüntüsü komutu bazen takılıyor: 40 saniye sınır, üç deneme
cek(){ for i in 1 2 3; do perl -e 'alarm 40; exec @ARGV' xcrun simctl io "$U" screenshot "ekran/ios-$1.png" && return 0; sleep 5; done; return 0; }
cd ios/App
xcodebuild -project App.xcodeproj -scheme App -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build | tail -40
cd ../..
U=$(xcrun simctl list devices available -j | python3 -c '
import json,sys
d=json.load(sys.stdin)["devices"]; a=[(k,x) for k in sorted(d) if "iOS" in k for x in d[k] if x["name"].startswith("iPhone")]
p=[x for k,x in a if "Pro" in x["name"] and "Max" not in x["name"]] or [x for k,x in a]
print(p[-1]["udid"]); print(p[-1]["name"],file=sys.stderr)')
xcrun simctl boot "$U"; { perl -e 'alarm 540; exec @ARGV' xcrun simctl bootstatus "$U" -b | grep -E 'Status=4|Finished' || true; }
xcrun simctl install "$U" /tmp/dd/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch "$U" com.mevzuathabercin.app; sleep 3; cek 0-acilis
sleep 45; cek 1-ana
perl -e 'alarm 60; exec @ARGV' xcrun simctl spawn "$U" log show --last 2m --predicate 'process == "App"' --style compact 2>/dev/null | grep -iE "capacitor|webkit|error" | tail -80 > ekran/ios-kayit.txt || true
xcrun simctl terminate "$U" com.mevzuathabercin.app || true
xcrun simctl launch "$U" com.mevzuathabercin.app -sonDakikaDene; sleep 20; cek 2-bildirim-acik
perl -e 'alarm 60; exec @ARGV' xcrun simctl spawn "$U" log show --last 2m --predicate 'eventMessage CONTAINS "SONDAKIKA"' --style compact | tee -a ekran/ios-kayit.txt || true
xcrun simctl shutdown "$U"
