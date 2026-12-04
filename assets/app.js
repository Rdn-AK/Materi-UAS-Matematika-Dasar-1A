/* ==========================================================
   MA1101 UAS Hub — aplikasi utama (SPA berbasis hash)
   ========================================================== */
(function () {
  "use strict";
  if (window.__MA_BLOCKED) return;

  /* ---------- util ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ma1101:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("ma1101:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KX = {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false,
    strict: "ignore"
  };
  function math(el) {
    if (!el) return;
    if (window.renderMathInElement) { try { window.renderMathInElement(el, KX); } catch (e) { console.warn(e); } }
    else mathQueue.push(el);
  }
  const mathQueue = [];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const stripTags = (() => { const d = document.createElement("div"); return (html) => { d.innerHTML = html; return d.textContent || ""; }; })();
  const cssVar = (n) => getComputedStyle(document.body).getPropertyValue(n).trim();

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>'
  };

  /* ---------- data ---------- */
  const MATERI = window.MATERI || [];
  const ARSIP = window.ARSIP || [];
  const PREDIKSI = window.PREDIKSI || [];
  const KUIS = window.KUIS || [];
  const KUIS_TOPIK = window.KUIS_TOPIK || {};
  const TREN = window.TREN || [];
  const STRATEGI = window.STRATEGI || { cek: [] };
  const RUMUS_TABEL = window.RUMUS_TABEL || [];

  const ITEM = new Map(); // key -> item
  function registerSet(prefix, set) {
    set.parts.forEach((p, pi) => p.items.forEach((it) => ITEM.set(`${prefix}${set.id}-${pi}-${it.n}`, it)));
  }
  ARSIP.forEach((s) => registerSet("", s));
  PREDIKSI.forEach((s) => registerSet("pr-", s));
  const countItems = (sets) => sets.reduce((a, s) => a + s.parts.reduce((b, p) => b + p.items.length, 0), 0);
  const TOTAL_ARSIP = countItems(ARSIP);

  /* ---------- state ---------- */
  let marks = new Set(store.get("marks", []));
  let opened = new Set(store.get("opened", []));
  let checks = new Set(store.get("checks", []));
  let pendingFocus = null;

  /* ==========================================================
     VIEWS
     ========================================================== */
  const main = $("#app");

  function pageHead(eyebrow, title, lead) {
    return `<header class="page-head"><span class="eyebrow reveal">${eyebrow}</span><h1 class="h1 reveal" style="--d:80ms">${title}</h1>${lead ? `<p class="lead reveal" style="--d:160ms">${lead}</p>` : ""}</header>`;
  }

  /* ----- HOME ----- */
  function viewHome() {
    const words = ["Taklukkan", "UAS", '<span class="grad">Kalkulus</span>', '<span class="grad">IB</span>', "dengan", "tenang."];
    const top = TREN.filter((t) => t[3] >= 5).slice(0, 6);
    const featured = MATERI.slice(0, 18);
    return `
    <div class="wrap">
      <section class="hero">
        <div>
          <span class="eyebrow">MA1101 · Matematika IB · UAS</span>
          <h1>${words.map((w, i) => `<span class="word" style="animation-delay:${120 + i * 90}ms">${w}</span>`).join(" ")}</h1>
          <p class="lead reveal" style="--d:500ms">Rangkuman 18 bab lengkap dengan asal-usul rumus, ${TOTAL_ARSIP} soal UAS 2013–2025 beserta pembahasan langkah demi langkah, 2 paket prediksi 2027, dan kuis interaktif.</p>
          <div class="hero-cta reveal" style="--d:650ms">
            <a href="#/kuis" class="btn btn-amber pulse-ring">${ICON.bolt} Mulai Kuis ${ICON.arrow}</a>
            <a href="#/materi" class="btn btn-navy">Pelajari Materi ${ICON.arrow}</a>
          </div>
          <div class="chip-row reveal" style="--d:780ms">
            <span class="chip"><i></i>Integral &amp; TDK</span>
            <span class="chip"><i style="background:var(--navy)"></i>Luas &amp; Volume</span>
            <span class="chip"><i style="background:var(--amber)"></i>Fungsi Transenden</span>
            <span class="chip"><i style="background:#64748B"></i>Persamaan Diferensial</span>
          </div>
        </div>
        <div class="hero-card reveal" style="--d:300ms" id="heroCard">
          <span class="floaty f1">\\(\\displaystyle\\int_0^4 f(x)\\,dx\\)</span>
          <span class="floaty f2">\\(\\displaystyle\\lim_{n\\to\\infty}\\sum f(x_i)\\Delta x\\)</span>
          <div class="hc-top">
            <div><div class="hc-title">Jumlah Riemann interaktif</div><div class="hc-sub">\\(f(x)=1+2x-\\tfrac12x^2\\) pada \\([0,4]\\)</div></div>
            <div class="seg" id="rmMethod"><button data-m="L">Kiri</button><button data-m="M" class="on">Tengah</button><button data-m="R">Kanan</button><button data-m="T">Trapesium</button></div>
          </div>
          <canvas id="riemann" width="640" height="480" aria-label="Visualisasi jumlah Riemann"></canvas>
          <div class="hc-foot">
            <label for="rmN">\\(n\\) =</label><input type="range" id="rmN" min="1" max="40" value="6">
            <span class="hc-val" id="rmNv">6</span>
          </div>
          <div class="hc-foot"><span class="hc-val" id="rmApprox">Hampiran ≈ 0</span><span class="hc-val" style="background:var(--amber-50);color:#B45309">Eksak = 28/3 ≈ 9,3333</span><span class="hc-val" id="rmErr" style="background:var(--surface-2);color:var(--muted)">Galat 0</span></div>
        </div>
      </section>

      <section class="stats">
        ${[[MATERI.length, "Bab materi"], [TOTAL_ARSIP, "Soal arsip + pembahasan"], [KUIS.length, "Soal kuis"], [ARSIP.length, "Set ujian 2013–2025"]]
          .map((s, i) => `<div class="stat reveal" style="--d:${i * 90}ms"><b data-count="${s[0]}">0</b><span>${s[1]}</span></div>`).join("")}
      </section>

      <section class="section">
        <span class="eyebrow reveal">Alur belajar</span>
        <h2 class="h2 reveal">Empat langkah menuju UAS</h2>
        <div class="flow" style="margin-top:16px">
          ${["Pahami materi + asal rumus", "Latih soal arsip", "Simulasi paket prediksi", "Uji diri lewat kuis"].map((t, i) => `<div class="flow-step reveal-left" style="--d:${i * 120}ms"><em>${i + 1}</em>${t}</div>${i < 3 ? '<span class="flow-arrow reveal" style="--d:' + (i * 120 + 60) + 'ms">→</span>' : ""}`).join("")}
        </div>
        <div class="callout reveal">Setiap soal arsip ditulis dengan format <b>Diketahui → Ditanya → Jawab → Jadi</b>. Kesalahan di kunci jawaban lama sudah ditandai dengan catatan <b style="color:var(--red)">Koreksi</b>.</div>
      </section>

      ${top.length ? `<section class="section">
        <span class="eyebrow reveal">Prediksi UAS 2027</span>
        <h2 class="h2 reveal">Topik yang hampir pasti keluar</h2>
        <div class="grid grid-3" style="margin-top:18px">
          ${top.map((t, i) => `<a href="#/prediksi" class="card link reveal" style="--d:${i * 70}ms"><span class="glow"></span><span class="arrow">${ICON.arrow}</span><span class="badge-new">${esc(t[1])}</span><h3 style="margin-top:12px">${t[0]}</h3><p>${t[2]}</p></a>`).join("")}
        </div></section>` : ""}

      <section class="section">
        <div class="year-head"><div><span class="eyebrow reveal">Rangkuman materi</span><h2 class="h2 reveal">Semua bab, satu tempat</h2></div><a href="#/rumus" class="btn btn-ghost btn-sm reveal">Tabel rumus ringkas ${ICON.arrow}</a></div>
        <div class="grid grid-3" style="margin-top:18px">${featured.map(chapterCard).join("")}</div>
      </section>
    </div>`;
  }

  function chapterCard(c, i) {
    return `<a href="#/materi/${c.id}" class="card link reveal" style="--d:${(i % 6) * 60}ms"><span class="glow"></span><span class="arrow">${ICON.arrow}</span>
      <div class="ch-ico">${c.icon || c.no}</div><span class="ch-no">BAB ${c.no}</span><h3>${c.title}</h3><p>${c.sub || ""}</p></a>`;
  }

  /* ----- MATERI ----- */
  function viewMateriList() {
    return `<div class="wrap">${pageHead("Rangkuman materi", `${MATERI.length} bab, <span class="grad">dari dasar sampai PD</span>`, "Setiap bab berisi rumus inti, asal-usul rumus (bisa dibuka-tutup), contoh soal dari UAS, dan kesalahan yang sering terjadi.")}
      <div class="legend reveal"><span><i style="background:var(--teal)"></i>Rumus</span><span><i style="background:#64748B"></i>Asal-usul rumus</span><span><i style="background:var(--navy)"></i>Contoh soal</span><span><i style="background:var(--red)"></i>Kesalahan umum</span></div>
      <div class="toolbar" style="margin-top:20px"><div class="input-wrap reveal">${ICON.search}<input class="input" id="matFilter" placeholder="Cari bab… (mis. volume, hiperbolik, Simpson)" autocomplete="off"></div><a href="#/rumus" class="btn btn-ghost reveal">Tabel rumus ringkas ${ICON.arrow}</a></div>
      <div class="grid grid-3" id="matGrid">${MATERI.map(chapterCard).join("")}</div>
      <p class="empty" id="matEmpty" hidden>Bab tidak ditemukan.</p>
    </div>`;
  }
  function bindMateriList() {
    const inp = $("#matFilter");
    const cards = $$("#matGrid .card");
    inp.addEventListener("input", () => {
      const q = inp.value.toLowerCase().trim();
      let n = 0;
      cards.forEach((c, i) => {
        const ch = MATERI[i];
        const hay = (ch.title + " " + ch.sub + " " + ch.sections.map((s) => s.h).join(" ")).toLowerCase();
        const show = !q || hay.includes(q);
        c.hidden = !show; if (show) n++;
      });
      $("#matEmpty").hidden = n > 0;
    });
  }

  const BOX_LABEL = { rumus: "Rumus", asal: "Dari mana rumus ini?", contoh: "Contoh soal", salah: "Kesalahan umum" };
  function blockHTML(b) {
    if (b.t === "p") return `<div class="box p reveal">${b.html}</div>`;
    if (b.t === "table") return `<div class="tbl-wrap reveal">${b.html}</div>`;
    if (b.t === "asal") {
      return `<div class="box asal reveal"><button class="collapser" aria-expanded="false">${ICON.right}${BOX_LABEL.asal}</button><div class="collapse"><div>${b.html}</div></div></div>`;
    }
    return `<div class="box ${b.t} reveal"><div class="tag">${BOX_LABEL[b.t] || ""}</div><div>${b.html}</div></div>`;
  }

  function viewChapter(id) {
    const idx = MATERI.findIndex((c) => c.id === id);
    if (idx < 0) return viewMateriList();
    const c = MATERI[idx], prev = MATERI[idx - 1], next = MATERI[idx + 1];
    return `<div class="wrap" style="padding-top:28px">
      <div class="chapter-layout">
        <nav class="toc"><h4>Daftar bab</h4>${MATERI.map((m) => `<a href="#/materi/${m.id}" class="${m.id === id ? "on" : ""}"><span>${m.no}</span><b>${m.title}</b></a>`).join("")}</nav>
        <article>
          <a href="#/materi" class="btn btn-ghost btn-sm reveal" style="margin-bottom:16px">${ICON.back} Semua bab</a>
          <div class="ch-hero reveal" data-sym="${esc(c.icon || "∫")}"><span class="ch-no">BAB ${c.no} DARI ${MATERI.length}</span><h2>${c.title}</h2><p>${c.sub || ""}</p></div>
          ${c.intro ? `<div class="callout reveal" style="margin-top:0">${c.intro}</div>` : ""}
          <div class="scroller reveal" style="margin-top:16px">${c.sections.map((s, i) => `<a class="pill" href="javascript:void 0" data-jump="sec-${i}">${s.h}</a>`).join("")}</div>
          ${c.sections.map((s, i) => `<section class="sec" id="sec-${i}"><h3 class="reveal">${s.h}</h3>${s.b.map(blockHTML).join("")}</section>`).join("")}
          <div class="ch-nav">
            ${prev ? `<a href="#/materi/${prev.id}" class="btn btn-ghost">${ICON.back} ${prev.title}</a>` : "<span></span>"}
            ${next ? `<a href="#/materi/${next.id}" class="btn btn-navy">${next.title} ${ICON.arrow}</a>` : `<a href="#/kuis" class="btn btn-amber">Uji diri: Mulai Kuis ${ICON.arrow}</a>`}
          </div>
        </article>
      </div></div>`;
  }
  function bindChapter() {
    $$(".collapser", main).forEach((b) => b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open);
      b.nextElementSibling.classList.toggle("open", open);
    }));
    $$("[data-jump]", main).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.jump);
      if (el) scrollToEl(el);
    }));
    const on = $(".toc a.on");
    if (on) on.scrollIntoView({ block: "center" });
    window.scrollTo(0, 0);
  }

  /* ----- RUMUS ----- */
  function viewRumus() {
    return `<div class="wrap">${pageHead("Tabel rumus ringkas", `Semua rumus <span class="grad">dalam satu layar</span>`, "Cocok untuk dibaca 15 menit sebelum ujian. Ketik untuk menyaring topik.")}
      <div class="toolbar"><div class="input-wrap reveal">${ICON.search}<input class="input" id="rmFilter" placeholder="Saring topik… (mis. kerja, cosh, Simpson)" autocomplete="off"></div></div>
      <div class="grid" id="rmGrid">${RUMUS_TABEL.map((r, i) => `<div class="card rumus-card reveal" style="--d:${(i % 8) * 50}ms"><h4>${r[0]}</h4><div class="rm">${r[1]}</div></div>`).join("")}</div>
    </div>`;
  }
  function bindRumus() {
    const inp = $("#rmFilter"), cards = $$("#rmGrid .card");
    inp.addEventListener("input", () => {
      const q = inp.value.toLowerCase().trim();
      cards.forEach((c, i) => { c.hidden = q && !(RUMUS_TABEL[i][0] + " " + RUMUS_TABEL[i][1]).toLowerCase().includes(q); });
    });
  }

  /* ----- PROBLEM COMPONENT ----- */
  function probHTML(it, key, i) {
    return `<article class="prob reveal" style="--d:${Math.min(i, 6) * 50}ms" id="p-${key}" data-key="${key}">
      <div class="prob-q"><span class="prob-no">${it.n}</span><div class="prob-text">${it.q}</div></div>
      <div class="prob-actions">
        <button class="reveal-btn" data-act="sol">${ICON.chev}<span>Lihat pembahasan</span></button>
        <button class="mark-btn ${marks.has(key) ? "on" : ""}" data-act="mark">${ICON.star}<span>${marks.has(key) ? "Ditandai" : "Tandai"}</span></button>
        ${opened.has(key) ? '<span class="kbd-hint" style="align-self:center">✓ sudah dibaca</span>' : ""}
      </div>
      <div class="sol"><div><div class="sol-in"></div></div></div>
    </article>`;
  }
  function solHTML(it) {
    return `<div class="dtj d"><b class="l">Diketahui</b>${it.d}</div>
      <div class="dtj t"><b class="l">Ditanya</b>${it.t}</div>
      <div class="dtj j"><b class="l">Jawab</b><div>${it.j}</div></div>
      <div class="jadi">${it.a}</div>
      ${it.k ? `<div class="koreksi"><b>Koreksi:</b> ${it.k}</div>` : ""}
      ${it.jb ? `<div class="jebakan"><b>Jebakan:</b> ${it.jb}</div>` : ""}
      ${it.graph ? `<figure class="graph-box"><canvas data-graph="${it.graph}" width="800" height="450"></canvas><figcaption>${GRAPH_CAP[it.graph] || ""}</figcaption></figure>` : ""}`;
  }
  function toggleProb(art, force) {
    const it = ITEM.get(art.dataset.key);
    const solIn = $(".sol-in", art);
    const open = force != null ? force : !art.classList.contains("open");
    if (open && !solIn.dataset.ready) {
      solIn.innerHTML = solHTML(it);
      math(solIn);
      solIn.dataset.ready = "1";
      void solIn.offsetHeight;
    }
    art.classList.toggle("open", open);
    $(".reveal-btn span", art).textContent = open ? "Tutup pembahasan" : "Lihat pembahasan";
    if (open) {
      const key = art.dataset.key;
      if (!opened.has(key)) { opened.add(key); store.set("opened", [...opened]); }
      $$("canvas[data-graph]", art).forEach((cv) => setTimeout(() => drawGraph(cv, cv.dataset.graph, true), 250));
    }
  }
  function bindProbs(root) {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const art = btn.closest(".prob");
      if (!art) return;
      if (btn.dataset.act === "sol") toggleProb(art);
      if (btn.dataset.act === "mark") {
        const k = art.dataset.key;
        if (marks.has(k)) marks.delete(k); else marks.add(k);
        store.set("marks", [...marks]);
        const on = marks.has(k);
        btn.classList.toggle("on", on);
        $("span", btn).textContent = on ? "Ditandai" : "Tandai";
        toast(on ? "★ Soal ditandai untuk diulang" : "Tanda dihapus");
        updateMarkCount();
      }
    });
  }
  function setHTML(set, prefix) {
    return set.parts.map((p, pi) => `<div class="part" data-part="${pi}"><div class="part-title reveal">${p.name}</div>
      ${p.items.map((it, i) => probHTML(it, `${prefix}${set.id}-${pi}-${it.n}`, i)).join("")}</div>`).join("");
  }

  /* ----- ARSIP ----- */
  function yearPills(active) {
    return `<div class="scroller reveal" id="yearPills">
      <a class="pill ${!active ? "on" : ""}" href="#/arsip">Semua</a>
      <a class="pill ${active === "tandai" ? "on" : ""}" href="#/arsip/tandai">★ Ditandai <span class="n" id="markCount">${marks.size}</span></a>
      ${ARSIP.map((s) => `<a class="pill ${active === s.id ? "on" : ""}" href="#/arsip/${s.id}">${shortTitle(s)}</a>`).join("")}
    </div>`;
  }
  function shortTitle(s) { return s.title.replace(/^UAS\s*/, "").replace(/\s*\(.*\)$/, ""); }
  function updateMarkCount() { const m = $("#markCount"); if (m) m.textContent = marks.size; }

  function viewArsip(id) {
    const head = pageHead("Arsip soal & pembahasan", `UAS <span class="grad">2013 – 2025</span>`, `${TOTAL_ARSIP} soal dari ${ARSIP.length} set ujian, mockup, dan latihan. Pembahasan disusun langkah demi langkah.`);
    if (!id) {
      return `<div class="wrap">${head}${yearPills()}
        <div class="grid grid-3" style="margin-top:14px">${ARSIP.map((s, i) => {
          const n = s.parts.reduce((a, p) => a + p.items.length, 0);
          const done = s.parts.reduce((a, p, pi) => a + p.items.filter((it) => opened.has(`${s.id}-${pi}-${it.n}`)).length, 0);
          return `<a href="#/arsip/${s.id}" class="card link reveal" style="--d:${(i % 6) * 60}ms"><span class="glow"></span><span class="arrow">${ICON.arrow}</span>
            <div class="ch-ico" style="font-family:inherit;font-size:1rem">${esc(shortTitle(s)).slice(0, 4)}</div><h3>${s.title}</h3><p>${s.info || ""}</p>
            <div class="q-progress" style="margin:14px 0 4px;height:6px"><i style="width:${(done / n) * 100}%"></i></div><span class="kbd-hint">${done}/${n} pembahasan dibaca</span></a>`;
        }).join("")}</div></div>`;
    }
    if (id === "tandai") {
      const keys = [...marks].filter((k) => ITEM.has(k) && !k.startsWith("pr-"));
      return `<div class="wrap">${head}${yearPills("tandai")}
        ${keys.length ? keys.map((k, i) => {
          const set = ARSIP.find((s) => k.startsWith(s.id + "-"));
          return `<div class="kbd-hint" style="margin-top:18px">${set ? set.title : ""}</div>${probHTML(ITEM.get(k), k, i)}`;
        }).join("") : `<div class="empty reveal">Belum ada soal yang ditandai. Tekan <b>★ Tandai</b> pada soal yang ingin kamu ulang.</div>`}</div>`;
    }
    const set = ARSIP.find((s) => s.id === id);
    if (!set) return viewArsip();
    const i = ARSIP.indexOf(set), prev = ARSIP[i - 1], next = ARSIP[i + 1];
    return `<div class="wrap">${head}${yearPills(id)}
      <div class="year-head" style="margin-top:18px"><div><h2 class="h2 reveal">${set.title}</h2><p class="year-info reveal">${set.info || ""}</p></div>
        <div class="toolbar" style="margin:0"><button class="btn btn-ghost btn-sm reveal" id="openAll">Buka semua</button><button class="btn btn-ghost btn-sm reveal" id="closeAll">Tutup semua</button></div></div>
      <div class="toolbar"><div class="input-wrap reveal">${ICON.search}<input class="input" id="probFilter" placeholder="Saring soal di set ini… (mis. volume, ln, A3)" autocomplete="off"></div></div>
      <div id="probs">${setHTML(set, "")}</div>
      <div class="ch-nav">
        ${prev ? `<a href="#/arsip/${prev.id}" class="btn btn-ghost">${ICON.back} ${shortTitle(prev)}</a>` : "<span></span>"}
        ${next ? `<a href="#/arsip/${next.id}" class="btn btn-navy">${shortTitle(next)} ${ICON.arrow}</a>` : `<a href="#/prediksi" class="btn btn-amber">Lanjut ke Prediksi ${ICON.arrow}</a>`}
      </div></div>`;
  }
  function bindArsip() {
    bindProbs(main);
    const act = $("#yearPills .pill.on");
    if (act) act.scrollIntoView({ inline: "center", block: "nearest" });
    const oa = $("#openAll"), ca = $("#closeAll");
    if (oa) oa.addEventListener("click", () => $$(".prob", main).forEach((p, i) => setTimeout(() => toggleProb(p, true), i * 40)));
    if (ca) ca.addEventListener("click", () => $$(".prob", main).forEach((p) => toggleProb(p, false)));
    const f = $("#probFilter");
    if (f) f.addEventListener("input", () => {
      const q = f.value.toLowerCase().trim();
      $$(".prob", main).forEach((p) => {
        const it = ITEM.get(p.dataset.key);
        p.hidden = q && !(it.n + " " + stripTags(it.q) + " " + stripTags(it.a)).toLowerCase().includes(q);
      });
      $$(".part", main).forEach((pt) => { pt.hidden = !$$(".prob", pt).some((p) => !p.hidden); });
    });
  }

  /* ----- PREDIKSI ----- */
  const exam = { end: 0, left: 120 * 60 * 1000, running: false, tick: null, hide: true };
  function fmt(ms) { const s = Math.max(0, Math.round(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`; }
  function examLeft() { return exam.running ? exam.end - Date.now() : exam.left; }

  function viewPrediksi(id) {
    if (id) {
      const set = PREDIKSI.find((s) => s.id === id);
      if (set) {
        return `<div class="wrap" style="padding-top:28px">
          <a href="#/prediksi" class="btn btn-ghost btn-sm reveal">${ICON.back} Kembali ke prediksi</a>
          <div class="ch-hero reveal" style="margin-top:16px" data-sym="✎"><span class="ch-no">SIMULASI UAS 2027</span><h2>${set.title}</h2><p>${set.info || ""}</p></div>
          <div class="exam-bar">
            <span class="timer" id="timer">${fmt(examLeft())}</span>
            <button class="btn btn-navy btn-sm" id="tStart">${exam.running ? ICON.pause + " Jeda" : ICON.play + " Mulai"}</button>
            <button class="btn btn-ghost btn-sm" id="tReset">${ICON.reset} Ulang</button>
            <label class="toggle" style="margin-left:auto"><input type="checkbox" id="examMode" ${exam.hide ? "checked" : ""}><i></i>Mode ujian (sembunyikan pembahasan)</label>
          </div>
          <div id="probs" class="${exam.hide ? "exam-on" : ""}">${setHTML(set, "pr-")}</div>
        </div>`;
      }
    }
    const strat = STRATEGI;
    return `<div class="wrap">${pageHead("Prediksi UAS 2027", `Pola 13 tahun, <span class="grad">dua paket simulasi</span>`, "Disusun dari frekuensi kemunculan topik di UAS 2013–2025. Kerjakan paket dalam 120 menit dengan pengatur waktu, lalu cocokkan dengan pembahasan.")}
      <section class="card reveal" style="padding:clamp(16px,3vw,26px)">
        <h2 class="h2" style="font-size:1.3rem">Tren topik</h2>
        <p class="kbd-hint" style="margin:0 0 6px">Panjang batang = tingkat kemungkinan keluar.</p>
        ${TREN.map((t, i) => `<div class="trend-row"><div class="trend-name">${t[0]}<small>${esc(t[1])}</small></div>
          <div><div class="trend-bar ${t[3] >= 5 ? "hot" : ""}"><i data-w="${t[3] >= 5 ? 92 - (i % 4) * 3 : 70 - (i % 4) * 4}" style="--d:${i * 70}ms"></i></div><div class="trend-form">${t[2]}</div></div>
          <span class="trend-tag t${t[3]}">${t[3] >= 5 ? "Sangat tinggi" : "Tinggi"}</span></div>`).join("")}
      </section>
      <section class="section">
        <span class="eyebrow reveal">Simulasi ujian</span><h2 class="h2 reveal">Pilih paket</h2>
        <div class="grid grid-2" style="margin-top:16px">${PREDIKSI.map((s, i) => `<a href="#/prediksi/${s.id}" class="card link reveal" style="--d:${i * 100}ms;padding:26px"><span class="glow"></span><span class="arrow">${ICON.arrow}</span>
          <div class="ch-ico" style="background:var(--amber-100);color:#B45309;font-family:inherit">${i + 1}</div><h3>${s.title}</h3><p>${s.info || ""}</p>
          <p style="margin-top:10px"><span class="chip">${s.parts.reduce((a, p) => a + p.items.length, 0)} soal</span> <span class="chip">⏱ 120 menit</span></p></a>`).join("")}</div>
      </section>
      <section class="section split">
        <div>
          <span class="eyebrow reveal">Strategi</span><h2 class="h2 reveal">Checklist H-1</h2>
          <div style="display:flex;gap:18px;align-items:center;margin:14px 0 16px" class="reveal">
            <div class="ring"><svg viewBox="0 0 120 120"><defs><linearGradient id="ringGrad" x1="0" x2="1"><stop offset="0" stop-color="#0D9488"/><stop offset="1" stop-color="#F59E0B"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="ringFg" cx="60" cy="60" r="50" stroke-dasharray="314.16" stroke-dashoffset="314.16"/></svg><b id="ringTxt">0%</b></div>
            <p class="kbd-hint" style="margin:0">Centang materi yang sudah kamu kuasai. Progres tersimpan di perangkat ini.</p>
          </div>
          <ul class="check-list">${(strat.cek || []).map((c, i) => `<li class="check-item reveal ${checks.has(i) ? "done" : ""}" style="--d:${i * 40}ms" data-i="${i}"><span class="check-box">${ICON.check}</span><span class="ci-text">${c}</span></li>`).join("")}</ul>
        </div>
        <div>
          <span class="eyebrow reveal">Manajemen waktu</span><h2 class="h2 reveal">Saat ujian</h2>
          <div class="box contoh reveal"><div class="tag">Waktu</div><div>${strat.waktu || ""}</div></div>
          <div class="box salah reveal"><div class="tag">Hindari</div><div>${strat.kesalahan || ""}</div></div>
          <a href="#/kuis" class="btn btn-amber reveal" style="margin-top:12px">${ICON.bolt} Mulai Kuis</a>
        </div>
      </section></div>`;
  }
  function bindPrediksi(id) {
    if (id && PREDIKSI.some((s) => s.id === id)) {
      bindProbs(main);
      const timerEl = $("#timer"), st = $("#tStart");
      const paint = () => {
        const l = examLeft();
        timerEl.textContent = fmt(l);
        timerEl.classList.toggle("warn", exam.running && l < 15 * 60 * 1000);
        if (exam.running && l <= 0) { exam.running = false; exam.left = 0; clearInterval(exam.tick); toast("⏰ Waktu habis! Saatnya mencocokkan jawaban."); $("#examMode").checked = false; $("#probs").classList.remove("exam-on"); exam.hide = false; st.innerHTML = ICON.play + " Mulai"; }
      };
      clearInterval(exam.tick);
      if (exam.running) exam.tick = setInterval(paint, 500);
      st.addEventListener("click", () => {
        if (exam.running) { exam.left = examLeft(); exam.running = false; clearInterval(exam.tick); st.innerHTML = ICON.play + " Lanjut"; }
        else { if (exam.left <= 0) exam.left = 120 * 60 * 1000; exam.end = Date.now() + exam.left; exam.running = true; exam.tick = setInterval(paint, 500); st.innerHTML = ICON.pause + " Jeda"; toast("Ujian dimulai. Semangat! ✍️"); }
        paint();
      });
      $("#tReset").addEventListener("click", () => { exam.running = false; clearInterval(exam.tick); exam.left = 120 * 60 * 1000; st.innerHTML = ICON.play + " Mulai"; paint(); });
      $("#examMode").addEventListener("change", (e) => { exam.hide = e.target.checked; $("#probs").classList.toggle("exam-on", exam.hide); if (exam.hide) $$(".prob.open", main).forEach((p) => toggleProb(p, false)); });
      return;
    }
    const ring = () => {
      const n = (STRATEGI.cek || []).length || 1, p = checks.size / n;
      const fg = $("#ringFg"); if (fg) fg.style.strokeDashoffset = 314.16 * (1 - p);
      const t = $("#ringTxt"); if (t) t.textContent = Math.round(p * 100) + "%";
    };
    setTimeout(ring, 400);
    $$(".check-item", main).forEach((li) => li.addEventListener("click", () => {
      const i = +li.dataset.i;
      if (checks.has(i)) checks.delete(i); else checks.add(i);
      li.classList.toggle("done", checks.has(i));
      store.set("checks", [...checks]); ring();
      if (checks.size === (STRATEGI.cek || []).length) { confetti(); toast("Semua siap! 🎉"); }
    }));
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.style.width = en.target.dataset.w + "%"; io.unobserve(en.target); } }), { threshold: .3 });
    $$(".trend-bar i", main).forEach((b) => io.observe(b));
  }

  /* ----- KUIS ----- */
  const quiz = { phase: "setup", topics: new Set(), count: 10, list: [], i: 0, answers: [], streak: 0, best: 0 };
  function topicCounts() { const m = {}; KUIS.forEach((q) => (m[q.topic] = (m[q.topic] || 0) + 1)); return m; }
  function viewKuis() {
    return `<div class="wrap">${quiz.phase === "setup" ? pageHead("Kuis interaktif", `Uji pemahamanmu, <span class="grad">raih skor terbaik</span>`, `${KUIS.length} soal pilihan ganda dari UAS 2013–2025. Urutan soal dan opsi diacak setiap kali bermain.`) : '<div style="height:28px"></div>'}
      <div class="quiz-shell" id="quiz"></div></div>`;
  }
  function renderQuiz() {
    const box = $("#quiz");
    if (!box) return;
    if (quiz.phase === "setup") {
      const tc = topicCounts();
      const best = store.get("best", null);
      box.innerHTML = `<div class="q-card quiz-setup reveal">
        <div><h2 class="h2" style="font-size:1.25rem">1. Pilih topik</h2><p class="kbd-hint" style="margin:0 0 10px">Kosongkan pilihan untuk semua topik.</p>
          <div class="toolbar" style="margin:0" id="topicPills"><button class="pill ${quiz.topics.size ? "" : "on"}" data-t="">Semua topik <span class="n">${KUIS.length}</span></button>
          ${Object.keys(KUIS_TOPIK).filter((k) => tc[k]).map((k) => `<button class="pill ${quiz.topics.has(k) ? "on" : ""}" data-t="${k}">${KUIS_TOPIK[k]} <span class="n">${tc[k]}</span></button>`).join("")}</div></div>
        <div><h2 class="h2" style="font-size:1.25rem">2. Jumlah soal</h2>
          <div class="seg" id="countSeg">${[5, 10, 20, 0].map((c) => `<button data-c="${c}" class="${quiz.count === c ? "on" : ""}">${c || "Semua"}</button>`).join("")}</div></div>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
          <button class="btn btn-amber pulse-ring" id="qStart">${ICON.bolt} Mulai Kuis ${ICON.arrow}</button>
          ${best ? `<span class="kbd-hint">Skor terbaik: <b>${best.score}/${best.total}</b></span>` : ""}
          <span class="kbd-hint">Tips: tekan 1–4 untuk menjawab, Enter untuk lanjut.</span>
        </div></div>`;
      $("#topicPills").addEventListener("click", (e) => {
        const b = e.target.closest(".pill"); if (!b) return;
        const t = b.dataset.t;
        if (!t) quiz.topics.clear(); else if (quiz.topics.has(t)) quiz.topics.delete(t); else quiz.topics.add(t);
        $$("#topicPills .pill").forEach((p) => p.classList.toggle("on", p.dataset.t ? quiz.topics.has(p.dataset.t) : quiz.topics.size === 0));
      });
      $("#countSeg").addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        quiz.count = +b.dataset.c;
        $$("#countSeg button").forEach((x) => x.classList.toggle("on", x === b));
      });
      $("#qStart").addEventListener("click", () => startQuiz());
    } else if (quiz.phase === "play") {
      const q = quiz.list[quiz.i];
      const ans = quiz.answers[quiz.i];
      box.innerHTML = `<div class="q-card enter">
        <div class="q-meta"><span class="q-badge">${KUIS_TOPIK[q.topic] || q.topic}</span><span class="q-src">${q.src} · Soal ${quiz.i + 1}/${quiz.list.length}</span></div>
        <div class="q-progress"><i style="width:${(quiz.i / quiz.list.length) * 100}%"></i></div>
        <div class="q-text">${q.q}</div>
        <div class="q-opts">${q.opts.map((o, j) => `<button class="q-opt" data-j="${j}"><span class="key">${"ABCD"[j]}</span><span>${o.t}</span></button>`).join("")}</div>
        <div id="qExplain"></div>
        <div class="q-foot"><span class="streak" id="streak">${quiz.streak >= 2 ? "🔥 " + quiz.streak + " beruntun" : ""}</span>
          <div style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" id="qQuit">Keluar</button><button class="btn btn-navy btn-sm" id="qNext" ${ans == null ? "disabled style=\"opacity:.5\"" : ""}>${quiz.i === quiz.list.length - 1 ? "Lihat hasil" : "Lanjut"} ${ICON.arrow}</button></div></div>
      </div>`;
      math(box);
      requestAnimationFrame(() => { const bar = $(".q-progress i", box); if (bar) bar.style.width = ((quiz.i + (ans != null ? 1 : 0)) / quiz.list.length) * 100 + "%"; });
      $(".q-opts", box).addEventListener("click", (e) => { const b = e.target.closest(".q-opt"); if (b) answer(+b.dataset.j); });
      $("#qNext").addEventListener("click", nextQ);
      $("#qQuit").addEventListener("click", () => { quiz.phase = "setup"; route(); });
      if (ans != null) paintAnswer(ans, false);
    } else {
      const total = quiz.list.length;
      const score = quiz.answers.filter((a, i) => quiz.list[i].opts[a] && quiz.list[i].opts[a].ok).length;
      const pct = Math.round((score / total) * 100);
      const best = store.get("best", null);
      if (!best || score / total > best.score / best.total) store.set("best", { score, total });
      const msg = pct >= 85 ? "Luar biasa! Kamu siap UAS. 🏆" : pct >= 70 ? "Bagus! Tinggal sedikit lagi. 💪" : pct >= 50 ? "Lumayan, ulangi bab yang masih salah. 📚" : "Tetap semangat, pelajari pembahasannya ya. 🌱";
      box.innerHTML = `<div class="q-card result enter">
        <div class="ring" style="margin:0 auto 14px;width:150px;height:150px"><svg viewBox="0 0 120 120"><defs><linearGradient id="ringGrad" x1="0" x2="1"><stop offset="0" stop-color="#0D9488"/><stop offset="1" stop-color="#F59E0B"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="resRing" cx="60" cy="60" r="50" stroke-dasharray="314.16" stroke-dashoffset="314.16"/></svg><b><span data-count="${pct}">0</span>%</b></div>
        <div class="big">${score}<span style="color:var(--soft);font-size:.45em">/${total}</span></div>
        <p class="lead" style="margin:10px auto 20px">${msg}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-amber" id="qAgain">${ICON.bolt} Main lagi</button>
          ${score < total ? '<button class="btn btn-navy" id="qWrong">Ulangi yang salah</button>' : ""}
          <button class="btn btn-ghost" id="qSetup">Ganti topik</button>
        </div></div>
        <h2 class="h2 reveal" style="font-size:1.2rem;margin-top:28px">Tinjauan jawaban</h2>
        ${quiz.list.map((q, i) => { const a = quiz.answers[i]; const ok = q.opts[a] && q.opts[a].ok; const right = q.opts.find((o) => o.ok);
          return `<div class="review-item reveal ${ok ? "ok" : "no"}"><div class="q-meta" style="margin-bottom:6px"><span class="q-badge">${i + 1}. ${KUIS_TOPIK[q.topic] || ""}</span><span class="q-src">${ok ? "✓ Benar" : "✗ Salah"}</span></div>
            <div>${q.q}</div><div style="margin-top:8px">${ok ? "" : `Jawabanmu: ${q.opts[a] ? q.opts[a].t : "—"}<br>`}<b style="color:#B45309">Kunci:</b> ${right.t}</div><div class="kbd-hint" style="margin-top:6px;font-size:.88rem">${q.e}</div></div>`; }).join("")}`;
      math(box); observeReveal(box); countUp(box);
      setTimeout(() => { const r = $("#resRing"); if (r) r.style.strokeDashoffset = 314.16 * (1 - pct / 100); }, 200);
      if (pct >= 70) setTimeout(confetti, 350);
      $("#qAgain").addEventListener("click", () => startQuiz());
      $("#qSetup").addEventListener("click", () => { quiz.phase = "setup"; route(); });
      const w = $("#qWrong"); if (w) w.addEventListener("click", () => startQuiz(quiz.list.filter((q, i) => !(q.opts[quiz.answers[i]] || {}).ok).map((q) => q.src_)));
    }
    observeReveal(box);
  }
  function startQuiz(pool) {
    let src = pool || KUIS.filter((q) => !quiz.topics.size || quiz.topics.has(q.topic));
    if (!src.length) { toast("Tidak ada soal untuk topik ini"); return; }
    src = shuffle(src);
    if (!pool && quiz.count) src = src.slice(0, quiz.count);
    quiz.list = src.map((q) => ({ topic: q.topic, src: q.src, q: q.q, e: q.e, src_: q, opts: shuffle(q.o.map((t, j) => ({ t, ok: j === (q.a || 0) }))) }));
    quiz.i = 0; quiz.answers = []; quiz.streak = 0; quiz.phase = "play";
    if (location.hash !== "#/kuis") location.hash = "#/kuis"; else { renderQuiz(); window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); }
  }
  function answer(j) {
    if (quiz.answers[quiz.i] != null) return;
    quiz.answers[quiz.i] = j;
    const ok = quiz.list[quiz.i].opts[j].ok;
    quiz.streak = ok ? quiz.streak + 1 : 0;
    paintAnswer(j, true);
  }
  function paintAnswer(j, fresh) {
    const box = $("#quiz"), q = quiz.list[quiz.i];
    $$(".q-opt", box).forEach((b, k) => {
      b.disabled = true;
      if (q.opts[k].ok) b.classList.add("correct");
      else if (k === j) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    const ok = q.opts[j].ok;
    const ex = $("#qExplain");
    ex.innerHTML = `<div class="q-explain"><b>${ok ? "✓ Benar!" : "✗ Kurang tepat."}</b> ${q.e}</div>`;
    math(ex);
    const nx = $("#qNext"); nx.disabled = false; nx.style.opacity = 1;
    const bar = $(".q-progress i", box); if (bar) bar.style.width = ((quiz.i + 1) / quiz.list.length) * 100 + "%";
    const s = $("#streak"); if (s) s.textContent = quiz.streak >= 2 ? "🔥 " + quiz.streak + " beruntun" : "";
    if (fresh && ok && quiz.streak >= 3 && quiz.streak % 3 === 0) toast(`🔥 ${quiz.streak} jawaban benar beruntun!`);
    if (fresh) setTimeout(() => ex.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" }), 120);
  }
  function nextQ() {
    if (quiz.answers[quiz.i] == null) return;
    if (quiz.i < quiz.list.length - 1) { quiz.i++; renderQuiz(); }
    else { quiz.phase = "result"; renderQuiz(); }
    const top = $("#quiz").getBoundingClientRect().top + scrollY - 90;
    if (scrollY > top) window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ==========================================================
     GRAPHS (canvas)
     ========================================================== */
  const GRAPH_CAP = {
    paket2b1: "Daerah R di antara garis y = x (amber) dan parabola y = x² − 2x (navy), 0 ≤ x ≤ 3.",
    kopi: "Suhu kopi T(t) = 25 + 65·(7/13)^(t/10). Garis putus-putus: suhu ruangan 25°C."
  };
  function setupCanvas(cv) {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(10, r.width), hgt = Math.max(10, r.height);
    cv.width = Math.round(w * dpr); cv.height = Math.round(hgt * dpr);
    const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h: hgt };
  }
  function axes(ctx, X, Y, x0, x1, y0, y1, w, h, stepX, stepY, lab) {
    const grid = cssVar("--line"), txt = cssVar("--soft");
    ctx.lineWidth = 1; ctx.strokeStyle = grid; ctx.fillStyle = txt; ctx.font = "11px Plus Jakarta Sans, system-ui, sans-serif";
    for (let x = Math.ceil(x0 / stepX) * stepX; x <= x1; x += stepX) { ctx.beginPath(); ctx.moveTo(X(x), 0); ctx.lineTo(X(x), h); ctx.stroke(); if (Math.abs(x) > 1e-9) ctx.fillText(+x.toFixed(2), X(x) + 3, Math.min(h - 4, Math.max(12, Y(0) + 13))); }
    for (let y = Math.ceil(y0 / stepY) * stepY; y <= y1; y += stepY) { ctx.beginPath(); ctx.moveTo(0, Y(y)); ctx.lineTo(w, Y(y)); ctx.stroke(); if (Math.abs(y) > 1e-9) ctx.fillText(+y.toFixed(2), Math.max(3, X(0) + 4), Y(y) - 3); }
    ctx.strokeStyle = cssVar("--text"); ctx.globalAlpha = .55; ctx.lineWidth = 1.4;
    if (y0 <= 0 && y1 >= 0) { ctx.beginPath(); ctx.moveTo(0, Y(0)); ctx.lineTo(w, Y(0)); ctx.stroke(); }
    if (x0 <= 0 && x1 >= 0) { ctx.beginPath(); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); ctx.stroke(); }
    ctx.globalAlpha = 1;
    if (lab) { ctx.fillStyle = txt; ctx.font = "600 12px Plus Jakarta Sans, system-ui, sans-serif"; ctx.fillText(lab[0], w - 18, Y(Math.max(y0, 0)) - 6 > 10 ? Y(Math.max(y0, 0)) - 6 : 14); ctx.fillText(lab[1], X(Math.max(x0, 0)) + 6, 14); }
  }
  function curve(ctx, X, Y, f, a, b, p, color, width, dash) {
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = width || 2.6; ctx.setLineDash(dash || []); ctx.lineJoin = "round"; ctx.lineCap = "round";
    const N = 160, end = a + (b - a) * p;
    for (let i = 0; i <= N; i++) { const x = a + (end - a) * (i / N); const y = f(x); i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); }
    ctx.stroke(); ctx.setLineDash([]);
  }
  function dot(ctx, x, y, c, label) {
    ctx.beginPath(); ctx.fillStyle = c; ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = cssVar("--surface"); ctx.stroke();
    if (label) { ctx.fillStyle = cssVar("--text"); ctx.font = "700 12px Plus Jakarta Sans, system-ui, sans-serif"; ctx.fillText(label, x + 8, y - 8); }
  }
  function drawGraph(cv, key, animate) {
    if (!cv.isConnected) return;
    const start = performance.now(), dur = animate && !reduceMotion ? 1100 : 0;
    const frame = (now) => {
      const p = dur ? Math.min(1, (now - start) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
      const { ctx, w, h } = setupCanvas(cv);
      ctx.clearRect(0, 0, w, h);
      const pad = 16;
      if (key === "paket2b1") {
        const x0 = -0.6, x1 = 3.7, y0 = -1.6, y1 = 4.2;
        const X = (x) => pad + ((x - x0) / (x1 - x0)) * (w - 2 * pad), Y = (y) => h - pad - ((y - y0) / (y1 - y0)) * (h - 2 * pad);
        axes(ctx, X, Y, x0, x1, y0, y1, w, h, 1, 1, ["x", "y"]);
        const f = (x) => x * x - 2 * x, g = (x) => x;
        ctx.beginPath(); const N = 80, end = 3 * e;
        for (let i = 0; i <= N; i++) { const x = (end * i) / N; i ? ctx.lineTo(X(x), Y(g(x))) : ctx.moveTo(X(x), Y(g(x))); }
        for (let i = N; i >= 0; i--) { const x = (end * i) / N; ctx.lineTo(X(x), Y(f(x))); }
        ctx.closePath(); ctx.fillStyle = "rgba(13,148,136,.22)"; ctx.fill();
        curve(ctx, X, Y, f, -0.4, 3.45, e, document.documentElement.dataset.theme === "dark" ? "#60A5FA" : "#1E3A8A", 2.8);
        curve(ctx, X, Y, g, -0.5, 3.6, e, "#F59E0B", 2.8);
        if (p === 1) { dot(ctx, X(0), Y(0), "#0D9488", "(0,0)"); dot(ctx, X(3), Y(3), "#0D9488", "(3,3)");
          ctx.fillStyle = "#0D9488"; ctx.font = "800 15px Plus Jakarta Sans, system-ui, sans-serif"; ctx.fillText("R", X(1.45), Y(0.9)); }
      } else if (key === "kopi") {
        const x0 = -3, x1 = 62, y0 = 15, y1 = 98;
        const X = (x) => pad + 16 + ((x - x0) / (x1 - x0)) * (w - 2 * pad - 16), Y = (y) => h - pad - ((y - y0) / (y1 - y0)) * (h - 2 * pad);
        axes(ctx, X, Y, x0, x1, y0, y1, w, h, 10, 10, ["t", "T"]);
        const T = (t) => 25 + 65 * Math.pow(7 / 13, t / 10);
        curve(ctx, X, Y, () => 25, 0, 60, 1, cssVar("--soft"), 1.6, [6, 6]);
        curve(ctx, X, Y, T, 0, 60, e, "#0D9488", 3);
        if (p === 1) { dot(ctx, X(0), Y(90), "#1E3A8A", "(0, 90°C)"); dot(ctx, X(10), Y(60), "#F59E0B", "(10, 60°C)"); dot(ctx, X(23.7), Y(40), "#F59E0B", "(23,7; 40°C)"); }
      }
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ----- hero Riemann ----- */
  const rm = { n: 6, m: "M", cur: [], raf: 0 };
  function riemann() {
    const cv = $("#riemann"); if (!cv) return;
    const f = (x) => 1 + 2 * x - 0.5 * x * x;
    const a = 0, b = 4, exact = 28 / 3;
    const target = [];
    const dx = (b - a) / rm.n;
    let sum = 0;
    for (let i = 0; i < rm.n; i++) {
      const xl = a + i * dx, xr = xl + dx;
      let hL, hR;
      if (rm.m === "T") { hL = f(xl); hR = f(xr); sum += ((hL + hR) / 2) * dx; }
      else { const xs = rm.m === "L" ? xl : rm.m === "R" ? xr : (xl + xr) / 2; hL = hR = f(xs); sum += hL * dx; }
      target.push([hL, hR]);
    }
    $("#rmApprox").textContent = "Hampiran ≈ " + sum.toFixed(4).replace(".", ",");
    $("#rmErr").textContent = "Galat " + Math.abs(exact - sum).toFixed(4).replace(".", ",");
    $("#rmNv").textContent = rm.n;
    const from = target.map((t, i) => rm.cur[i] || [0, 0]);
    const start = performance.now(), dur = reduceMotion ? 0 : 520;
    cancelAnimationFrame(rm.raf);
    const frame = (now) => {
      if (!cv.isConnected) return;
      const p = dur ? Math.min(1, (now - start) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
      rm.cur = target.map((t, i) => [from[i][0] + (t[0] - from[i][0]) * e, from[i][1] + (t[1] - from[i][1]) * e]);
      const { ctx, w, h } = setupCanvas(cv);
      ctx.clearRect(0, 0, w, h);
      const pad = 22, x0 = -0.3, x1 = 4.4, y0 = -0.4, y1 = 3.6;
      const X = (x) => pad + ((x - x0) / (x1 - x0)) * (w - 2 * pad), Y = (y) => h - pad - ((y - y0) / (y1 - y0)) * (h - 2 * pad);
      axes(ctx, X, Y, x0, x1, y0, y1, w, h, 1, 1, ["x", "y"]);
      rm.cur.forEach((hh, i) => {
        const xl = a + i * dx, xr = xl + dx;
        ctx.beginPath(); ctx.moveTo(X(xl), Y(0)); ctx.lineTo(X(xl), Y(hh[0])); ctx.lineTo(X(xr), Y(hh[1])); ctx.lineTo(X(xr), Y(0)); ctx.closePath();
        const gr = ctx.createLinearGradient(0, Y(3), 0, Y(0)); gr.addColorStop(0, "rgba(13,148,136,.55)"); gr.addColorStop(1, "rgba(30,58,138,.35)");
        ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = "rgba(13,148,136,.9)"; ctx.lineWidth = 1.2; ctx.stroke();
      });
      curve(ctx, X, Y, f, -0.15, 4.25, 1, "#F59E0B", 3);
      if (p < 1) rm.raf = requestAnimationFrame(frame);
    };
    rm.raf = requestAnimationFrame(frame);
  }
  function bindHome() {
    const n = $("#rmN");
    if (!n) return;
    const upd = () => { rm.n = +n.value; n.style.setProperty("--p", ((rm.n - 1) / 39) * 100 + "%"); riemann(); };
    n.addEventListener("input", upd);
    $("#rmMethod").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      rm.m = b.dataset.m; $$("#rmMethod button").forEach((x) => x.classList.toggle("on", x === b)); riemann();
    });
    rm.cur = [];
    upd();
    // tilt
    const card = $("#heroCard");
    if (card && matchMedia("(hover:hover)").matches && !reduceMotion) {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    }
  }

  /* ==========================================================
     EFFECTS
     ========================================================== */
  let revealIO;
  function observeReveal(root) {
    if (!revealIO) revealIO = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); } }), { threshold: .08, rootMargin: "0px 0px -30px 0px" });
    $$(".reveal:not(.in), .reveal-left:not(.in)", root).forEach((el) => revealIO.observe(el));
  }
  function countUp(root) {
    $$("[data-count]", root).forEach((el) => {
      const to = +el.dataset.count, dur = reduceMotion ? 0 : 1400, st = performance.now();
      const io = new IntersectionObserver((ents) => {
        if (!ents[0].isIntersecting) return; io.disconnect();
        const f = (now) => { const p = dur ? Math.min(1, (now - st2) / dur) : 1; el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); };
        const st2 = performance.now(); requestAnimationFrame(f);
      });
      io.observe(el); void st;
    });
  }
  function toast(msg) {
    let t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function confetti() {
    if (reduceMotion) return;
    const cv = $("#confetti"), ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const cols = ["#1E3A8A", "#0D9488", "#F59E0B", "#0F172A", "#38BDF8"];
    const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 3, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3, s: Math.random() < .5 }));
    const st = performance.now();
    const f = (now) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      P.forEach((p) => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; if (p.s) ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); else { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.5, 0, 7); ctx.fill(); } ctx.restore(); });
      if (now - st < 3200) requestAnimationFrame(f); else ctx.clearRect(0, 0, cv.width, cv.height);
    };
    requestAnimationFrame(f);
  }
  function scrollToEl(el) {
    const y = el.getBoundingClientRect().top + scrollY - 90;
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ==========================================================
     SEARCH
     ========================================================== */
  let INDEX = null;
  function buildIndex() {
    INDEX = [];
    MATERI.forEach((c) => c.sections.forEach((s, i) => INDEX.push({ type: `Materi · Bab ${c.no}`, title: `${c.title} — ${s.h}`, text: stripTags(s.b.map((b) => b.html).join(" ")), href: `#/materi/${c.id}`, focus: `sec-${i}` })));
    RUMUS_TABEL.forEach((r) => INDEX.push({ type: "Tabel rumus", title: r[0], text: stripTags(r[1]), href: "#/rumus" }));
    ARSIP.forEach((s) => s.parts.forEach((p, pi) => p.items.forEach((it) => INDEX.push({ type: s.title, title: `${p.name} · ${it.n}`, text: stripTags(it.q), href: `#/arsip/${s.id}`, focus: `p-${s.id}-${pi}-${it.n}` }))));
    PREDIKSI.forEach((s) => s.parts.forEach((p, pi) => p.items.forEach((it) => INDEX.push({ type: s.title, title: `${p.name} · ${it.n}`, text: stripTags(it.q), href: `#/prediksi/${s.id}`, focus: `p-pr-${s.id}-${pi}-${it.n}` }))));
    INDEX.forEach((e) => (e.hay = (e.type + " " + e.title + " " + e.text).toLowerCase()));
  }
  let sel = 0, results = [];
  function openSearch() {
    if (!INDEX) buildIndex();
    const m = $("#searchModal"); m.classList.add("show");
    const inp = $("#searchInput"); inp.value = ""; doSearch(""); setTimeout(() => inp.focus(), 30);
  }
  function closeSearch() { $("#searchModal").classList.remove("show"); }
  function doSearch(q) {
    const box = $("#searchResults");
    q = q.toLowerCase().trim();
    if (!q) { box.innerHTML = `<div class="res-empty">Ketik kata kunci: <i>volume cincin</i>, <i>cosh</i>, <i>2019</i>, <i>Simpson</i>, <i>kerja tangki</i>…</div>`; results = []; return; }
    const toks = q.split(/\s+/);
    results = INDEX.filter((e) => toks.every((t) => e.hay.includes(t))).slice(0, 40);
    sel = 0;
    box.innerHTML = results.length ? results.map((r, i) => `<a class="res ${i === 0 ? "sel" : ""}" data-i="${i}"><small>${esc(r.type)}</small><b>${r.title}</b><div>${esc(r.text.slice(0, 220))}</div></a>`).join("") : `<div class="res-empty">Tidak ada hasil untuk “${esc(q)}”.</div>`;
    math(box);
  }
  function goResult(i) {
    const r = results[i]; if (!r) return;
    closeSearch();
    pendingFocus = r.focus || null;
    if (location.hash === r.href) route(); else location.hash = r.href;
  }
  function bindSearch() {
    $("#searchBtn").addEventListener("click", openSearch);
    $("#searchModal").addEventListener("click", (e) => { if (e.target.id === "searchModal") closeSearch(); const r = e.target.closest(".res"); if (r) goResult(+r.dataset.i); });
    const inp = $("#searchInput");
    let t; inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => doSearch(inp.value), 120); });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); sel = Math.max(0, Math.min(results.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1)));
        $$("#searchResults .res").forEach((r, i) => r.classList.toggle("sel", i === sel));
        const s = $("#searchResults .res.sel"); if (s) s.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") goResult(sel);
    });
    document.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); openSearch(); }
      else if (e.key === "Escape") closeSearch();
      else if (!typing && quiz.phase === "play" && $("#quiz")) {
        const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
        const k = e.key.toLowerCase();
        if (k in map && quiz.answers[quiz.i] == null) answer(map[k]);
        else if (e.key === "Enter") nextQ();
      }
    });
  }

  /* ==========================================================
     ROUTER
     ========================================================== */
  const TITLES = { "": "Beranda", materi: "Materi", rumus: "Tabel Rumus", arsip: "Arsip Soal", prediksi: "Prediksi 2027", kuis: "Kuis" };
  let firstRender = true;
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const page = TITLES.hasOwnProperty(parts[0]) ? parts[0] : "";
    const arg = parts[1];
    const render = () => {
      let html = "", bind = () => {};
      switch (page) {
        case "materi": html = arg ? viewChapter(arg) : viewMateriList(); bind = arg ? bindChapter : bindMateriList; break;
        case "rumus": html = viewRumus(); bind = bindRumus; break;
        case "arsip": html = viewArsip(arg); bind = bindArsip; break;
        case "prediksi": html = viewPrediksi(arg); bind = () => bindPrediksi(arg); break;
        case "kuis": if (quiz.phase === "result" && !arg) {} html = viewKuis(); bind = renderQuiz; break;
        default: html = viewHome(); bind = bindHome;
      }
      main.classList.remove("leaving", "view");
      main.innerHTML = html;
      void main.offsetWidth;
      main.classList.add("view");
      math(main);
      bind();
      observeReveal(main);
      countUp(main);
      document.title = `${TITLES[page]}${arg && page === "materi" ? " · " + ((MATERI.find((m) => m.id === arg) || {}).title || "").replace(/\\\(|\\\)/g, "") : ""} — MA1101 UAS Hub`;
      setActiveNav(page);
      if (pendingFocus) {
        const el = document.getElementById(pendingFocus);
        pendingFocus = null;
        if (el) {
          $$(".reveal", main).forEach((r) => r.classList.add("in"));
          setTimeout(() => { scrollToEl(el); if (el.classList.contains("prob")) { const ex = $("#probs.exam-on"); if (!ex) toggleProb(el, true); el.animate([{ boxShadow: "0 0 0 0 rgba(245,158,11,.8)" }, { boxShadow: "0 0 0 14px rgba(245,158,11,0)" }], { duration: 1200, iterations: 2 }); } }, 120);
        }
      } else if (page !== "materi" || !arg) window.scrollTo(0, 0);
    };
    if (firstRender || reduceMotion) { firstRender = false; render(); }
    else { main.classList.add("leaving"); setTimeout(render, 200); }
  }
  function setActiveNav(page) {
    const key = page === "rumus" ? "materi" : page;
    $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
    movePill();
  }
  function movePill() {
    const pill = $(".nav-pill"), act = $(".nav-links .nav-link.active");
    if (!pill) return;
    if (!act) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1; pill.style.left = act.offsetLeft + "px"; pill.style.width = act.offsetWidth + "px";
  }

  /* ==========================================================
     GLOBAL BINDINGS
     ========================================================== */
  function initTheme() {
    const saved = store.get("theme", null);
    const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    $("#themeBtn").addEventListener("click", () => {
      const nd = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nd; store.set("theme", nd);
      // redraw canvases with new colors
      if ($("#riemann")) { rm.cur = []; riemann(); }
      $$("canvas[data-graph]").forEach((c) => drawGraph(c, c.dataset.graph, false));
    });
  }
  function init() {
    initTheme();
    bindSearch();
    window.addEventListener("hashchange", route);
    const nav = $(".nav"), prog = $("#progress"), top = $("#toTop");
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - innerHeight;
        prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
        nav.classList.toggle("scrolled", scrollY > 8);
        top.classList.toggle("show", scrollY > 700);
        ticking = false;
      });
    }, { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
    window.addEventListener("resize", () => {
      movePill();
      clearTimeout(window.__rz); window.__rz = setTimeout(() => { if ($("#riemann")) riemann(); $$("canvas[data-graph]").forEach((c) => { if (c.closest(".prob.open")) drawGraph(c, c.dataset.graph, false); }); }, 150);
    });
    // card glow + ripple
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".card"); if (!c) return;
      const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".btn"); if (!b || reduceMotion) return;
      const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), sp = document.createElement("span");
      sp.className = "ripple"; sp.style.width = sp.style.height = s + "px"; sp.style.left = e.clientX - r.left - s / 2 + "px"; sp.style.top = e.clientY - r.top - s / 2 + "px";
      b.appendChild(sp); setTimeout(() => sp.remove(), 700);
    });
    route();
    const hideLoader = () => { const l = $("#loader"); if (l) { l.classList.add("hide"); setTimeout(() => l.remove(), 700); } };
    // wait for KaTeX (deferred) then render math
    let tries = 0;
    (function waitKatex() {
      if (window.renderMathInElement) { mathQueue.splice(0).forEach((el) => { if (el.isConnected) math(el); }); hideLoader(); movePill(); }
      else if (tries++ < 60) setTimeout(waitKatex, 80);
      else hideLoader();
    })();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

