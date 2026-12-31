package com.mevzuathabercin.app;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/** Sitedeki js/uygulama.js ile son dakika bildirimi arasındaki köprü. */
@CapacitorPlugin(name = "SonDakika", permissions = @Permission(alias = "bildirim", strings = { Manifest.permission.POST_NOTIFICATIONS }))
public class SonDakikaPlugin extends Plugin {

    @Override
    public void load() {
        SonDakika.kur(getContext());
        dokunulan(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent i) {
        super.handleOnNewIntent(i);
        dokunulan(i);
    }

    /** Bildirime dokunularak açıldıysa haberi sayfaya iletir; sayfa henüz yüklenmediyse olay bekletilir. */
    private void dokunulan(Intent i) {
        String id = i == null ? null : i.getStringExtra(SonDakika.HABER);
        if (id == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        i.removeExtra(SonDakika.HABER);
        JSObject v = new JSObject();
        v.put("id", id);
        notifyListeners("haberAc", v, true);
    }

    @PluginMethod
    public void durum(PluginCall call) {
        boolean izin = SonDakika.izinVar(getContext());
        boolean sorulur =
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            (getPermissionState("bildirim") == PermissionState.PROMPT || getPermissionState("bildirim") == PermissionState.PROMPT_WITH_RATIONALE);
        JSObject v = new JSObject();
        v.put("acik", SonDakika.acik(getContext()));
        v.put("izin", izin ? "var" : sorulur ? "sor" : "yok");
        call.resolve(v);
    }

    @PluginMethod
    public void ac(PluginCall call) {
        SonDakika.goruldu(getContext(), call.getString("id"));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && getPermissionState("bildirim") != PermissionState.GRANTED) {
            requestPermissionForAlias("bildirim", call, "izinSonucu");
        } else {
            izinSonucu(call);
        }
    }

    @PermissionCallback
    private void izinSonucu(PluginCall call) {
        if (SonDakika.izinVar(getContext())) SonDakika.ac(getContext());
        durum(call);
    }

    @PluginMethod
    public void kapat(PluginCall call) {
        SonDakika.kapat(getContext());
        durum(call);
    }

    @PluginMethod
    public void goruldu(PluginCall call) {
        SonDakika.goruldu(getContext(), call.getString("id"));
        call.resolve();
    }

    @PluginMethod
    public void ayarlar(PluginCall call) {
        getActivity().startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName()));
        call.resolve();
    }
}
