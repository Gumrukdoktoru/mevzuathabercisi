package com.mevzuathabercin.app;

import android.app.job.JobParameters;
import android.app.job.JobService;
import android.util.Log;

/** Sistemin yaklaşık 15 dakikada bir çalıştırdığı son dakika denetimi. */
public class SonDakikaGorevi extends JobService {

    @Override
    public boolean onStartJob(JobParameters p) {
        new Thread(() -> {
            try {
                SonDakika.denetle(getApplicationContext());
            } catch (Exception e) {
                Log.w("SonDakika", "Denetim tamamlanamadı: " + e);
            }
            jobFinished(p, false);
        }).start();
        return true;
    }

    /** Yarıda kalan denetim bir sonraki turda yeniden yapılır. */
    @Override
    public boolean onStopJob(JobParameters p) {
        return false;
    }
}
