/* ==========================================================
   MA1101 UAS Hub — proteksi sisi klien
   - Kunci domain: hanya berjalan di rdn-ak.github.io
   - Blokir klik kanan, seleksi/salin, drag, cetak
   - Blokir shortcut DevTools / view-source / save
   - Deteksi DevTools terbuka (debugger timing)
   - Tolak dibuka di dalam iframe situs lain
   ========================================================== */
(function () {
  "use strict";

  var ALLOWED_HOSTS = ["rdn-ak.github.io"];
  // Hanya untuk uji coba lokal. HARUS false saat dipublikasikan.
  var ALLOW_LOCAL_PREVIEW = false;

  var host = (location.hostname || "").toLowerCase();
  var isLocal = location.protocol === "file:" || host === "localhost" || host === "127.0.0.1";
  var allowed = ALLOWED_HOSTS.indexOf(host) !== -1 || (ALLOW_LOCAL_PREVIEW && isLocal);
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }

  function lockdown(title, msg) {
    window.__MA_BLOCKED = true;
    // buang data yang sudah / akan dimuat
    ["ARSIP", "MATERI", "PREDIKSI", "KUIS", "KUIS_TOPIK", "TREN", "STRATEGI", "RUMUS_TABEL"].forEach(function (k) {
      try { Object.defineProperty(window, k, { configurable: false, get: function () { return []; }, set: function () {} }); } catch (e) {}
    });
    var paint = function () {
      document.title = "Akses ditolak";
      document.body.innerHTML =
        '<div id="guard" class="show"><div class="g-card"><div class="g-ico">🔒</div><h2>' + title + "</h2><p>" + msg + "</p></div></div>";
      document.body.style.cssText = "margin:0;background:#0F172A";
    };
    if (document.body) paint(); else document.addEventListener("DOMContentLoaded", paint);
  }

  if (!allowed) {
    lockdown("Akses ditolak", "Situs ini hanya dapat dibuka melalui <b style=\"color:#F59E0B\">rdn-ak.github.io</b>.");
    // sembunyikan semuanya sampai layar blokir terpasang
    document.documentElement.style.background = "#0F172A";
    var st = document.createElement("style");
    st.textContent = "body>*:not(#guard){display:none!important}";
    document.head.appendChild(st);
    return;
  }
  // terapkan tema lebih awal agar tidak berkedip
  try {
    var th = JSON.parse(localStorage.getItem("ma1101:theme") || "null");
    if (!th) th = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", th);
  } catch (e) {}

  if (framed) {
    try { window.top.location = window.self.location; } catch (e) {
      lockdown("Tidak bisa disematkan", "Buka situs ini langsung di tab peramban.");
      return;
    }
  }

  /* ---------- blokir interaksi ---------- */
  var isField = function (el) { return el && /^(INPUT|TEXTAREA)$/.test(el.tagName); };
  var stop = function (e) { e.preventDefault(); e.stopPropagation(); return false; };

  document.addEventListener("contextmenu", stop, true);
  document.addEventListener("dragstart", stop, true);
  document.addEventListener("selectstart", function (e) { if (!isField(e.target)) stop(e); }, true);
  ["copy", "cut"].forEach(function (t) {
    document.addEventListener(t, function (e) { if (!isField(e.target)) stop(e); }, true);
  });
  window.addEventListener("beforeprint", function () { document.documentElement.style.display = "none"; });
  window.addEventListener("afterprint", function () { document.documentElement.style.display = ""; });

  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var code = e.keyCode || e.which;
    var mod = e.ctrlKey || e.metaKey;
    var blocked =
      k === "f12" || code === 123 ||
      (mod && e.shiftKey && ["i", "j", "c", "k", "e", "m"].indexOf(k) !== -1) ||   // DevTools / console / inspect
      (e.metaKey && e.altKey && ["i", "j", "c", "u"].indexOf(k) !== -1) ||           // macOS
      (mod && ["u", "s", "p"].indexOf(k) !== -1) ||                                   // view-source, save, print
      (mod && k === "a" && !isField(e.target));                                       // select all
    if (blocked) return stop(e);
  }, true);

  /* ---------- deteksi DevTools ---------- */
  var flagged = false;
  function setFlag(on) {
    if (on === flagged || !document.body) return;
    flagged = on;
    document.body.classList.toggle("devtools-open", on);
    var g = document.getElementById("guard");
    if (g) g.classList.toggle("show", on);
  }
  setInterval(function () {
    var t = performance.now();
    // eslint-disable-next-line no-debugger
    debugger;
    setFlag(performance.now() - t > 120);
  }, 1000);

  // bersihkan console & beri peringatan
  try {
    console.log("%cBerhenti!", "color:#F59E0B;font-size:42px;font-weight:800");
    console.log("%cKonten situs ini dilindungi.", "color:#1E3A8A;font-size:16px");
  } catch (e) {}
})();
