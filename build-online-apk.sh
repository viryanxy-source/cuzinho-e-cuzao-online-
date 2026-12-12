#!/usr/bin/env bash
# Gera o APK ONLINE do Cuzinho e Cuzão: um WebView que abre a URL pública
# do servidor hospedado (ex.: https://cuzinho-e-cuzao.onrender.com).
#
# Uso:
#   PUBLIC_URL="https://cuzinho-e-cuzao.onrender.com" \
#   KEYSTORE_PASS="<senha do keystore do APK v1.0/v1.1>" \
#   ./build-online-apk.sh
#
# Saída: ~/workspace/your_files/cuzinho-e-cuzao/cuzinho-e-cuzao-online.apk
# Pacote separado (com.mestre.cuzinhoecucao.online) para coexistir com o
# APK offline v1.1. versionCode 3, versionName 1.2-online.
# A assinatura usa o MESMO keystore do APK offline — sem a senha, o script
# para e não gera APK assinado (não inventa outra assinatura).
set -euo pipefail

: "${PUBLIC_URL:?Defina PUBLIC_URL, ex.: https://cuzinho-e-cuzao.onrender.com}"
: "${KEYSTORE_PASS:?Defina KEYSTORE_PASS (senha do keystore do APK v1.0/v1.1)}"
KEYSTORE="${KEYSTORE:-$HOME/workspace/apk-build/release.keystore}"
OUT_DIR="$HOME/workspace/your_files/cuzinho-e-cuzao"
OUT_APK="$OUT_DIR/cuzinho-e-cuzao-online.apk"

case "$PUBLIC_URL" in
  https://*) ;;
  *) echo "PUBLIC_URL precisa começar com https://" >&2; exit 1 ;;
esac

SDK="$HOME/workspace/apk-build/android-sdk"
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
JAVA_HOME="$HOME/workspace/apk-build/jdk-17.0.21.1+2"
export PATH="$JAVA_HOME/bin:$BT:$PATH"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/src/com/mestre/cuzinhoecucao/online" "$WORK/res" "$WORK/classes" "$WORK/dex"
cp -r "$HOME/workspace/apk-build/app/res/." "$WORK/res/"

cat > "$WORK/src/com/mestre/cuzinhoecucao/online/MainActivity.java" <<EOF
package com.mestre.cuzinhoecucao.online;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("$PUBLIC_URL/");
        setContentView(webView);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
EOF

cat > "$WORK/AndroidManifest.xml" <<EOF
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.mestre.cuzinhoecucao.online"
    android:versionCode="3"
    android:versionName="1.2-online">
    <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="34" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <application
        android:label="Cuzinho e Cuzão Online"
        android:icon="@mipmap/ic_launcher"
        android:hardwareAccelerated="true"
        android:theme="@android:style/Theme.Material.NoActionBar">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
EOF

cd "$WORK"
javac -cp "$ANDROID_JAR" -d classes src/com/mestre/cuzinhoecucao/online/MainActivity.java
d8 --output dex classes/com/mestre/cuzinhoecucao/online/MainActivity.class
aapt2 compile --dir res -o compiled-res.zip
aapt2 link -o app-unsigned.apk --manifest AndroidManifest.xml -I "$ANDROID_JAR" -R compiled-res.zip --auto-add-overlay
cp dex/classes.dex .
zip -q app-unsigned.apk classes.dex
zipalign -f -p 4 app-unsigned.apk app-aligned.apk
apksigner sign --ks "$KEYSTORE" --ks-pass "env:KEYSTORE_PASS" --key-pass "env:KEYSTORE_PASS" --out "$OUT_APK" app-aligned.apk
apksigner verify --verbose "$OUT_APK"
aapt2 dump badging "$OUT_APK" | head -5
ls -lh "$OUT_APK"

cat > "$OUT_DIR/COMO-INSTALAR-ONLINE.txt" <<EOF
Cuzinho e Cuzão — APK ONLINE (cada amigo com seu APK, sem navegador)
========================================================================

Servidor: $PUBLIC_URL

COMO INSTALAR (Android)
-------------------------
1. Baixe o arquivo cuzinho-e-cuzao-online.apk no celular.
2. Toque no arquivo para instalar. O celular vai avisar que é de
   "fonte desconhecida" — é normal, porque não veio da Play Store.
   Toque em "Permitir" / "Instalar mesmo assim".
3. Pronto: o ícone "Cuzinho e Cuzão Online" aparece na tela inicial.
   Ele abre o jogo direto no servidor, com internet.

COMO JOGAR COM OS AMIGOS
--------------------------
1. Um jogador cria a sala no aplicativo e recebe um código de 4 letras.
2. Os amigos abrem o mesmo aplicativo, entram com o código e o nome.
3. Cada um só vê as próprias cartas. O servidor guarda a sala e o placar.

IMPORTANTE
----------
- Este APK PRECISA de internet: sem conexão, o jogo não abre.
- Se o servidor estiver dormindo (plano gratuito), a primeira abertura
  pode demorar uns 30-60 segundos até ele acordar.
- O APK offline (cuzinho-e-cuzao.apk, v1.1) é outro aplicativo separado:
  ele joga contra bots, sem internet. Os dois podem ficar instalados
  ao mesmo tempo.
- Não atualiza sozinho: se o endereço do servidor mudar, é preciso
  baixar um APK novo.

Detalhes técnicos: pacote com.mestre.cuzinhoecucao.online, versão
1.2-online (código 3), Android 7.0 ou mais novo.
EOF
echo "OK: $OUT_APK"
