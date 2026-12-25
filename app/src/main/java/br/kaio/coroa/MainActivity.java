package br.kaio.coroa;

import android.accounts.AccountManager;
import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private static final int ESCOLHER_CONTA = 1;
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(100);
        // o WebView só carrega o arquivo local do jogo, então a ponte não fica exposta a sites
        web.addJavascriptInterface(new Ponte(), "Conta");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Seletor de contas Google do próprio Android: não pede senha nem permissões. */
    private class Ponte {
        @JavascriptInterface
        public void entrar() {
            runOnUiThread(() -> startActivityForResult(AccountManager.newChooseAccountIntent(
                    null, null, new String[]{"com.google"}, null, null, null, null), ESCOLHER_CONTA));
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != ESCOLHER_CONTA || result != RESULT_OK || data == null) return;
        String email = data.getStringExtra(AccountManager.KEY_ACCOUNT_NAME);
        if (email != null) web.evaluateJavascript("window.contaGoogle(" + JSONObject.quote(email) + ")", null);
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("save()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.voltar()", r -> { if (!"true".equals(r)) finish(); });
    }
}
