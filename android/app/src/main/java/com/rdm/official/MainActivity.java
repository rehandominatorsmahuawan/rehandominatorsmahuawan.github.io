package com.rdm.official;

import android.os.Bundle;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.URLUtil;
import android.webkit.WebView;
import android.widget.Toast;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private boolean webHelpersBound = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(RdmUpdaterPlugin.class);
        super.onCreate(savedInstanceState);
        RdmNotificationHelper.ensureChannel(this);
        RdmNotificationHelper.scheduleBackgroundSync(this);
        bindWebViewHelpers();
    }

    @Override
    public void onStart() {
        super.onStart();
        bindWebViewHelpers();
    }

    private void bindWebViewHelpers() {
        if (webHelpersBound) return;
        try {
            WebView webView = getBridge() != null ? getBridge().getWebView() : null;
            if (webView == null) return;
            webHelpersBound = true;
            webView.addJavascriptInterface(new RdmAndroidBridge(), "RdmAndroidBridge");
            webView.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
                if (url == null) return;
                String guessedName = URLUtil.guessFileName(url, contentDisposition, mimetype);
                if (guessedName == null || guessedName.trim().isEmpty()) {
                    guessedName = "RDM-Player-Card.png";
                }
                if (url.startsWith("data:")) {
                    handleBase64Save(url, guessedName);
                } else if (url.startsWith("blob:")) {
                    String safeName = JSONObject.quote(guessedName);
                    String safeUrl = JSONObject.quote(url);
                    String js = "(function(){try{fetch(" + safeUrl + ").then(function(r){return r.blob();}).then(function(b){var fr=new FileReader();fr.onloadend=function(){if(window.RdmAndroidBridge){window.RdmAndroidBridge.saveImageToGallery(String(fr.result||'')," + safeName + ");}};fr.readAsDataURL(b);});}catch(e){}})();";
                    webView.post(() -> webView.evaluateJavascript(js, null));
                }
            });
        } catch (Exception ignored) {}
    }

    private boolean handleBase64Save(String dataUrl, String fileName) {
        if (dataUrl == null || dataUrl.trim().isEmpty()) return false;
        try {
            String raw = dataUrl.trim();
            boolean isJpg = raw.toLowerCase().startsWith("data:image/jpeg") ||
                (fileName != null && fileName.toLowerCase().matches(".*\\.jpe?g$"));
            String mimeType = isJpg ? "image/jpeg" : "image/png";
            String ext = isJpg ? ".jpg" : ".png";
            String safeName = (fileName == null || fileName.trim().isEmpty()
                ? "RDM-Player-Card" + ext
                : fileName.replaceAll("[^a-zA-Z0-9._-]", "_"));
            if (!safeName.toLowerCase().matches(".*\\.(png|jpe?g)$")) {
                safeName += ext;
            }
            int commaIdx = raw.indexOf(',');
            String base64Part = commaIdx >= 0 ? raw.substring(commaIdx + 1) : raw;
            byte[] bytes = Base64.decode(base64Part, Base64.DEFAULT);
            if (bytes == null || bytes.length == 0) return false;
            JSObject res = RdmUpdaterPlugin.saveImageBytesToGallery(this, this, bytes, safeName, mimeType);
            final boolean toGallery = res.optBoolean("gallery", false);
            runOnUiThread(() -> Toast.makeText(
                MainActivity.this,
                toGallery ? "Player card saved to Gallery" : "Choose Photos / Gallery to save card",
                Toast.LENGTH_SHORT
            ).show());
            return true;
        } catch (Exception e) {
            runOnUiThread(() -> Toast.makeText(
                MainActivity.this,
                "Unable to save image: " + e.getMessage(),
                Toast.LENGTH_SHORT
            ).show());
            return false;
        }
    }

    public class RdmAndroidBridge {
        @JavascriptInterface
        public boolean saveImageToGallery(String dataUrl, String fileName) {
            return handleBase64Save(dataUrl, fileName);
        }
    }
}
