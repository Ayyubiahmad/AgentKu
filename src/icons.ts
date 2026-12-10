// Ikon vektor AgentKu — gaya "Gelap Modern" ala AgenKu (v2, disetujui user
// 2026-12-10): garis putih 1,8px ujung membulat + SATU aksen biru #5288c1 per
// ikon, tanpa ubin / gradasi / voxel / kertas / bayangan. Bentuk tiap ikon
// tetap dikenali; aksen biru ada di elemen paling ikoniknya (pola Dashboard:
// 4 kotak, satu diisi biru).
export type IconName =
  | "chat" | "dashboard" | "contacts" | "settings" | "phone" | "camera" | "attach"
  | "copy" | "select" | "recall" | "trash" | "broadcast" | "profile" | "network"
  | "theme" | "security" | "notifications" | "language" | "about" | "shortcut"
  | "agent" | "sync" | "plus" | "search" | "dots" | "back" | "close" | "check"
  | "image" | "file" | "video" | "audio" | "play" | "pause" | "speaker" | "micOff"
  | "phoneOff" | "clock" | "key" | "edit" | "globe" | "qr" | "download" | "upload"
  | "send" | "pin" | "mic" | "reaction" | "reply";

export type IconSetId = "a" | "b" | "c" | "normal";

const NORMAL_ICONS = new Set<IconName>(["send", "pin", "mic", "reaction", "reply"]);

// Semua tema kini memakai set yang sama ("b" = Gelap Modern); fungsi ini
// dipertahankan untuk kompatibilitas pemanggil lama.
export function iconSetForTheme(_theme: string): "a" | "b" | "c" {
  return "b";
}

function glyph(name: IconName, stroke: string, sw: number, cap: string): string {
  const s = `stroke="${stroke}" stroke-width="${sw}" stroke-linecap="${cap}" stroke-linejoin="${cap === "square" ? "miter" : "round"}" fill="none"`;
  const f = `fill="${stroke}" stroke="none"`;
  const b = `fill="#5288c1" stroke="none"`;
  const bs = `stroke="#5288c1" stroke-width="${sw}" stroke-linecap="${cap}" stroke-linejoin="round" fill="none"`;
  switch (name) {
    case "chat": return `<path ${s} d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-4.2 3.4v-3.4H6.5A2.5 2.5 0 0 1 4 13.5z"/><circle ${f} cx="8.4" cy="9.5" r="1.05"/><circle ${b} cx="12" cy="9.5" r="1.05"/><circle ${f} cx="15.6" cy="9.5" r="1.05"/>`;
    case "dashboard": return `<rect ${b} x="4" y="4" width="7" height="7" rx="2"/><rect ${s} x="13" y="4" width="7" height="7" rx="2"/><rect ${s} x="4" y="13" width="7" height="7" rx="2"/><rect ${s} x="13" y="13" width="7" height="7" rx="2"/>`;
    case "contacts": case "profile": return `<circle ${b} cx="12" cy="8" r="3.4"/><path ${s} d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>`;
    case "settings": return `<circle ${b} cx="12" cy="12" r="3.2"/><path ${s} d="M12 3.4v3M12 17.6v3M3.4 12h3M17.6 12h3M5.9 5.9l2.1 2.1M16 16l2.1 2.1M18.1 5.9L16 8M8 16l-2.1 2.1"/>`;
    case "phone": return `<path ${b} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>`;
    case "phoneOff": return `<path ${b} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/><path stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" d="M4 4l16 16"/>`;
    case "camera": return `<path ${s} d="M3 8a2 2 0 0 1 2-2h2.2L8.7 3.8a1 1 0 0 1 .8-.4h5a1 1 0 0 1 .8.4L16.8 6H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle ${b} cx="12" cy="13" r="3.4"/><circle ${f} cx="12" cy="13" r="1.2"/>`;
    case "image": return `<rect ${s} x="3.5" y="5" width="17" height="14" rx="3"/><circle ${b} cx="8.5" cy="10" r="1.8"/><path ${s} d="M3.5 17.5l5-5 3.5 3.5 3-3 5.5 5.5"/>`;
    case "attach": return `<path ${s} d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/><circle ${b} cx="15" cy="6.2" r="1.5"/>`;
    case "copy": return `<path ${s} d="M16 8V6.5A1.5 1.5 0 0 0 14.5 5h-8A1.5 1.5 0 0 0 5 6.5v8A1.5 1.5 0 0 0 6.5 16H8"/><rect ${b} x="12.5" y="12.5" width="5.5" height="5.5" rx="1.5"/><rect ${s} x="8" y="8" width="11" height="12" rx="2"/>`;
    case "select": return `<rect ${s} x="4.5" y="4.5" width="15" height="15" rx="3"/><path ${bs} d="M8.5 12.4l2.4 2.4 4.6-5.4"/>`;
    case "recall": return `<path ${s} d="M8.5 6.5L5 10l3.5 3.5M5 10h6.5a5 5 0 0 1 5 5v4"/><path ${bs} d="M8.5 6.5L5 10l3.5 3.5"/>`;
    case "trash": return `<path ${s} d="M4.5 6.5h15M9.5 6V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4A1.3 1.3 0 0 1 14.5 4.8V6M6.5 6.5l.8 12A1.7 1.7 0 0 0 9 20h6a1.7 1.7 0 0 0 1.7-1.5l.8-12M10 10.5v5M14 10.5v5"/><rect ${b} x="9" y="3.8" width="6" height="2.2" rx="1"/>`;
    case "broadcast": return `<path ${b} d="M4 10.5v3a1.5 1.5 0 0 0 1.5 1.5H8l6.5 4v-14L8 9H5.5A1.5 1.5 0 0 0 4 10.5z"/><path ${s} d="M17.5 9.5a4 4 0 0 1 0 5M20 7a7.5 7.5 0 0 1 0 10M7.5 15v3.2a1.3 1.3 0 0 0 2.6 0V16"/>`;
    case "network": case "globe": return `<circle ${s} cx="12" cy="12" r="8"/><path ${s} d="M4 12h16M12 4c2.2 2.2 3.2 5 3.2 8S14.2 17.8 12 20c-2.2-2.2-3.2-5-3.2-8S9.8 6.2 12 4z"/><circle ${b} cx="12" cy="12" r="2"/>`;
    case "theme": return `<circle ${s} cx="12" cy="12" r="8"/><circle ${f} cx="8.6" cy="10" r="1.2"/><circle ${b} cx="12" cy="7.6" r="1.2"/><circle ${f} cx="15.4" cy="10" r="1.2"/><path ${s} d="M12 20a2.6 2.6 0 0 1-2.6-2.6c0-1 .8-1.6 1.8-1.9 1.2-.4 2.8.1 3.7-.8"/>`;
    case "security": return `<path ${s} d="M12 3.5l6.5 2.3v5.4c0 4.3-2.7 7.5-6.5 9.3-3.8-1.8-6.5-5-6.5-9.3V5.8z"/><path ${bs} d="M9.3 12l2 2 3.6-3.8"/>`;
    case "notifications": return `<path ${s} d="M6 16.5h12M7 16.5V11a5 5 0 0 1 10 0v5.5M10 19a2.2 2.2 0 0 0 4 0M12 4.5V6"/><circle ${b} cx="12" cy="19.5" r="1.6"/>`;
    case "language": return `<path ${s} d="M4 5.5h9M8.5 3.5v2c0 3.4-1.7 6.3-4.5 8M6 8.5c1 2.3 2.9 4.2 5.4 5.4M13.5 20l3.7-8.5L21 20M14.7 17h4.6"/><circle ${b} cx="18.2" cy="16.5" r="1.4"/>`;
    case "about": return `<circle ${s} cx="12" cy="12" r="8.5"/><path ${s} d="M12 11v5.5"/><circle ${b} cx="12" cy="8" r="1.15"/>`;
    case "shortcut": return `<rect ${s} x="3" y="6.5" width="18" height="11" rx="2"/><path ${s} d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M6.5 13.8h.01M17.5 13.8h.01"/><rect ${b} x="9.5" y="13.2" width="5" height="1.8" rx="0.9"/>`;
    case "agent": return `<rect ${s} x="5" y="8" width="14" height="10" rx="3"/><path ${s} d="M12 8V4.8M12 4.8h.01"/><circle ${b} cx="9.2" cy="13" r="1.1"/><circle ${f} cx="14.8" cy="13" r="1.1"/><path ${s} d="M9.5 16.2h5"/>`;
    case "sync": return `<path ${s} d="M19 12a7 7 0 0 1-12 4.9M5 12a7 7 0 0 1 12-4.9"/><path ${bs} d="M17.5 3.8v3.7h-3.7"/><path ${s} d="M6.5 20.2v-3.7h3.7"/>`;
    case "plus": return `<path ${s} d="M12 6v12M6 12h12"/><circle ${b} cx="12" cy="12" r="3.2"/>`;
    case "search": return `<circle ${s} cx="11" cy="11" r="6.5"/><circle ${b} cx="11" cy="11" r="2.2"/><path ${s} d="M16 16l4.5 4.5"/>`;
    case "dots": return `<circle ${f} cx="12" cy="5" r="1.1"/><circle ${b} cx="12" cy="12" r="1.1"/><circle ${f} cx="12" cy="19" r="1.1"/>`;
    case "back": return `<path ${s} d="M15 5l-7 7 7 7"/><circle ${b} cx="8" cy="12" r="1.6"/>`;
    case "close": return `<path ${s} d="M6 6l12 12"/><path ${bs} d="M18 6L6 18"/>`;
    case "check": return `<path ${bs} d="M5 12.5l4.5 4.5L19 7.5"/>`;
    case "file": return `<path ${s} d="M7 3.5h6L18 8.5V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7 3.5z"/><path ${b} d="M13 3.5V9h5z"/>`;
    case "video": return `<rect ${s} x="2.5" y="6.5" width="13" height="11" rx="3"/><path ${b} d="M15.5 10.5l6-3.5v10l-6-3.5z"/>`;
    case "audio": return `<path ${s} d="M6 10v4M10 7.5v9M18 8.5v7"/><rect ${b} x="13" y="4.5" width="2" height="15" rx="1"/>`;
    case "play": return `<path ${b} d="M8 5.5v13l11-6.5z"/>`;
    case "pause": return `<rect ${b} x="7.5" y="5.5" width="3" height="13" rx="1.5"/><path ${s} d="M15.5 5.5v13"/>`;
    case "speaker": return `<path ${b} d="M4.5 10v4H8l5 4V6l-5 4z"/><path ${s} d="M16 9.5a3.8 3.8 0 0 1 0 5M18.4 7a7.4 7.4 0 0 1 0 10"/>`;
    case "micOff": return `<rect ${s} x="9" y="3.5" width="6" height="11" rx="3"/><path ${s} d="M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"/><path ${bs} d="M4.5 4.5l15 15"/>`;
    case "clock": return `<circle ${s} cx="12" cy="12" r="8.5"/><path ${s} d="M12 7.5V12l3.2 2"/><circle ${b} cx="12" cy="12" r="1.5"/>`;
    case "key": return `<circle ${b} cx="8" cy="15.5" r="4.2"/><path ${s} d="M11 12.5L20 3.5M16.5 7l2.5 2.5M13.8 9.7l2 2"/>`;
    case "edit": return `<path ${s} d="M5 19.5l1-3.8L16.8 4.9a2 2 0 0 1 2.8 0l.5.5a2 2 0 0 1 0 2.8L9.3 18.5z"/><path ${b} d="M5 19.5l1-3.8 3.8 1z"/><path ${s} d="M14.8 6.9l2.3 2.3"/>`;
    case "qr": return `<rect ${b} x="4" y="4" width="6" height="6" rx="1"/><path ${s} d="M14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM20 14v.01M14 20v.01M17 17h3v3h-3z"/>`;
    case "download": return `<path ${bs} d="M12 4v10M7.5 10.5L12 15l4.5-4.5"/><path ${s} d="M5 20h14"/>`;
    case "upload": return `<path ${bs} d="M12 14V4M7.5 8L12 3.5 16.5 8"/><path ${s} d="M5 20h14"/>`;
    // Kirim: pesawat kertas PUTIH (bukan biru) + garis biru di tengahnya.
    // Sebelumnya pesawatnya diisi biru (#5288c1) — sama dengan warna latar
    // tombol kirim (.send-btn, var(--accent)) — sehingga pesawatnya
    // tidak terlihat dan yang tersisa hanya garis putih diagonalnya,
    // yang di layar HP terlihat seperti pensil. Dengan isi putih,
    // pesawatnya jelas di atas tombol biru maupun di latar gelap.
    case "send": return `<path ${f} d="M22 2l-7 20-4-9-9-4z"/><path ${bs} d="M22 2L11 13"/>`;
    case "pin": return `<path ${s} d="M14.5 4.5l5 5M13 6l5 5-3.2 1-2.3 4.3-1.7-1.7L6.5 18.9l-2.4 1.6 1.6-2.4 4.3-4.3-1.7-1.7L12.6 9.8zM9 15l-4.5 4.5"/><circle ${b} cx="17" cy="7" r="2"/>`;
    case "mic": return `<rect ${s} x="9" y="2.5" width="6" height="11" rx="3"/><circle ${b} cx="12" cy="8" r="2"/><path ${s} d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>`;
    case "reaction": return `<circle ${s} cx="12" cy="12" r="8.5"/><path ${s} d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/><circle ${b} cx="9" cy="10" r="1.05"/><circle ${f} cx="15" cy="10" r="1.05"/>`;
    case "reply": return `<path ${s} d="M9 6L4.5 10.5 9 15M4.5 10.5H14a5 5 0 0 1 5 5V19"/><path ${b} d="M9 6L4.5 10.5 9 15z"/>`;
  }
}

// Ikon garis Modern Minimalis (sama di semua tema): garis putih 1,8px,
// satu aksen biru #5288c1 per ikon. Dipakai menu lampiran (currentColor).
export function iconNormal(name: IconName, cls = ""): string {
  return `<span class="nx-icon set-normal ${cls}" data-icon="${name}" data-icon-set="normal" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${glyph(name, "currentColor", 1.8, "round")}</svg></span>`;
}

export function icon(name: IconName, _theme: string, cls = ""): string {
  const set: IconSetId = NORMAL_ICONS.has(name) ? "normal" : "b";
  const inner = glyph(name, "#ffffff", 1.8, "round");
  return `<span class="nx-icon set-${set} ${cls}" data-icon="${name}" data-icon-set="${set}" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${inner}</svg></span>`;
}
