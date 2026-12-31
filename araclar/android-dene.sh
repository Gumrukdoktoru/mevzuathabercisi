#!/usr/bin/env bash
# Uygulamayı sanal Android telefonda kurar, açar, sekmelere dokunur ve internetsiz yeniden açar.
set -euo pipefail; PS4='+${SECONDS}s '; set -x
mkdir -p ekran
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null
sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
B="$ANDROID_HOME/cmdline-tools/latest/bin"; S="system-images;android-35;google_apis;x86_64"
{ yes || true; } | "$B/sdkmanager" --install "emulator" "platform-tools" "$S" >/dev/null
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME" # telefon tanımı aynı klasöre yazılsın ve oradan okunsun
adb(){ timeout 90 "$ANDROID_HOME/platform-tools/adb" "$@"; } # yanıt vermeyen telefon denemeyi kilitlemesin
emulator -accel-check || true; df -h / | tail -1
echo no | "$B/avdmanager" create avd -n telefon -k "$S" -d pixel_7 --force >/dev/null
nohup emulator -avd telefon -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 4096 > ekran/emulator.log 2>&1 &
sleep 5; pgrep -f qemu-system >/dev/null || { cat ekran/emulator.log; exit 1; }
adb wait-for-device || { tail -40 ekran/emulator.log; adb devices; }
for i in $(seq 1 80); do [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break; sleep 3; done
[ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = 1 ] || { tail -60 ekran/emulator.log; exit 1; }
adb shell settings put global window_animation_scale 0; adb shell wm size
cek(){ adb exec-out screencap -p > "ekran/android-$1.png"; }
ac(){ adb shell am start -n com.mevzuathabercin.app/.MainActivity; }
agbekle(){ for i in $(seq 1 30); do adb shell "toybox nc -w 3 mevzuathabercin.com 443 </dev/null" >/dev/null 2>&1 && return 0; sleep 2; done; echo "telefonda ağ yok"; }
adb install -r cikti/Mevzuat-Habercisi.apk; adb logcat -c
# 1) ilk açılış internetsiz: bağlantı ekranı; ağ gelince uygulama kendiliğinden açılmalı
adb shell svc wifi disable; adb shell svc data disable; sleep 4
ac; sleep 2; cek 0-acilis; sleep 10; cek 1-baglanti-yok
adb shell svc wifi enable; adb shell svc data enable; agbekle; sleep 30; cek 2-ana
# alt sekme çubuğu: ekranın altından 60 dp yukarısı, beş eşit sütun
read -r G Y < <(adb shell wm size | tail -1 | sed 's/.*: //; s/x/ /' | tr -d '\r'); D=$(adb shell wm density | tail -1 | sed 's/.*: //' | tr -d '\r'); T=$((Y - 55*D/160))
adb shell input tap $((G*3/10)) $T; sleep 4; cek 3-haberler
adb shell input swipe $((G/2)) $((Y*3/4)) $((G/2)) $((Y/4)) 400; sleep 2; adb shell input tap $((G/3)) $((Y/2)); sleep 4; cek 4-haber
adb shell input keyevent 4; sleep 3; cek 5-geri-tusu
adb shell input tap $((G*9/10)) $T; sleep 3; cek 6-alanlar
adb shell input tap $((G/10)) $T; sleep 3
adb shell am force-stop com.mevzuathabercin.app; adb shell svc wifi disable; adb shell svc data disable; sleep 5
ac; sleep 15; cek 7-internetsiz
adb logcat -d | grep -iE "chromium|capacitor|AndroidRuntime" | grep -viE "cronet|StrictMode|tile_manager" | tail -400 > ekran/android-kayit.txt || true
adb shell dumpsys package com.google.android.webview | grep versionName | head -1 || true
adb emu kill || true; pkill -f qemu-system || true
