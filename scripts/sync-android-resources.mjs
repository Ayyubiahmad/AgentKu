import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const source = new URL("../src-tauri/icons/android/", import.meta.url);
const destination = new URL("../src-tauri/gen/android/app/src/main/res/", import.meta.url);
const configPath = new URL("../src-tauri/tauri.conf.json", import.meta.url);
const { productName } = JSON.parse(readFileSync(configPath, "utf8"));
const appLabel = productName.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

cpSync(source, destination, { recursive: true });
console.log("[sync-android-resources] salin src-tauri/icons/android/ -> gen/android res/ selesai");

// ---------------------------------------------------------------------------
// Bersihkan file ikon lama dari hasil salinan (bukan dari repo: file lama
// tidak bisa dihapus lewat API GitHub, jadi dibersihkan di sini supaya
// tidak ikut masuk APK).
// - Alias lama mahkota/gerbang/bulan/senja sudah tidak dipakai sejak v1.0.7.
// - Ikon dasar + alias baru hanya disediakan di xxxhdpi; Android otomatis
//   memakai (dan mengecilkan) xxxhdpi untuk densitas yang lebih rendah,
//   jadi file densitas lain dihapus supaya tidak ada ikon lama yang nyasar.
// - ic_launcher_monochrome.png dihapus: tidak ada lagi adaptive XML yang
//   memakainya (ikon chibi tidak punya varian monochrome).
// ---------------------------------------------------------------------------
const RETIRED_ICON_IDS = ["mahkota", "gerbang", "bulan", "senja"];
const DENSITIES = ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"];
const retiredFiles = [];
for (const d of DENSITIES) {
  for (const id of RETIRED_ICON_IDS) {
    retiredFiles.push(`mipmap-${d}/ic_launcher_${id}.png`);
    retiredFiles.push(`mipmap-${d}/ic_launcher_${id}_foreground.png`);
  }
  retiredFiles.push(`mipmap-${d}/ic_launcher_monochrome.png`);
  if (d !== "xxxhdpi") {
    retiredFiles.push(`mipmap-${d}/ic_launcher.png`);
    retiredFiles.push(`mipmap-${d}/ic_launcher_foreground.png`);
    retiredFiles.push(`mipmap-${d}/ic_launcher_round.png`);
  }
}
for (const id of RETIRED_ICON_IDS) {
  retiredFiles.push(`mipmap-anydpi-v26/ic_launcher_${id}.xml`);
}
let removedCount = 0;
for (const rel of retiredFiles) {
  try {
    rmSync(new URL(rel, destination), { force: true });
    removedCount++;
  } catch { /* abaikan */ }
}
console.log(`[sync-android-resources] bersih-bersih: ${removedCount} file ikon lama dihapus dari res/`);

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
//   com.ayyubi.agentku.IconChibi / IconLuno / IconBara / IconRimba
// lewat PackageManager.setComponentEnabledSetting().
// Komponen itu TIDAK ADA di AndroidManifest.xml yang dibuat Tauri
// (gen/android dibuat ulang di CI dan tidak ada di repo), sehingga
// setComponentEnabledSetting() melempar error dan ganti ikon selalu gagal.
//
// Perbaikan: tambahkan keempat <activity-alias> ke manifest hasil generate
// setiap kali build Android berjalan (script ini sudah dijalankan sebelum
// build lewat tauri.android.conf.json). Ikon default adalah Chibi, jadi
// alias Chibi yang aktif, tiga lainnya nonaktif. Intent-filter LAUNCHER
// dipindah dari MainActivity ke alias-alias itu, supaya launcher hanya
// menampilkan satu ikon (ikon alias yang aktif), bukan dua.
// Idempotent: kalau alias sudah ada di manifest, tidak ditambah lagi.
// (v1.0.7: alias lama Mahkota/Gerbang/Bulan/Senja diganti Chibi/Luno/Bara/
// Rimba; file PNG/XML lama dibersihkan dari res/ di atas.)
const manifestPath = new URL(
  "../src-tauri/gen/android/app/src/main/AndroidManifest.xml",
  import.meta.url,
);

const APP_ICON_ALIASES = [
  { id: "chibi", alias: "IconChibi", enabled: true },
  { id: "luno", alias: "IconLuno", enabled: false },
  { id: "bara", alias: "IconBara", enabled: false },
  { id: "rimba", alias: "IconRimba", enabled: false },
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
    console.log("[sync-android-resources] manifest: alias ikon + extractNativeLibs=false diterapkan");
  } else {
    console.log("[sync-android-resources] manifest: sudah sesuai, tidak ada perubahan");
  }
} else {
  console.log("[sync-android-resources] manifest tidak ditemukan, lewati patch manifest");
}
