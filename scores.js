// 加分扣分表：每筆紀錄存在 Firestore 的 scores/{id}（給誰、幾分、理由、誰記的、時間）。
// 總分 = 紀錄加總，不另外存。任何人都能新增、刪除；刪除後 5 秒內可以復原。
// 「即時」：每次新增或刪除都會順便更新 meta/scores 的時間，總覽打開時每 4 秒看一下這一筆，
// 有變才重新讀全部紀錄（這樣很省讀取次數）。
(function () {
  "use strict";
  var T = window.TRIP, cfg = T.firebase || {}, L = window.LIKES;
  var enabled = !!(cfg.projectId && cfg.apiKey);
  var root = "projects/" + cfg.projectId + "/databases/(default)/documents";
  var api = "https://firestore.googleapis.com/v1/" + root;
  var PTS = [-3, -2, -1, 1, 2, 3];
  var recs = [], loaded = false, open = true, metaAt, seen = {}, flash = {}, asking = null, SHOW = 5;
  var draft = null;   // 面板：{ to, pts }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function me() { return L && L.me ? L.me() : null; }
  function person(id) { return T.people.find(function (p) { return p.id === id; }); }
  function nm(id) { var p = person(id); return p ? p.name : id; }
  function dot(id) { return '<span class="dot" style="--c:var(--p-' + id + ')">' + esc(nm(id)) + "</span>"; }
  function sign(n) { return n > 0 ? "+" + n : n < 0 ? "−" + -n : "0"; }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function box() { return document.getElementById("scorebox"); }

  // ---------- 資料 ----------
  function parse(d) {
    var f = d.fields || {};
    return {
      id: d.name.split("/").pop(), to: f.to && f.to.stringValue, by: f.by && f.by.stringValue,
      pts: parseInt(f.pts && f.pts.integerValue, 10), why: (f.why && f.why.stringValue) || "",
      at: (f.at && f.at.timestampValue) || ""
    };
  }
  function load() {
    if (!enabled) return Promise.resolve();
    var all = [];
    function page(token) {
      return fetch(api + "/scores?pageSize=300&key=" + cfg.apiKey + (token ? "&pageToken=" + token : "")).then(function (r) {
        if (!r.ok) throw r.status;
        return r.json();
      }).then(function (j) {
        (j.documents || []).forEach(function (d) { var x = parse(d); if (person(x.to) && PTS.indexOf(x.pts) >= 0) all.push(x); });
        if (j.nextPageToken) return page(j.nextPageToken);
      });
    }
    return page().then(function () {
      var before = totals(), first = !loaded, had = {};
      recs.forEach(function (r) { had[r.id] = 1; });
      if (!first) all.forEach(function (r) { if (!had[r.id]) seen[r.id] = "new"; });
      all.sort(byTime);
      recs = all; open = true;
      if (!first) {
        var after = totals();
        T.people.forEach(function (p) { if (after[p.id] !== before[p.id]) flash[p.id] = after[p.id] > before[p.id] ? "up" : "down"; });
      }
      loaded = true;
    }).catch(function (s) { if (s === 403 || s === 401) open = false; loaded = true; }).then(paint);
  }
  function checkMeta() {
    if (!enabled) return;
    fetch(api + "/meta/scores?key=" + cfg.apiKey).then(function (r) {
      if (r.status === 404) return { fields: {} };
      if (!r.ok) throw r.status;
      return r.json();
    }).then(function (j) {
      var at = (j.fields && j.fields.at && j.fields.at.timestampValue) || "";
      if (at !== metaAt) { metaAt = at; load(); }
    }).catch(function () { if (!loaded) load(); });
  }
  function byTime(a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }
  function totals() {
    var t = {}; T.people.forEach(function (p) { t[p.id] = 0; });
    recs.forEach(function (r) { t[r.to] += r.pts; });
    return t;
  }
  // 一次送出：寫紀錄＋更新 meta/scores 的時間（讓別人的手機知道有變動）
  function commit(w) {
    return fetch(api + ":commit?key=" + cfg.apiKey, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ writes: [w, { transform: { document: root + "/meta/scores", fieldTransforms: [{ fieldPath: "at", setToServerValue: "REQUEST_TIME" }] } }] })
    }).then(function (r) { if (!r.ok) throw r.status; });
  }
  function put(x) {
    return commit({
      update: { name: root + "/scores/" + x.id, fields: {
        to: { stringValue: x.to }, by: { stringValue: x.by }, pts: { integerValue: String(x.pts) },
        why: { stringValue: x.why }, at: { timestampValue: x.at } } },
      currentDocument: { exists: false }
    });
  }

  function add(to, pts, why) {
    var x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), to: to, by: me(), pts: pts, why: why, at: new Date().toISOString() };
    recs.unshift(x); seen[x.id] = "new"; flash[to] = pts > 0 ? "up" : "down";
    buzz(pts > 0 ? [12, 40, 18] : [30, 30, 30]);
    paint();
    put(x).catch(function (s) {
      recs = recs.filter(function (r) { return r.id !== x.id; });
      if (s === 403) open = false;
      paint(); toast(open ? "沒有存到，請再試一次" : "記分板還沒開通");
    });
  }
  function del(id) {
    var x = recs.find(function (r) { return r.id === id; }); if (!x) return;
    recs = recs.filter(function (r) { return r.id !== id; });
    flash[x.to] = x.pts > 0 ? "down" : "up";
    buzz(10); paint();
    commit({ delete: root + "/scores/" + id }).then(function () {
      toast("刪掉了 " + nm(x.to) + " " + sign(x.pts), function () {
        recs.push(x); recs.sort(byTime); seen[x.id] = "new"; flash[x.to] = x.pts > 0 ? "up" : "down";
        paint(); put(x).catch(function () { load(); toast("復原失敗，請再試一次"); });
      });
    }).catch(function () { recs.push(x); recs.sort(byTime); paint(); toast("沒有刪到，請再試一次"); });
  }

  // ---------- 畫面 ----------
  var CROWN = '<svg class="sc-crown" viewBox="0 0 40 28" aria-hidden="true"><path d="M4 24L2 6l10 8 8-12 8 12 10-8-2 18z" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="17" r="3" fill="var(--hot)" stroke="var(--ink)" stroke-width="2"/></svg>';
  function when(iso) {
    var d = new Date(iso); if (isNaN(d)) return "";
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return (d.getMonth() + 1) + "/" + d.getDate() + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function html() {
    var t = totals(), max = Math.max.apply(null, T.people.map(function (p) { return t[p.id]; }));
    var order = T.people.slice().sort(function (a, b) { return t[b.id] - t[a.id]; });
    var h = '<div class="sc-board">' + order.map(function (p) {
      var v = t[p.id], f = flash[p.id] || "";
      return '<button class="sc-tile ' + f + (v === max && max > 0 ? " top" : "") + '" data-sc="' + p.id + '" style="--c:var(--p-' + p.id + ')" aria-label="給' + esc(p.name) + '加減分">' +
        (v === max && max > 0 ? CROWN : "") + '<span class="sc-nm">' + esc(p.name) + '</span><b class="sc-v' + (v < 0 ? " neg" : "") + '">' + (loaded ? sign(v) : "…") + "</b>" +
        (f ? '<i class="sc-fx">' + (f === "up" ? "▲" : "▼") + "</i>" : "") + "</button>";
    }).join("") + "</div>";
    if (!open) h += '<p class="muted small sc-off">記分板還沒開通，設定好就能用。</p>';
    else h += '<p class="muted small sc-hint">點一個人可以加減分、看他的紀錄' + (me() ? "，紀錄人：<b>" + esc(nm(me())) + "</b>" : "") + "</p>";

    h += '<h3 class="sc-h">事件紀錄</h3>';
    if (!loaded) h += '<p class="muted small">載入中…</p>';
    else if (!recs.length) h += '<p class="muted small">還沒有紀錄。第一分給誰？</p>';
    else h += logHtml(recs.slice(0, SHOW));
    if (recs.length > SHOW) h += '<button class="more sc-more" data-scmore>看全部 ' + recs.length + " 筆 →</button>";
    return h;
  }
  function logHtml(list) {
    return '<ul class="sc-log">' + list.map(function (r) {
      var ask = asking === r.id;
      return '<li class="' + (seen[r.id] === "new" ? "new" : "") + (ask ? " ask" : "") + '">' +
        '<span class="sc-when">' + when(r.at) + "</span>" + dot(r.to) +
        '<b class="sc-pt ' + (r.pts > 0 ? "up" : "down") + '">' + sign(r.pts) + "</b>" +
        '<span class="sc-why">' + esc(r.why) + ' <small>' + esc(nm(r.by)) + " 記</small></span>" +
        (ask ? '<span class="sc-ask"><button class="sc-yes" data-scyes="' + r.id + '">刪除</button><button class="sc-no" data-scno>取消</button></span>'
             : '<button class="sc-del" data-scdel="' + r.id + '" aria-label="刪掉這筆">✕</button>') + "</li>";
    }).join("") + "</ul>";
  }
  // 視窗裡的紀錄：全部，或某一個人的
  function subLog(to) {
    var list = to ? recs.filter(function (r) { return r.to === to; }) : recs;
    if (!list.length) return '<p class="muted small">' + (to ? "還沒有人給" + esc(nm(to)) + "加減分。" : "還沒有紀錄。") + "</p>";
    return logHtml(list);
  }
  function paintSubs() {
    document.querySelectorAll("[data-sclog]").forEach(function (el) { el.innerHTML = subLog(el.dataset.sclog); });
    document.querySelectorAll("[data-sctotal]").forEach(function (el) { var v = totals()[el.dataset.sctotal]; el.textContent = sign(v); });
    var n = document.querySelector("[data-scn]"); if (n) n.textContent = recs.length;
  }
  function paint() {
    paintSubs();
    var el = box(); if (!el) return;
    el.innerHTML = html();
    flash = {}; Object.keys(seen).forEach(function (k) { seen[k] = 1; });
  }

  // 加減分面板
  function panelHtml() {
    var p = person(draft.to), w = me();
    return '<div class="picker-card sc-panel" style="--c:var(--p-' + p.id + ')"><h2>' + dot(p.id) + " 給 " + esc(p.name) + " 加減分</h2>" +
      '<div class="sc-pts">' + PTS.map(function (n) {
        return '<button type="button" class="' + (n > 0 ? "up" : "down") + (draft.pts === n ? " on" : "") + '" data-scpt="' + n + '">' + sign(n) + "</button>";
      }).join("") + "</div>" +
      '<form data-scform><input name="why" maxlength="40" placeholder="為什麼？" autocomplete="off" enterkeyhint="done" value="' + esc(draft.why || "") + '">' +
      '<button class="btn sc-go"' + (draft.pts ? "" : " disabled") + ">記下來</button></form>" +
      '<p class="muted small">紀錄人：' + esc(nm(w)) + ' <a href="#" data-scwho>換人</a></p>' +
      '<h3 class="sc-h">' + esc(p.name) + ' 的紀錄 <b class="sc-tot" data-sctotal="' + p.id + '">' + sign(totals()[p.id]) + "</b></h3>" +
      '<div class="sc-scroll" data-sclog="' + p.id + '">' + subLog(p.id) + "</div>" +
      '<button class="picker-x" data-scx>關閉</button></div>';
  }
  var panel = null;
  function openPanel(to) {
    if (!open) { toast("記分板還沒開通"); return; }
    if (!me()) { if (L && L.pick) L.pick(function () { openPanel(to); }); return; }
    draft = { to: to, pts: 0, why: "" };
    panel = document.createElement("div"); panel.className = "picker sc-modal";
    panel.innerHTML = panelHtml();
    document.body.appendChild(panel);
  }
  function openAll() {
    closePanel();
    panel = document.createElement("div"); panel.className = "picker sc-modal";
    panel.innerHTML = '<div class="picker-card sc-panel sc-all"><h2>事件紀錄 <small><span data-scn>' + recs.length + "</span> 筆</small></h2>" +
      '<div class="sc-scroll" data-sclog="">' + subLog("") + '</div><button class="picker-x" data-scx>關閉</button></div>';
    document.body.appendChild(panel);
  }
  function closePanel() { if (panel && panel.parentNode) panel.parentNode.removeChild(panel); panel = null; draft = null; }
  function repaintPanel() {
    if (!panel) return;
    var inp = panel.querySelector("input"); if (inp) draft.why = inp.value;
    panel.innerHTML = panelHtml();
  }

  // 底部小提示（可帶「復原」）
  var toastEl = null, toastTimer = null;
  function toast(msg, undo) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "sc-toast"; document.body.appendChild(toastEl); }
    toastEl.innerHTML = "<span>" + esc(msg) + "</span>" + (undo ? '<button data-scundo>復原</button>' : "");
    toastEl.onclick = function (e) { if (e.target.closest("[data-scundo]")) { hide(); undo(); } };
    toastEl.className = "sc-toast show";
    clearTimeout(toastTimer); toastTimer = setTimeout(hide, undo ? 5000 : 2500);
    function hide() { clearTimeout(toastTimer); toastEl.className = "sc-toast"; toastEl.onclick = null; }
  }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-sc]"))) { openPanel(t.dataset.sc); return; }
    if ((t = e.target.closest("[data-scdel]"))) { asking = t.dataset.scdel; paint(); return; }
    if (e.target.closest("[data-scno]")) { asking = null; paint(); return; }
    if ((t = e.target.closest("[data-scyes]"))) { asking = null; del(t.dataset.scyes); return; }
    if (e.target.closest("[data-scmore]")) { openAll(); return; }
    if (!panel || !panel.contains(e.target) && e.target !== panel) return;
    if (!draft) { if (e.target.closest("[data-scx]") || e.target === panel) closePanel(); return; }
    if ((t = e.target.closest("[data-scpt]"))) { draft.pts = +t.dataset.scpt; buzz(8); repaintPanel(); var i = panel.querySelector("input"); if (i && !i.value) i.focus(); return; }
    if (e.target.closest("[data-scwho]")) { e.preventDefault(); var d = draft; closePanel(); L.pick(function () { openPanel(d.to); }); return; }
    if (e.target.closest("[data-scx]") || e.target === panel) closePanel();
  });
  document.addEventListener("submit", function (e) {
    if (!e.target.matches("[data-scform]")) return;
    e.preventDefault();
    var why = e.target.why.value.replace(/\s+/g, " ").trim().slice(0, 40);
    if (!draft || !draft.pts) return;
    if (!why) { var i = e.target.why; i.classList.remove("need"); void i.offsetWidth; i.classList.add("need"); i.focus(); return; }
    var d = draft; closePanel(); add(d.to, d.pts, why);
  });

  // 總覽打開、畫面在前景時才輪詢
  setInterval(function () { if (box() && !document.hidden) checkMeta(); }, 4000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && box()) checkMeta(); });
  if (L && L.onChange) L.onChange(function () { if (box()) paint(); });

  window.SCORES = { enabled: enabled, show: function () { paint(); checkMeta(); } };
})();
