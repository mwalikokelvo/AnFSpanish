package com.alwaysnforever.anfspanish;

// AnF Spanish home-screen widget: streak, words due, today. Original
// Always&Forever code and look; classic AppWidgetProvider + RemoteViews
// (no Glance/Compose dependency for a text widget, works on Samsung One UI).
//
// It reads ONE app-private file, widget-snapshot.json in the data dir,
// written by the app itself (see app/widget-snapshot.js, the contract this
// class mirrors, and docs/home-screen-widget.md). It never touches the
// WebView store, the network, or any permission: counts, dates and due
// epochs only, nothing leaves the phone. No snapshot, or a corrupt one,
// is an honest "open the app once" — never zeros dressed as data.
//
// Refresh honesty: Android runs updatePeriodMillis at most every 30
// minutes and may delay it further, plus on placement and reboot. So the
// snapshot carries due EPOCHS (recounted here at render, words keep
// becoming due while the app is closed), date-scoped numbers render only
// when the snapshot is from today, a streak is alive / at risk / ended by
// its real last date, and the footer always says when the app last wrote.

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.nio.charset.StandardCharsets;
import java.text.DateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

public class SpanishWidgetProvider extends AppWidgetProvider {

    private static final int MAX_BYTES = 512 * 1024; // agrees with the writers

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) {
            manager.updateAppWidget(id, render(context));
        }
    }

    private RemoteViews render(Context context) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_spanish);
        // Whole widget is one big target; tap opens the app. There is no
        // deep-link routing in the web app, so no "tap opens Review" promise.
        Intent open = context.getPackageManager()
                .getLaunchIntentForPackage(context.getPackageName());
        if (open != null) {
            views.setOnClickPendingIntent(R.id.anf_widget_root,
                    PendingIntent.getActivity(context, 0, open,
                            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        }
        JSONObject snap = readSnapshot(context);
        if (snap == null) {
            views.setTextViewText(R.id.anf_widget_main,
                    context.getString(R.string.anf_widget_open_once));
            views.setTextViewText(R.id.anf_widget_streak,
                    context.getString(R.string.anf_widget_open_once_body));
            views.setTextViewText(R.id.anf_widget_today,
                    context.getString(R.string.anf_widget_on_phone));
            views.setTextViewText(R.id.anf_widget_updated,
                    context.getString(R.string.anf_widget_no_snapshot));
            return views;
        }
        long now = System.currentTimeMillis();
        String today = localKey(Calendar.getInstance());
        Calendar y = Calendar.getInstance();
        y.add(Calendar.DAY_OF_MONTH, -1); // calendar, not -86400000: DST days differ
        String yesterday = localKey(y);
        boolean fresh = today.equals(snap.optString("date"));

        JSONArray epochs = snap.optJSONArray("dueEpochs");
        int due = 0;
        int epochCount = epochs == null ? 0 : epochs.length();
        for (int i = 0; i < epochCount; i++) {
            if (epochs.optLong(i, Long.MAX_VALUE) <= now) due++;
        }
        int total = snap.optInt("totalWords", 0);
        boolean atLeast = snap.optBoolean("dueEpochsTruncated")
                && epochCount > 0 && due >= epochCount;
        String main;
        if (total == 0) {
            main = context.getString(R.string.anf_widget_no_words);
        } else if (due == 0) {
            main = context.getString(R.string.anf_widget_none_due);
        } else {
            main = context.getResources().getQuantityString(
                    R.plurals.anf_widget_words_due, due, due + (atLeast ? "+" : ""));
        }
        views.setTextViewText(R.id.anf_widget_main, main);
        views.setTextViewText(R.id.anf_widget_streak, streakLine(context, snap, today, yesterday));
        views.setTextViewText(R.id.anf_widget_today, todayLine(context, snap, today, fresh));
        long generated = snap.optLong("generatedAt", 0);
        views.setTextViewText(R.id.anf_widget_updated,
                context.getString(R.string.anf_widget_updated, updatedText(generated, fresh)));
        return views;
    }

    // alive: last is today. at-risk: yesterday. ended/none: no count shown.
    private static String status(String last, int days, String today, String yesterday) {
        if (last == null || last.isEmpty() || days <= 0) return "none";
        if (last.equals(today)) return "alive";
        if (last.equals(yesterday)) return "at-risk";
        return "ended";
    }

    private static String streakLine(Context context, JSONObject snap,
                                     String today, String yesterday) {
        JSONObject s = snap.optJSONObject("streaks");
        if (s == null) s = new JSONObject();
        int attend = s.optInt("attend", 0);
        int retrieval = s.optInt("retrieval", 0);
        String a = status(s.optString("lastVisit"), attend, today, yesterday);
        String r = status(s.optString("lastRetrieval"), retrieval, today, yesterday);
        String line;
        if ("alive".equals(a)) {
            line = context.getResources().getQuantityString(
                    R.plurals.anf_widget_streak, attend, attend);
        } else if ("at-risk".equals(a)) {
            line = context.getResources().getQuantityString(
                    R.plurals.anf_widget_streak_at_risk, attend, attend);
        } else {
            line = context.getString(R.string.anf_widget_no_streak);
        }
        if ("alive".equals(r) || "at-risk".equals(r)) {
            line += " · " + context.getResources().getQuantityString(
                    "at-risk".equals(r) ? R.plurals.anf_widget_review_at_risk
                            : R.plurals.anf_widget_review,
                    retrieval, retrieval);
        }
        return line;
    }

    private static String todayLine(Context context, JSONObject snap,
                                    String today, boolean fresh) {
        // Yesterday's steps must never pose as today's.
        if (!fresh) return context.getString(R.string.anf_widget_not_started);
        JSONObject t = snap.optJSONObject("today");
        JSONObject p = snap.optJSONObject("points");
        JSONObject c = snap.optJSONObject("challenge");
        int steps = t != null && today.equals(t.optString("date"))
                ? Math.max(0, Math.min(3, t.optInt("stepsDone", 0))) : 0;
        int points = p != null && today.equals(p.optString("date"))
                ? Math.max(0, p.optInt("today", 0)) : 0;
        String line = context.getString(R.string.anf_widget_today_steps, steps, 3, points);
        if (c != null && today.equals(c.optString("date")) && c.optBoolean("done")) {
            line += " · " + context.getString(R.string.anf_widget_challenge_done);
        }
        return line;
    }

    private static String updatedText(long generated, boolean fresh) {
        if (generated <= 0) return "—";
        Date when = new Date(generated);
        String time = DateFormat.getTimeInstance(DateFormat.SHORT).format(when);
        return fresh ? time
                : DateFormat.getDateInstance(DateFormat.MEDIUM).format(when) + ", " + time;
    }

    private static String localKey(Calendar c) {
        return String.format(Locale.US, "%04d-%02d-%02d",
                c.get(Calendar.YEAR), c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH));
    }

    private static JSONObject readSnapshot(Context context) {
        try {
            // The same data dir Tauri's data_dir() returns on Android
            // (activity.dataDir). UNVERIFIED on a real device until the
            // widget is seen reading a snapshot the app actually wrote.
            File file = new File(context.getDataDir(), "widget-snapshot.json");
            if (!file.isFile() || file.length() == 0 || file.length() > MAX_BYTES) return null;
            byte[] bytes = new byte[(int) file.length()];
            try (FileInputStream in = new FileInputStream(file)) {
                int read = 0;
                while (read < bytes.length) {
                    int n = in.read(bytes, read, bytes.length - read);
                    if (n < 0) break;
                    read += n;
                }
                if (read != bytes.length) return null;
            }
            JSONObject snap = new JSONObject(new String(bytes, StandardCharsets.UTF_8));
            if (snap.optInt("version", 0) != 1
                    || !"anf-spanish".equals(snap.optString("app"))
                    || snap.optLong("generatedAt", 0) <= 0
                    || !snap.optString("date").matches("\\d{4}-\\d{2}-\\d{2}")) {
                return null;
            }
            return snap;
        } catch (Exception e) {
            return null; // corrupt snapshot = honest empty state, never a crash
        }
    }
}
