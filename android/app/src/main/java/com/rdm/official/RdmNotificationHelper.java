package com.rdm.official;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;

public final class RdmNotificationHelper {

    public static final String CHANNEL_ID = "rdm_team_alerts";
    public static final String CHANNEL_NAME = "RDM Official Updates";
    public static final String CHANNEL_DESC = "Live match alerts, notices, team updates, Playing XI, and squad changes";
    private static final int SYNC_JOB_ID = 4401;

    private RdmNotificationHelper() {}

    public static void ensureChannel(Context ctx) {
        if (ctx == null || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        NotificationChannel existing = nm.getNotificationChannel(CHANNEL_ID);
        if (existing != null) return;

        NotificationChannel channel = new NotificationChannel(
            CHANNEL_ID,
            CHANNEL_NAME,
            NotificationManager.IMPORTANCE_HIGH
        );
        channel.setDescription(CHANNEL_DESC);
        channel.enableLights(true);
        channel.setLightColor(Color.rgb(200, 30, 37));
        channel.enableVibration(true);
        nm.createNotificationChannel(channel);
    }

    public static boolean canPostNotifications(Context ctx) {
        if (ctx == null) return false;
        if (Build.VERSION.SDK_INT >= 33) {
            if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
                return false;
            }
        }
        return NotificationManagerCompat.from(ctx).areNotificationsEnabled();
    }

    public static boolean showNotification(Context ctx, String title, String body, String tag, int notifId) {
        if (ctx == null) return false;
        ensureChannel(ctx);
        if (!canPostNotifications(ctx)) return false;

        Intent launch = new Intent(ctx, MainActivity.class);
        launch.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (tag != null && !tag.isEmpty()) {
            launch.putExtra("rdmAlertSection", tag);
        }

        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent pi = PendingIntent.getActivity(ctx, notifId & 0x7fffffff, launch, pendingFlags);

        int iconRes = ctx.getApplicationInfo().icon;
        if (iconRes == 0) iconRes = android.R.drawable.ic_dialog_info;

        String safeTitle = (title == null || title.trim().isEmpty()) ? "Rehan Dominators Mahuawan" : title.trim();
        String safeBody = (body == null || body.trim().isEmpty()) ? "New update available inside RDM Official." : body.trim();

        NotificationCompat.Builder builder = new NotificationCompat.Builder(ctx, CHANNEL_ID)
            .setSmallIcon(iconRes)
            .setContentTitle(safeTitle)
            .setContentText(safeBody)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(safeBody))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setColor(Color.rgb(200, 30, 37))
            .setContentIntent(pi);

        NotificationManagerCompat.from(ctx).notify(notifId, builder.build());
        return true;
    }

    public static void scheduleBackgroundSync(Context ctx) {
        if (ctx == null) return;
        try {
            JobScheduler scheduler = (JobScheduler) ctx.getSystemService(Context.JOB_SCHEDULER_SERVICE);
            if (scheduler == null) return;
            ComponentName serviceComponent = new ComponentName(ctx, RdmSyncJobService.class);
            JobInfo.Builder jb = new JobInfo.Builder(SYNC_JOB_ID, serviceComponent)
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPersisted(true);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                jb.setPeriodic(15L * 60L * 1000L, 5L * 60L * 1000L);
            } else {
                jb.setPeriodic(15L * 60L * 1000L);
            }
            scheduler.schedule(jb.build());
        } catch (Exception ignored) {}
    }
}
