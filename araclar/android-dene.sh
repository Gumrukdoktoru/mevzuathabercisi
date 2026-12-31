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
# 2) ekrandaki yazıya ya da erişilebilirlik adına göre dokunur; bulamazsa söyler
dokun(){
  for n in 1 2 3; do
    adb shell uiautomator dump /sdcard/e.xml >/dev/null 2>&1 || true; adb exec-out cat /sdcard/e.xml > /tmp/e.xml || true
    N=$(python3 - "$1" <<'P'
import re,sys
a=sys.argv[1]; N=[]
for m in re.finditer(r'<node [^>]*>',open('/tmp/e.xml',encoding='utf8',errors='replace').read()):
    d=dict(re.findall(r'([a-z-]+)="([^"]*)"',m[0])); y,c=d.get('text',''),d.get('content-desc','')
    x1,y1,x2,y2=map(int,re.findall(r'\d+',d['bounds']))
    if x2>x1 and y2>y1 and (a in (y,c) or y.startswith(a)): N.append((a not in (y,c),(x1+x2)//2,(y1+y2)//2))
if N: print(*sorted(N,key=lambda n:n[0])[0][1:])
P
)
    [ -n "$N" ] && { adb shell input tap $N; echo "DOKUNDU: $1 ($N)"; return 0; }; sleep 2
  done; echo "BULUNAMADI: $1"; }
onde(){ adb shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity" || true; }
# son dakika bildirimi: aç, izin ver, haberi "görülmedi" yap, denetimi elle çalıştır, bildirime dokun
P=com.mevzuathabercin.app
# uygulamayı arka planda bitirir (force-stop kurulu denetimi de silerdi)
bitir(){ adb shell input keyevent HOME; sleep 3; adb shell "run-as $P kill -9 \$(pidof $P)" || true; sleep 2; echo "CALISAN SUREC: [$(adb shell pidof $P || true)]"; }
dokun "Bildirimleri aç"; sleep 3; cek b1-izin; dokun "Allow"; sleep 3; cek b2-acildi
bitir
adb shell run-as $P cat shared_prefs/son-dakika.xml; adb shell "run-as $P sed -i /name=.son./d shared_prefs/son-dakika.xml"
adb shell cmd jobscheduler run -f $P 724; sleep 10
echo "BILDIRIM: $(adb shell dumpsys notification --noredact | grep 'android.text=' | grep -i tarife || echo yok)"
adb shell cmd statusbar expand-notifications; sleep 3; cek b3-bildirim; dokun "2027 gümrük tarife cetveli"; sleep 15; onde; cek b4-haber
bitir; adb shell cmd jobscheduler run -f $P 724; sleep 8
echo "IKINCI DENETIMDE BILDIRIM SAYISI: $(adb shell dumpsys notification --noredact | grep -c 'channel=son-dakika')"
ac; sleep 8; dokun "Ana sayfa"; sleep 3
dokun "Haberler"; sleep 4; cek 3-haberler
dokun "2027 gümrük tarife cetveli"; sleep 4; cek 4-haber
dokun "Haberi kaydet"; sleep 2; cek 5-kaydedildi
dokun "Haberi paylaş"; sleep 4; onde; cek 6-paylas; adb shell input keyevent 4; sleep 2
adb shell input keyevent 4; sleep 3; cek 7-geri-tusu
dokun "Kaydedilenler"; sleep 3; cek 8-kaydedilenler
dokun "Ana sayfa"; sleep 3
# 3) internetsiz yeniden açılış
adb shell am force-stop com.mevzuathabercin.app; adb shell svc wifi disable; adb shell svc data disable; sleep 5
ac; sleep 15; cek 9-internetsiz; onde
adb logcat -d | grep -iE "chromium|capacitor|AndroidRuntime|SonDakika" | grep -viE "cronet|StrictMode|tile_manager" | tail -400 > ekran/android-kayit.txt || true
adb shell dumpsys package com.google.android.webview | grep versionName | head -1 || true
adb emu kill || true; pkill -f qemu-system || true
