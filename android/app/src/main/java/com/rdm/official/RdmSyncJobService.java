package com.rdm.official;

import android.app.job.JobParameters;
import android.app.job.JobService;
import android.content.Context;
import android.content.SharedPreferences;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;
import org.json.JSONObject;

public class RdmSyncJobService extends JobService {

    private static final String PREFS_NAME = "RdmBgNotifyPrefs";
    private static final String BASE_URL = "https://firestore.googleapis.com/v1/projects/rdm-official-website/databases/(default)/documents/";
    private static final String[][] WATCHED_COLS = {
        { "Matches", "Match Schedule & Score", "matches" },
        { "News", "Team News & Notice", "news" },
        { "Updates", "Official Team Update", "updates" },
        { "TeamPlayers", "Squad Update", "squad" },
        { "Honours", "Team Honour", "honours" },
        { "PlayingXI", "Playing XI Update", "xi" },
        { "Tournaments", "Tournament Update", "tournaments" }
    };

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @Override
    public boolean onStartJob(JobParameters params) {
        executor.execute(() -> {
            try {
                runCheck(getApplicationContext());
            } catch (Exception ignored) {
            } finally {
                jobFinished(params, false);
            }
        });
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return true;
    }

    private void runCheck(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        boolean initialized = prefs.getBoolean("baseline_initialized", false);
        SharedPreferences.Editor editor = prefs.edit();

        for (String[] colInfo : WATCHED_COLS) {
            String col = colInfo[0];
            String label = colInfo[1];
            String tag = colInfo[2];
            try {
                String jsonStr = fetchJson(BASE_URL + col + "?pageSize=35");
                JSONObject root = new JSONObject(jsonStr);
                JSONArray docs = root.optJSONArray("documents");
                String latestFingerprint = "";
                String latestTitle = "";
                String latestBody = "";
                long latestScore = 0L;

                if (docs != null) {
                    StringBuilder sigBuilder = new StringBuilder();
                    sigBuilder.append(docs.length()).append(':');
                    for (int i = 0; i < docs.length(); i++) {
                        JSONObject doc = docs.optJSONObject(i);
                        if (doc == null) continue;
                        String name = doc.optString("name", "");
                        String updateTime = doc.optString("updateTime", "");
                        String docId = name.contains("/") ? name.substring(name.lastIndexOf('/') + 1) : name;
                        sigBuilder.append(docId).append('@').append(updateTime).append(';');

                        JSONObject fields = doc.optJSONObject("fields");
                        long itemTs = parseLongField(fields, "updatedMs");
                        if (itemTs <= 0) itemTs = parseLongField(fields, "createdMs");
                        if (itemTs >= latestScore) {
                            latestScore = itemTs;
                            String t = readDisplayTitle(col, fields);
                            String b = readDisplayBody(col, fields);
                            if (!t.isEmpty()) latestTitle = t;
                            if (!b.isEmpty()) latestBody = b;
                        }
                    }
                    latestFingerprint = String.valueOf(sigBuilder.toString().hashCode());
                } else {
                    latestFingerprint = "0";
                }

                String prefKey = "fp_" + col;
                String prevFp = prefs.getString(prefKey, "");
                if (!latestFingerprint.isEmpty()) {
                    editor.putString(prefKey, latestFingerprint);
                    if (initialized && !prevFp.isEmpty() && !prevFp.equals(latestFingerprint)) {
                        String nTitle = label + (!latestTitle.isEmpty() ? ": " + latestTitle : "");
                        String nBody = !latestBody.isEmpty() ? latestBody : "Tap to open RDM Official and check the latest update.";
                        int notifId = 5000 + Math.abs(col.hashCode() % 1000);
                        RdmNotificationHelper.showNotification(ctx, nTitle, nBody, tag, notifId);
                    }
                }
            } catch (Exception ignored) {}
        }

        if (!initialized) {
            editor.putBoolean("baseline_initialized", true);
        }
        editor.apply();
    }

    private String readDisplayTitle(String col, JSONObject fields) {
        if (fields == null) return "";
        if ("Matches".equals(col)) {
            String opp = readStr(fields, "opponent");
            return opp.isEmpty() ? "Match Update" : "vs " + opp;
        }
        if ("TeamPlayers".equals(col)) {
            return readStr(fields, "name");
        }
        if ("Tournaments".equals(col)) {
            return readStr(fields, "name");
        }
        return readStr(fields, "title");
    }

    private String readDisplayBody(String col, JSONObject fields) {
        if (fields == null) return "";
        if ("Matches".equals(col)) {
            String res = readStr(fields, "result");
            String our = readStr(fields, "ourScore");
            String opp = readStr(fields, "oppScore");
            if (!res.isEmpty()) return res;
            if (!our.isEmpty() || !opp.isEmpty()) return "RDM " + our + " vs " + opp;
            return readStr(fields, "date");
        }
        String text = readStr(fields, "text");
        if (!text.isEmpty()) return text;
        String sub = readStr(fields, "sub");
        if (!sub.isEmpty()) return sub;
        return readStr(fields, "role");
    }

    private String readStr(JSONObject fields, String key) {
        JSONObject f = fields.optJSONObject(key);
        return f != null ? f.optString("stringValue", "").trim() : "";
    }

    private long parseLongField(JSONObject fields, String key) {
        if (fields == null) return 0L;
        JSONObject f = fields.optJSONObject(key);
        if (f == null) return 0L;
        String intVal = f.optString("integerValue", "");
        if (!intVal.isEmpty()) {
            try { return Long.parseLong(intVal); } catch (Exception ignored) {}
        }
        return (long) f.optDouble("doubleValue", 0.0);
    }

    private String fetchJson(String urlStr) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setConnectTimeout(10000);
        conn.setReadTimeout(12000);
        try (InputStream in = new BufferedInputStream(conn.getInputStream());
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int len;
            while ((len = in.read(buf)) != -1) out.write(buf, 0, len);
            return out.toString(StandardCharsets.UTF_8.name());
        } finally {
            conn.disconnect();
        }
    }
}
