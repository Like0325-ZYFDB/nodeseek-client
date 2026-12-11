#!/bin/bash
# 构建已签名的 APK：不依赖 Gradle
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/bundle.py
export JAVA_HOME="${JAVA_HOME_17:-/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home}"
export PATH="$JAVA_HOME/bin:$PATH"
SDK="${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}"
BT="$SDK/build-tools/35.0.0"
JAR="$SDK/platforms/android-35/android.jar"
OUT="$(mktemp -d)"
mkdir -p dist "$OUT/classes"
"$BT/aapt2" compile --dir android/res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/u.apk" -I "$JAR" --manifest android/AndroidManifest.xml -A android/assets "$OUT/res.zip"
find android/src -name '*.java' -print0 | xargs -0 javac -Xlint:-options -source 11 -target 11 -classpath "$JAR" -d "$OUT/classes"
find "$OUT/classes" -name '*.class' -print0 | xargs -0 "$BT/d8" --release --min-api 26 --lib "$JAR" --output "$OUT"
(cd "$OUT" && zip -q u.apk classes.dex)
"$BT/zipalign" -f 4 "$OUT/u.apk" "$OUT/a.apk"
# 签名密钥首次自动生成；后续更新必须用同一把，请备份 android/signing
KEYS=android/signing
mkdir -p "$KEYS"
chmod 700 "$KEYS"
if [ ! -f "$KEYS/release.jks" ]; then
  openssl rand -hex 24 > "$KEYS/pass"
  chmod 600 "$KEYS/pass"
  keytool -genkeypair -keystore "$KEYS/release.jks" -alias app -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=NodeSeek Client" -storepass:file "$KEYS/pass" -keypass:file "$KEYS/pass"
fi
"$BT/apksigner" sign --v4-signing-enabled false --ks "$KEYS/release.jks" --ks-key-alias app --ks-pass "file:$KEYS/pass" --out dist/NodeSeek-Android.apk "$OUT/a.apk"
"$BT/apksigner" verify --print-certs dist/NodeSeek-Android.apk | head -1
ls -lh dist/NodeSeek-Android.apk
