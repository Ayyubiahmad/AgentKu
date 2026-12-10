import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const source = new URL("../src-tauri/icons/android/", import.meta.url);
const destination = new URL("../src-tauri/gen/android/app/src/main/res/", import.meta.url);
const configPath = new URL("../src-tauri/tauri.conf.json", import.meta.url);
const { productName } = JSON.parse(readFileSync(configPath, "utf8"));
const appLabel = productName.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

cpSync(source, destination, { recursive: true });

const stringsPath = new URL("values/strings.xml", destination);
const strings = readFileSync(stringsPath, "utf8");
const updatedStrings = strings.replace(
  /(<string name="(?:app_name|main_activity_title)">)[^<]*(<\/string>)/g,
  (_match, openingTag, closingTag) => `${openingTag}"${appLabel}"${closingTag}`,
);

if (updatedStrings !== strings) {
  writeFileSync(stringsPath, updatedStrings);
}

// ---------------------------------------------------------------------------
// Ubah Icon (Pengaturan > Tema): activity-alias untuk 4 pilihan ikon.
// ---------------------------------------------------------------------------
// Kode Kotlin (AccountSessionPlugin.kt, setAppIcon) mengganti ikon launcher
// dengan mengaktifkan/menonaktifkan komponen
//   com.ayyubi.agentku.IconMahkota / IconGerbang / IconBulan / IconSenja
// lewat PackageManager.setComponentEnabledSetting().
// Komponen itu TIDAK ADA di AndroidManifest.xml yang dibuat Tauri
// (gen/android dibuat ulang di CI dan tidak ada di repo), sehingga
// setComponentEnabledSetting() melempar error dan ganti ikon selalu gagal.
//
// Perbaikan: tambahkan keempat <activity-alias> ke manifest hasil generate
// setiap kali build Android berjalan (script ini sudah dijalankan sebelum
// build lewat tauri.android.conf.json). Ikon default adalah Gerbang, jadi
// alias Gerbang yang aktif, tiga lainnya nonaktif. Intent-filter LAUNCHER
// dipindah dari MainActivity ke alias-alias itu, supaya launcher hanya
// menampilkan satu ikon (ikon alias yang aktif), bukan dua.
// Idempotent: kalau alias sudah ada di manifest, tidak ditambah lagi.
const manifestPath = new URL(
  "../src-tauri/gen/android/app/src/main/AndroidManifest.xml",
  import.meta.url,
);

const APP_ICON_ALIASES = [
  { id: "mahkota", alias: "IconMahkota", enabled: false },
  { id: "gerbang", alias: "IconGerbang", enabled: true },
  { id: "bulan", alias: "IconBulan", enabled: false },
  { id: "senja", alias: "IconSenja", enabled: false },
];

function aliasXml({ id, alias, enabled }) {
  return (
    `    <activity-alias android:name=".${alias}" android:targetActivity=".MainActivity" ` +
    `android:exported="true" android:enabled="${enabled}" ` +
    `android:icon="@mipmap/ic_launcher_${id}" android:roundIcon="@mipmap/ic_launcher_${id}">\n` +
    `        <intent-filter>\n` +
    `            <action android:name="android.intent.action.MAIN" />\n` +
    `            <category android:name="android.intent.category.LAUNCHER" />\n` +
    `        </intent-filter>\n` +
    `    </activity-alias>\n`
  );
}

if (existsSync(manifestPath)) {
  let manifest = readFileSync(manifestPath, "utf8");
  const original = manifest;

  // 1. Hapus intent-filter LAUNCHER dari MainActivity (tetap pertahankan
  //    intent-filter lain seperti deep link). Cari blok <activity ...>
  //    yang mengandung android:name=".MainActivity".
  manifest = manifest.replace(
    /(<activity[^>]*android:name="\.MainActivity"[^>]*>)([\s\S]*?)(<\/activity>)/,
    (_match, openTag, body, closeTag) => {
      const cleanedBody = body.replace(
        /<intent-filter>[\s\S]*?android\.intent\.category\.LAUNCHER[\s\S]*?<\/intent-filter>/,
        "",
      );
      return openTag + cleanedBody + closeTag;
    },
  );

  // 2. Tambahkan activity-alias sebelum </application>, kalau belum ada.
  if (!manifest.includes("activity-alias")) {
    const aliases = APP_ICON_ALIASES.map(aliasXml).join("");
    manifest = manifest.replace(
      /<\/application>/,
      `${aliases}</application>`,
    );
  }

  // 3. v1.0.5 — extractNativeLibs="false": file .so tetap terkompresi di
  // dalam APK dan dimuat langsung dari APK, jadi ukuran terpasang di HP
  // tidak dobel (APK + .so hasil ekstrak). Idempotent: kalau atribut
  // sudah ada, tidak ditambah lagi.
  manifest = manifest.replace(
    /(<application\b[^>]*?)(>)/,
    (_match, openTag, closeTag) =>
      /android:extractNativeLibs=/.test(openTag)
        ? _match
        : `${openTag} android:extractNativeLibs="false"${closeTag}`,
  );

  if (manifest !== original) {
    writeFileSync(manifestPath, manifest);
  }
}
