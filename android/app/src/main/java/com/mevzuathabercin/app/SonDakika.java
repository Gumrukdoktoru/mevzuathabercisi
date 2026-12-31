package com.mevzuathabercin.app;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.time.OffsetDateTime;
import org.json.JSONObject;

/**
 * Son dakika bildirimi. Kullanıcı açarsa sistem yaklaşık 15 dakikada bir denetimi çalıştırır; sitedeki küçük dosya okunur,
 * daha önce görülmemiş bir son dakika haberi varsa bildirim gösterilir. Sunucuya kullanıcıyla ilgili hiçbir bilgi gitmez.
 */
final class SonDakika {

    static final String HABER = "haber";
    private static final String ADRES = "https://mevzuathabercin.com/haber/son-dakika.json";
    private static final String KANAL = "son-dakika";
    private static final int GOREV = 724, BILDIRIM = 724, EN_COK_BAYT = 8192;
    private static final long ARALIK = 15 * 60 * 1000L;

    private SonDakika() {}

    private static SharedPreferences ayar(Context c) {
        return c.getSharedPreferences("son-dakika", Context.MODE_PRIVATE);
    }

    static boolean izinVar(Context c) {
        boolean izin =
            Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        return izin && NotificationManagerCompat.from(c).areNotificationsEnabled();
    }

    static boolean acik(Context c) {
        return ayar(c).getBoolean("acik", false) && izinVar(c);
    }

    static void ac(Context c) {
        ayar(c).edit().putBoolean("acik", true).apply();
        kur(c);
    }

    static void kapat(Context c) {
        ayar(c).edit().putBoolean("acik", false).apply();
        c.getSystemService(JobScheduler.class).cancel(GOREV);
        NotificationManagerCompat.from(c).cancel(BILDIRIM);
    }

    /** Uygulamada ekranda olan son dakika haberi; bunun için ayrıca bildirim gösterilmez. */
    static void goruldu(Context c, String id) {
        if (!gecerli(id)) return;
        ayar(c).edit().putString("son", id).apply();
        NotificationManagerCompat.from(c).cancel(BILDIRIM);
    }

    /** Denetimi kurar; kuruluysa dokunmaz. Uygulama güncellenince görev silinebildiği için her açılışta çağrılır. */
    static void kur(Context c) {
        if (!acik(c)) return;
        NotificationChannel k = new NotificationChannel(KANAL, "Son dakika haberleri", NotificationManager.IMPORTANCE_HIGH);
        k.setDescription("Önemli bir karar yayımlanınca gösterilir.");
        c.getSystemService(NotificationManager.class).createNotificationChannel(k);
        JobScheduler js = c.getSystemService(JobScheduler.class);
        if (js.getPendingJob(GOREV) != null) return;
        js.schedule(
            new JobInfo.Builder(GOREV, new ComponentName(c, SonDakikaGorevi.class))
                .setPeriodic(ARALIK)
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPersisted(true)
                .build()
        );
    }

    private static boolean gecerli(String id) {
        return id != null && id.matches("[a-z0-9-]{1,120}");
    }

    /** Arka planda çalışır. */
    static void denetle(Context c) throws Exception {
        if (!acik(c)) return;
        JSONObject x = new JSONObject(oku()).optJSONObject("haber");
        if (x == null) return;
        String id = x.optString("id"), baslik = x.optString("baslik").trim();
        if (!gecerli(id) || baslik.isEmpty() || id.equals(ayar(c).getString("son", ""))) return;
        Instant zaman = OffsetDateTime.parse(x.getString("zaman")).toInstant();
        if (Duration.between(zaman, Instant.now()).toHours() >= 24) return;
        goster(c, id, baslik);
        Log.i("SonDakika", "Bildirim gösterildi: " + id);
        ayar(c).edit().putString("son", id).apply();
    }

    private static String oku() throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(ADRES).openConnection();
        try {
            h.setConnectTimeout(15000);
            h.setReadTimeout(15000);
            h.setUseCaches(false);
            h.setRequestProperty("Cache-Control", "no-cache");
            if (h.getResponseCode() != 200) return "{}";
            try (InputStream g = h.getInputStream()) {
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                byte[] b = new byte[2048];
                for (int n; (n = g.read(b)) > 0 && o.size() <= EN_COK_BAYT; ) o.write(b, 0, n);
                return new String(o.toByteArray(), StandardCharsets.UTF_8);
            }
        } finally {
            h.disconnect();
        }
    }

    @SuppressWarnings("MissingPermission") // acik() izni denetler
    private static void goster(Context c, String id, String baslik) {
        Intent i = new Intent(c, MainActivity.class).putExtra(HABER, id).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent p = PendingIntent.getActivity(c, BILDIRIM, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationManagerCompat.from(c).notify(
            BILDIRIM,
            new NotificationCompat.Builder(c, KANAL)
                .setSmallIcon(R.drawable.ic_bildirim)
                .setColor(ContextCompat.getColor(c, R.color.colorPrimary))
                .setContentTitle("Son dakika")
                .setContentText(baslik)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(baslik))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_RECOMMENDATION)
                .setAutoCancel(true)
                .setContentIntent(p)
                .build()
        );
    }
}
