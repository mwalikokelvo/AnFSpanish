package com.alwaysnforever.anfspanish;

import android.content.Context;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Android WebView has no Web Speech synthesis, so app/android-tts.js
 * rebuilds it on top of this bridge (window.AnFTts). Speaks only; reads
 * nothing from the device but the installed voice list.
 */
public final class TtsBridge implements TextToSpeech.OnInitListener {
    private final WebView webView;
    private final TextToSpeech tts;
    private final List<Runnable> pending = new ArrayList<>();
    private boolean ready;
    private boolean failed;

    public TtsBridge(Context context, WebView webView) {
        this.webView = webView;
        this.tts = new TextToSpeech(context.getApplicationContext(), this);
    }

    @Override
    public synchronized void onInit(int status) {
        ready = status == TextToSpeech.SUCCESS;
        failed = !ready;
        if (ready) {
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { js("done", id); }
                @Override public void onError(String id) { js("error", id); }
            });
        }
        for (Runnable r : pending) r.run();
        pending.clear();
        js("voices", "");
    }

    @JavascriptInterface
    public synchronized void speak(final String id, final String text, final String lang,
                                   final String voiceName, final float rate, final float pitch) {
        Runnable job = () -> {
            if (failed) { js("error", id); return; }
            Voice voice = find(voiceName);
            if (voice != null) {
                tts.setVoice(voice);
            } else if (tts.setLanguage(Locale.forLanguageTag(lang)) < 0) {
                js("error", id);
                return;
            }
            tts.setSpeechRate(rate);
            tts.setPitch(pitch);
            if (tts.speak(text, TextToSpeech.QUEUE_ADD, null, id) != TextToSpeech.SUCCESS) js("error", id);
        };
        if (ready || failed) job.run();
        else pending.add(job);
    }

    @JavascriptInterface
    public synchronized void stop() {
        pending.clear();
        if (ready) tts.stop();
    }

    @JavascriptInterface
    public synchronized String voices() {
        JSONArray out = new JSONArray();
        if (!ready) return out.toString();
        try {
            for (Voice v : tts.getVoices()) {
                if (v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                out.put(new JSONObject()
                        .put("name", v.getName())
                        .put("lang", v.getLocale().toLanguageTag())
                        .put("localService", !v.isNetworkConnectionRequired()));
            }
        } catch (Exception e) {
            return "[]"; // some engines throw instead of returning no voices
        }
        return out.toString();
    }

    private Voice find(String name) {
        if (name == null || name.isEmpty()) return null;
        try {
            for (Voice v : tts.getVoices()) if (v.getName().equals(name)) return v;
        } catch (Exception e) {
            return null;
        }
        return null;
    }

    private void js(String fn, String id) {
        final String call = "window.__anfTts&&window.__anfTts." + fn + "(" + JSONObject.quote(id) + ")";
        webView.post(() -> webView.evaluateJavascript(call, null));
    }
}
