(function () {
  "use strict";
  var T = window.TRIP, I = window.ICON;
  var app = document.getElementById("app");
  var WEEK = ["日", "一", "二", "三", "四", "五", "六"];
  var AREA_ORDER = ["haeundae", "gwangan", "gijang", "nampo", "seomyeon", "gyeongju"];
  var AREA_ICON = { haeundae: "wave", gwangan: "bridge", gijang: "temple", nampo: "fish", seomyeon: "shop", gyeongju: "hill", airport: "plane" };
  var TAB_ICON = { overview: "home", days: "cal", map: "pin", spots: "star", todo: "check", prep: "bag", beauty: "sparkle" };
  var DAY_TONES = ["pink", "yellow", "blue", "purple", "teal", "coral", "pink", "yellow"];
  var INK = "#16130f";

  // ---------- 小工具 ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function kst(s) { return new Date(/[+Z]/.test(s.slice(10)) ? s : s + ":00+09:00"); }
  function md(dateStr) { var p = dateStr.split("-"); return +p[1] + "/" + +p[2]; }
  function wd(dateStr) { return WEEK[new Date(dateStr + "T12:00:00+09:00").getUTCDay()]; }
  function hm(s) { return s.slice(11, 16); }
  function person(id) { return T.people.find(function (p) { return p.id === id; }); }
  function whoList(w) { return w === "all" || !w ? T.people.map(function (p) { return p.id; }) : w; }
  function areaName(id) { var a = T.areas.find(function (x) { return x.id === id; }); return a ? a.name : id; }
  function dot(id) {
    var p = person(id);
    return '<span class="dot" style="--c:var(--p-' + id + ')" title="' + esc(p.name) + '">' + esc(p.name) + "</span>";
  }
  function dots(ids, big) {
    return '<span class="dots' + (big ? " big" : "") + '">' + whoList(ids).map(dot).join("") + "</span>";
  }
  function daysUntil(target) { return Math.ceil((kst(target) - Date.now()) / 86400000); }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  // 卡片上的貼紙標題
  function H(icon, text, tone) {
    return '<h2 class="st" style="--tone:var(--' + tone + ')">' + I(icon) + "<span>" + esc(text) + "</span></h2>";
  }
  function naver(q) { return "https://map.naver.com/p/search/" + encodeURIComponent(q); }
  function igTag(t) { return "https://www.instagram.com/explore/tags/" + encodeURIComponent(t) + "/"; }
  function art(id) { return window.ART ? window.ART(id) : ""; }
  function spotLinks(id) {
    var s = T.spots[id]; if (!s) return "";
    var h = '<div class="links">';
    if (s.page) h += '<a class="btn" href="#' + s.page + '">' + I("sparkle") + "醫美頁</a>";
    (s.links || []).forEach(function (l) {
      h += '<a class="btn go" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + I(l.icon || "ticket") + esc(l.label) + "</a>";
    });
    if (s.tagZh) h += '<a class="btn ig" href="' + igTag(s.tagZh) + '" target="_blank" rel="noopener">' + I("ig") + "中文分享</a>";
    h += '<a class="btn ig' + (s.tagZh ? " ig2" : "") + '" href="' + igTag(s.tag) + '" target="_blank" rel="noopener">' + I("ig") + "韓文在地</a>";
    h += '<a class="btn nv" href="' + naver(s.ko) + '" target="_blank" rel="noopener">' + I("pin") + "Naver 地圖</a>";
    return h + "</div>";
  }
  function igCards(s) {
    if (!s.ig || !s.ig.length) return "";
    return '<div class="igrow">' + s.ig.map(function (p) {
      return '<a class="igcard" href="' + esc(p.url) + '" target="_blank" rel="noopener">' +
        (p.cover ? '<img loading="lazy" src="' + esc(p.cover) + '" alt="">' : '<span class="igph">IG</span>') +
        "<span>" + esc(p.title || "IG 貼文") + "</span></a>";
    }).join("") + "</div>";
  }
  function likeBtn(id) { return window.LIKES ? LIKES.button(id) : ""; }
  function usedOn(id) {
    return T.days.filter(function (d) { return d.items.some(function (it) { return it.spot === id; }); })
      .map(function (d) { return d.date; });
  }
  function staysFor(date) {
    return T.stays.filter(function (s) { return s.nights.indexOf(date) >= 0; });
  }

  // ---------- 首頁主視覺（Memphis 風） ----------
  function hero() {
    var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"';
    return '<svg class="hero" viewBox="0 0 360 196" role="img" aria-label="釜山跨年 2026→2027">' +
      '<defs><pattern id="hg" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="' + INK + '" stroke-opacity=".15"/></pattern>' +
      '<pattern id="hc" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M2 4l4-2M9 11l4 1M11 3l1 4M3 12l3-1" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/></pattern></defs>' +
      '<rect width="360" height="196" rx="13" fill="#fff"/><rect width="360" height="196" rx="13" fill="url(#hg)"/>' +
      // 右上：三角形＋鋸齒
      '<g class="float"><path d="M270 22l78 26-52 58z" fill="' + INK + '" transform="translate(4 4)"/><path d="M270 22l78 26-52 58z" fill="#ff8fc7" ' + S + "/></g>" +
      '<path d="M288 16l10-9 10 9 10-9 10 9" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 3)"/>' +
      '<path d="M288 16l10-9 10 9 10-9 10 9" fill="none" stroke="#2ed3c6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      // 左下：黃色圓
      '<circle cx="46" cy="150" r="40" fill="#ffd534" ' + S + "/>" +
      // BUSAN
      '<text x="16" y="99" font-size="92" letter-spacing="4" fill="' + INK + '" transform="scale(1 1.2)">BUSAN</text>' +
      // 右下：甜甜圈、波浪
      '<g class="float b"><circle cx="322" cy="150" r="22" fill="' + INK + '" transform="translate(4 4)"/><circle cx="322" cy="150" r="22" fill="#5b8dff" ' + S + '/><circle cx="322" cy="150" r="8" fill="#fff" ' + S + "/></g>" +
      '<path d="M276 185q8-14 16 0t16 0 16 0" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M276 185q8-14 16 0t16 0 16 0" fill="none" stroke="#9b6bff" stroke-width="5.5" stroke-linecap="round"/>' +
      // 彩帶條
      '<g class="float c"><g transform="rotate(-7 300 112)"><rect x="262" y="104" width="84" height="18" rx="3" fill="#dccfff" ' + S + '/><rect x="262" y="104" width="84" height="18" rx="3" fill="url(#hc)"/></g></g>' +
      // 貼紙
      '<g transform="rotate(-3 80 158)"><rect x="18" y="140" width="120" height="38" rx="8" fill="' + INK + '" transform="translate(3 3)"/><rect x="18" y="140" width="120" height="38" rx="8" fill="#ff4fa3" ' + S + "/>" +
      '<text class="zh" x="78" y="167" font-size="23" text-anchor="middle" fill="' + INK + '">釜山跨年</text></g>' +
      '<g transform="rotate(3 208 158)"><rect x="146" y="143" width="124" height="31" rx="15.5" fill="#ffd534" ' + S + "/>" +
      '<text x="208" y="165.5" font-size="18" letter-spacing="1" text-anchor="middle" fill="' + INK + '">2026 → 2027</text></g>' +
      "</svg>";
  }

  // ---------- 總覽 ----------
  function overview() {
    var h = hero();
    h += '<section class="card has-st">' + H("people", "誰哪天在", "pink") + presence() +
      '<p class="muted small">橫條上的時間是班機抵達和起飛時間（韓國時間，比台灣快 1 小時）。</p></section>';

    if (window.SCORES && SCORES.enabled) {
      h += '<section class="card has-st">' + H("star", "加分扣分表", "purple") + '<div id="scorebox"></div></section>';
      setTimeout(SCORES.show, 0);
    }

    if (window.LIKES && LIKES.enabled) h += '<section class="card has-st">' + H("heart", "大家最想去", "yellow") +
      '<div id="rank"></div><a class="more" href="#spots">去景點頁按愛心 →</a></section>';

    var next = nextTodos(2);
    if (next.length) {
      h += '<section class="card has-st">' + H("bolt", "下一件要做的事", "sky") + next.map(todoRow).join("") +
        '<a class="more" href="#todo">看全部待辦 →</a></section>';
    }

    h += '<section class="card has-st">' + H("home", "住哪裡", "lilac") + '<ul class="stays">' + T.stays.map(function (s) {
      var last = s.nights[s.nights.length - 1];
      var out = new Date(kst(last + "T12:00").getTime() + 86400000).toISOString().slice(0, 10);
      var li = "<li><div class=\"stay-top\"><b>" + md(s.nights[0]) + "–" + md(out) + "</b> " + esc(s.area) + " " + dots(s.who) +
        (s.status !== "已訂" ? ' <span class="tag warn">' + esc(s.status) + "</span>" : "") + "</div>";
      if (s.name) li += '<div class="stay-name">' + esc(s.name) + "</div>";
      [s.ko, s.en].forEach(function (a) {
        if (a) li += '<button type="button" class="addr" data-copy="' + esc(a) + '"><span>' + esc(a) + '</span><i>' + I("check") + "複製</i></button>";
      });
      if (s.nv) li += '<div class="links"><a class="btn nv" data-nmap="' + esc(s.nv) + '" href="' + naver(s.nv) + '" target="_blank" rel="noopener">' + I("pin") + "Naver 地圖</a></div>";
      return li + "</li>";
    }).join("") + '</ul><p class="muted small">點地址就能複製，貼給計程車司機或地圖 App。</p></section>';
    return h;
  }

  function presence() {
    var t0 = kst("2026-12-29T00:00"), t1 = kst("2027-01-06T00:00"), span = t1 - t0;
    function pct(s) { return Math.max(0, Math.min(100, (kst(s) - t0) / span * 100)); }
    var days = [];
    for (var i = 0; i < 8; i++) days.push(new Date(t0.getTime() + i * 86400000 + 9 * 3600000).toISOString().slice(0, 10));
    var ol = T.overlap;
    var h = '<div class="pres"><div class="pres-head"><span></span><div class="pres-days">' +
      days.map(function (d) { return '<a href="#days/' + d + '">' + md(d) + "<small>" + wd(d) + "</small></a>"; }).join("") +
      "</div></div>";
    h += '<div class="pres-body"><div class="pres-ovwrap"><div class="pres-overlap" style="left:' + pct(ol.from) + "%;width:" + (pct(ol.to) - pct(ol.from)) + '%"></div></div>';
    T.people.forEach(function (p) {
      var l = pct(p.arrive), w = pct(p.depart) - l;
      h += '<div class="pres-row">' + dot(p.id) +
        '<div class="pres-track"><div class="pres-bar' + (p.tentative ? " tent" : "") + '" style="--c:var(--p-' + p.id + ");left:" + l + "%;width:" + w + '%">' +
        (p.tentative ? "<span>未定</span>" : "<span>" + hm(p.arrive) + "</span><span>" + hm(p.depart) + "</span>") + "</div></div></div>";
    });
    h += "</div></div>";
    return h + '<p class="legend"><span class="sw ov"></span>' + esc(ol.label) +
      (T.people.some(function (p) { return p.tentative; }) ? '　<span class="sw tent"></span>班機未定' : "") + "</p>";
  }

  // ---------- 每日行程 ----------
  function dayIndex(date) {
    for (var i = 0; i < T.days.length; i++) if (T.days[i].date === date) return i;
    return -1;
  }
  function defaultDay() {
    var today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    return dayIndex(today) >= 0 ? today : T.days[0].date;
  }
  function energyTag(e) {
    var col = { "🟢": "var(--teal)", "🟡": "var(--yellow)", "🔴": "var(--coral)" };
    var cs = Array.from(e).filter(function (c) { return T.energy[c]; });
    return '<span class="energy">' + cs.map(function (c) { return '<i style="--c:' + col[c] + '"></i>'; }).join("") +
      cs.map(function (c) { return T.energy[c]; }).join("～") + "</span>";
  }
  function daysView(sel) {
    var idx = dayIndex(sel || defaultDay()); if (idx < 0) idx = 0;
    var d = T.days[idx];
    var h = '<nav class="pills">' + T.days.map(function (x) {
      return '<a href="#days/' + x.date + '" class="' + (x.date === d.date ? "on" : "") + '">' + md(x.date) + "<small>" + wd(x.date) + "</small></a>";
    }).join("") + "</nav>";

    h += '<section class="dayhead" style="--tone:var(--' + DAY_TONES[idx % DAY_TONES.length] + ')"><div class="dh-top"><h2>' + md(d.date) +
      " <small>週" + wd(d.date) + "</small>" + (d.tentative ? '<small class="tbd">暫定</small>' : "") + "</h2>" + energyTag(d.energy) + "</div>" +
      "<p>" + esc(d.summary) + "</p>" + dots(d.who, true);
    var st = staysFor(d.date);
    h += '<div class="stay">' + (st.length ? I("home") + "今晚住：" + st.map(function (s) {
      return esc(s.area) + (s.who === "all" ? "" : "（" + whoList(s.who).map(function (i) { return person(i).name; }).join("、") + "）") +
        (s.status !== "已訂" ? ' <span class="tag warn">' + esc(s.status) + "</span>" : "");
    }).join("；") : I("plane") + "回家") + "</div></section>";

    if (d.choose) h += '<p class="muted center">以下三選一</p>';
    h += '<ol class="tl">' + d.items.map(function (it) {
      var s = it.spot && T.spots[it.spot];
      var cls = ["tl-item"]; if (it.optional) cls.push("opt"); if (it.tbd) cls.push("tbd"); if (it.flight) cls.push("fl");
      var body = '<div class="tl-txt"><div class="tl-title">' + (it.flight ? I("plane") + " " : "") + esc(it.title) +
        (it.ticket ? ' <span class="tag">' + I("ticket") + "Pass／要訂</span>" : "") +
        (it.optional ? ' <span class="tag">可跳過</span>' : "") + (it.tbd ? ' <span class="tag warn">未定</span>' : "") + "</div>";
      if (it.who) body += dots(it.who);
      if (it.note) body += '<p class="note">' + esc(it.note) + "</p>";
      body += "</div>";
      if (s) body += '<a class="tl-thumb" href="#spot/' + it.spot + '" aria-label="' + esc(s.name) + ' 介紹">' + art(it.spot) + "</a>";
      return '<li class="' + cls.join(" ") + '"><span class="tl-time">' + esc(it.time) + '</span><div class="tl-body">' + body + "</div></li>";
    }).join("") + "</ol>";
    if (d.notes) h += '<div class="card warnbox">' + d.notes.map(function (n) { return I("warn") + " " + esc(n); }).join("<br>") + "</div>";

    var prev = T.days[idx - 1], next = T.days[idx + 1];
    h += '<nav class="daynav">' +
      (prev ? '<a href="#days/' + prev.date + '">' + I("prev") + md(prev.date) + "</a>" : "<span></span>") +
      (next ? '<a href="#days/' + next.date + '">' + md(next.date) + I("next") + "</a>" : "<span></span>") + "</nav>" +
      '<p class="hint">左右滑換日期・點小圖看景點介紹</p>';
    return h;
  }

  // ---------- 地圖（Memphis 風示意圖） ----------
  function textW(s, cjk, asc) {
    var w = 0; for (var i = 0; i < s.length; i++) w += s.charCodeAt(i) > 255 ? cjk : asc; return w;
  }
  // 地圖上的文字貼紙
  function sticker(cx, cy, text, o) {
    o = o || {};
    var fs = o.small ? 11 : 14, pad = o.small ? 7 : 8, ic = o.icon ? 15 : 0;
    var w = textW(text, fs, fs * 0.58) + pad * 2 + ic, hgt = o.small ? 19 : 23, x = cx - w / 2, y = cy - hgt / 2, rx = o.small ? 9.5 : 7;
    return '<g transform="rotate(' + (o.rot || 0) + " " + cx + " " + cy + ')">' +
      (o.small ? "" : '<rect x="' + (x + 2.5) + '" y="' + (y + 2.5) + '" width="' + w + '" height="' + hgt + '" rx="' + rx + '" fill="' + INK + '"/>') +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hgt + '" rx="' + rx + '" style="fill:' + (o.fill || "#fff") + '" stroke="' + INK + '" stroke-width="' + (o.small ? 1.5 : 2) + '"/>' +
      (ic ? '<g style="--ic:#fff">' + I.inner(o.icon, x + 4, y + 3, 13) + "</g>" : "") +
      '<text class="' + (o.small ? "m-sm" : "m-lb") + '" x="' + (cx + ic / 2) + '" y="' + (cy + fs * 0.36) + '" text-anchor="middle">' + esc(text) + "</text></g>";
  }
  function mapSvg() {
    var lodge = { haeundae: ["全員 12/30–1/3", -4, -56], gwangan: ["林高 12/29", 0, 32], seomyeon: ["林高 1/3–1/5", -14, 34] };
    var coast = "M-5,-5 L405,-5 L405,10 L380,30 L365,80 L352,130 L346,165 L342,186 L315,193 L292,191 L278,212 L258,234 L236,230 L222,244 L200,252 L180,258 L160,270 L136,266 L116,286 L96,280 L76,302 L50,310 L-5,320 Z";
    var S = 'stroke="' + INK + '" stroke-linejoin="round" stroke-linecap="round"';
    var svg = '<svg viewBox="0 0 400 350" class="map" role="img" aria-label="釜山分區示意圖">' +
      '<defs><pattern id="mw" width="34" height="16" patternUnits="userSpaceOnUse"><path d="M2 9q4-6 8 0t8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/></pattern>' +
      '<pattern id="mg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="' + INK + '" stroke-opacity=".1"/></pattern>' +
      '<pattern id="mc" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M2 4l4-2M9 11l4 1M11 3l1 4M3 12l3-1" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/></pattern></defs>' +
      // 海
      '<rect width="400" height="350" style="fill:var(--sea)"/><rect width="400" height="350" fill="url(#mw)"/>' +
      // 陸地（硬陰影＋格線）
      '<path d="' + coast + '" fill="' + INK + '" transform="translate(5 6)"/>' +
      '<path d="' + coast + '" style="fill:var(--land)" ' + S + ' stroke-width="3"/><path d="' + coast + '" fill="url(#mg)"/>' +
      // 洛東江
      '<path d="M98,-5 C90,60 104,110 90,170 C82,220 88,260 87,290" fill="none" style="stroke:var(--sea)" stroke-width="9"/>' +
      '<text class="m-sm" x="106" y="22" opacity=".6">洛東江</text>' +
      // 陸地裝飾
      '<circle cx="232" cy="58" r="21" fill="#dccfff" ' + S + ' stroke-width="2"/><circle cx="232" cy="58" r="21" fill="url(#mc)"/>' +
      '<path d="M150 62l22-34 20 34z" fill="#ffd534" ' + S + ' stroke-width="2"/>' +
      '<path d="M22 66q7-12 14 0t14 0" fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M28 222l10-9 10 9 10-9" fill="none" stroke="#2ed3c6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      // 影島
      '<ellipse cx="195" cy="303" rx="30" ry="16" fill="' + INK + '"/><ellipse cx="192" cy="300" rx="30" ry="16" fill="#dccfff" ' + S + ' stroke-width="2.5"/>' +
      '<text class="m-sm" x="192" y="304" text-anchor="middle">影島</text>' +
      // 海上裝飾
      '<circle cx="353" cy="301" r="24" fill="' + INK + '"/><circle cx="350" cy="298" r="24" fill="#ffd534" ' + S + ' stroke-width="2.5"/>' +
      '<path d="M252 312l11-11 11 11 11-11 11 11" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.5 2.5)"/>' +
      '<path d="M252 312l11-11 11 11 11-11 11 11" fill="none" stroke="#ff8fc7" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M306 262l16-4-6 16z" fill="#ff7a59" ' + S + ' stroke-width="2"/>' +
      '<circle cx="382" cy="236" r="8" fill="#9b6bff" ' + S + ' stroke-width="2"/><circle cx="382" cy="236" r="2.5" fill="#fff" ' + S + ' stroke-width="1.5"/>' +
      '<path d="M30 336l10-6 10 6" fill="none" ' + S + ' stroke-width="2.5"/>' +
      // 交通線
      '<path d="M50,150 C90,146 130,142 170,140" fill="none" ' + S + ' stroke-width="7"/>' +
      '<path d="M50,150 C90,146 130,142 170,140" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 6"/>' +
      '<path d="M170,140 C205,170 230,200 255,205 C285,205 305,180 330,170" fill="none" ' + S + ' stroke-width="8"/>' +
      '<path d="M170,140 C205,170 230,200 255,205 C285,205 305,180 330,170" fill="none" stroke="#2ed3c6" stroke-width="4"/>' +
      sticker(121, 130, "輕軌＋地鐵", { small: true }) + sticker(207, 211, "2 號線", { small: true, fill: "var(--teal)" });

    var labels = "";
    T.areas.forEach(function (a) {
      if (a.offmap) return;
      var href = a.id === "airport" ? "#map" : "#spots/area-" + a.id;
      svg += '<a href="' + href + '"><g class="m-mk" style="--ic:#fff">' +
        '<circle cx="' + (a.x + 3) + '" cy="' + (a.y + 3) + '" r="16" fill="' + INK + '"/>' +
        '<circle cx="' + a.x + '" cy="' + a.y + '" r="16" style="fill:var(--a-' + a.id + ')" stroke="' + INK + '" stroke-width="2.5"/>' +
        I.inner(AREA_ICON[a.id], a.x - 10, a.y - 10, 20) + "</g></a>";
      labels += '<a href="' + href + '">' + sticker(a.x, a.y - 31, a.mapName || a.name, { rot: a.x % 20 < 10 ? -3 : 3 }) + "</a>";
      var l = lodge[a.id];
      if (l) labels += sticker(a.x + l[1], a.y + l[2], l[0], { small: true, fill: "var(--yellow)", icon: "home" });
    });
    svg += labels + '<a href="#spot/gyeongju">' + sticker(336, 15, "↑ 慶州 約 1 小時", { small: true, fill: "var(--coral)" }) + "</a></svg>";
    return svg;
  }
  function mapView() {
    var h = '<section class="card has-st">' + H("pin", "釜山分區示意圖", "pink") + mapSvg() +
      '<p class="muted small">這是手畫的示意圖，位置和比例是大概的。點區域看那一區的景點。</p></section>';

    h += '<section class="card has-st">' + H("star", "各區有什麼", "yellow") + AREA_ORDER.map(function (aid) {
      var list = Object.keys(T.spots).filter(function (k) { return T.spots[k].area === aid; });
      return '<div class="arearow"><b><a href="#spots/area-' + aid + '" style="--tone:var(--a-' + aid + ')">' + I(AREA_ICON[aid]) + esc(areaName(aid)) + "</a></b><span>" +
        list.map(function (k) { return '<a href="#spot/' + k + '">' + esc(T.spots[k].name) + "</a>"; }).join("、") + "</span></div>";
    }).join("") + "</section>";

    h += '<section class="card has-st">' + H("clock", "從海雲台住處出發大概多久", "sky") + '<table class="tbl">' +
      T.travel.map(function (r) { return "<tr><td><b>" + esc(r.to) + "</b></td><td>" + esc(r.time) + "</td></tr>"; }).join("") +
      '</table><p class="muted small">估計值，不含等車和塞車。</p></section>';
    return h;
  }

  // ---------- 景點 ----------
  function areaPills(ids, attr) {
    return '<nav class="pills small">' + ids.map(function (a) {
      return "<a " + attr(a) + ' style="--tone:var(--a-' + a + ')">' + I(AREA_ICON[a]) + esc(areaName(a)) + "</a>";
    }).join("") + "</nav>";
  }
  function areaHead(aid, prefix) {
    return '<div class="areabr"><h2 class="areah" id="' + prefix + aid + '" style="--tone:var(--a-' + aid + ')">' + I(AREA_ICON[aid]) + esc(areaName(aid)) + "</h2></div>";
  }
  var SPOT_ORDER = [];
  AREA_ORDER.forEach(function (aid) {
    Object.keys(T.spots).forEach(function (k) { if (T.spots[k].area === aid) SPOT_ORDER.push(k); });
  });
  function tile(k) {
    var s = T.spots[k], used = usedOn(k);
    return '<div class="tile" style="--tone:var(--a-' + s.area + ')">' +
      '<a class="tile-link" href="#spot/' + k + '"><span class="tile-art">' + art(k) + "</span>" +
      '<span class="tile-name">' + esc(s.name) + "</span></a>" +
      '<div class="tile-foot"><span class="tile-sub">' + (used.length ? used.map(md).join("・") : "備選") + "</span>" + likeBtn(k) + "</div></div>";
  }
  var FILTERS = [["", "全部", "star"], ["rain", "下雨也能去", "umbrella"]];
  function spotsView(arg) {
    var f = arg === "rain" ? arg : "";
    function keep(k) { return f === "rain" ? T.spots[k].rain : true; }
    var areas = AREA_ORDER.filter(function (aid) { return SPOT_ORDER.some(function (k) { return T.spots[k].area === aid && keep(k); }); });
    var h = '<nav class="seg">' + FILTERS.map(function (x) {
      return '<a href="#spots' + (x[0] ? "/" + x[0] : "") + '" class="' + (x[0] === f ? "on" : "") + '">' + I(x[2]) + x[1] + "</a>";
    }).join("") + "</nav>";
    if (f) h += '<p class="muted small">' + "室內或有遮蔽，下雨天可以改去這些。" + "</p>";
    h += areaPills(areas, function (a) { return 'href="#spots/area-' + a + '" data-jump="area-' + a + '"'; });
    areas.forEach(function (aid) {
      h += areaHead(aid, "area-") + '<div class="tiles">' +
        SPOT_ORDER.filter(function (k) { return T.spots[k].area === aid && keep(k); }).map(tile).join("") + "</div>";
    });
    h += '<p class="hint">點小圖看介紹，愛心可以直接按</p>';
    if (arg && arg.indexOf("area-") === 0) setTimeout(function () {
      var el = document.getElementById(arg);
      if (el) el.scrollIntoView({ block: "start" });
    }, 30);
    return h;
  }

  // ---------- 單一景點（從下面滑上來的卡片） ----------
  function sheetHtml(id, dir) {
    var s = T.spots[id], i = SPOT_ORDER.indexOf(id), used = usedOn(id);
    var prev = SPOT_ORDER[i - 1], next = SPOT_ORDER[i + 1];
    return '<div class="sheet-bg" data-close></div>' +
      '<div class="sheet-card" role="dialog" aria-modal="true" aria-label="' + esc(s.name) + '" style="--tone:var(--a-' + s.area + ')">' +
      '<button class="sheet-x" data-close aria-label="關閉">✕</button>' +
      '<div class="sheet-in' + (dir ? " " + dir : "") + '">' +
      (s.photo ? '<figure class="sheet-art photo"><img src="' + esc(s.photo.src) + '" alt="' + esc(s.name) + '" width="960" height="640" decoding="async">' +
        '<figcaption>照片：' + (s.photo.url ? '<a href="' + esc(s.photo.url) + '" target="_blank" rel="noopener">' + esc(s.photo.by) + "</a>" : esc(s.photo.by)) +
        (s.photo.lic ? "・" + esc(s.photo.lic) : "") + "</figcaption></figure>"
        : '<div class="sheet-art">' + art(id) + "</div>") +
      '<span class="sheet-area">' + I(AREA_ICON[s.area]) + esc(areaName(s.area)) + "</span>" +
      "<h2>" + esc(s.name) + '</h2><p class="ko">' + esc(s.ko) + "</p>" +
      '<p class="sheet-short">' + esc(s.short) + "</p>" +
      (s.len ? '<div class="chips"><span>' + I("clock") + "約 " + esc(s.len) + "</span><span>" +
        (s.rain ? I("umbrella") + "下雨也能去" : I("sun") + "晴天比較好") + "</span></div>" : "") +
      (s.desc ? '<p class="sheet-desc">' + esc(s.desc) + "</p>" : "") +
      '<ul class="facts">' + (s.facts || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      (s.hours ? '<div class="sheet-hours">' + I("clock") + "<div><b>營業時間</b><span>" + esc(s.hours) + "</span><small>網路上查的，出發前再確認</small></div></div>" : "") +
      '<div class="sheet-days">' + I("cal") + (used.length ? "排在" + used.map(function (d) {
        return '<a href="#days/' + d + '">' + md(d) + " 週" + wd(d) + "</a>";
      }).join("") : "<span>還沒排，是備選</span>") + "</div>" +
      (s.best && !used.length ? '<p class="sheet-best">適合：' + esc(s.best) + "</p>" : "") +
      igCards(s) + likeBtn(id) + spotLinks(id) + "</div>" +
      '<nav class="sheet-nav">' +
      (prev ? '<a href="#spot/' + prev + '" data-go="' + prev + '" aria-label="上一個景點">' + I("prev") + "</a>" : "<span></span>") +
      "<b>" + (i + 1) + " / " + SPOT_ORDER.length + "</b>" +
      (next ? '<a href="#spot/' + next + '" data-go="' + next + '" aria-label="下一個景點">' + I("next") + "</a>" : "<span></span>") +
      "</nav></div>";
  }

  // ---------- 待辦 ----------
  function todoRow(t) {
    var dl = "";
    if (t.deadline) {
      var n = daysUntil(t.deadline + "T00:00"), soon = n <= 7 && !t.done;
      dl = '<span class="tag ' + (soon ? "warn soon" : "") + '">' + md(t.deadline) + (t.done ? "" : n > 0 ? " · 還有 " + n + " 天" : n === 0 ? " · 今天" : " · 已過") + "</span>";
    }
    return '<div class="todo' + (t.done ? " done" : "") + '"><span class="box">' + (t.done ? "✓" : "") + "</span><div><b>" + esc(t.title) + "</b> " + dl +
      (t.result ? '<p class="note ok">' + esc(t.result) + "</p>" : "") + (t.note ? '<p class="note">' + esc(t.note) + "</p>" : "") + "</div></div>";
  }
  function nextTodos(n) {
    return T.book.filter(function (t) { return !t.done && t.deadline; })
      .sort(function (a, b) { return a.deadline < b.deadline ? -1 : 1; }).slice(0, n);
  }
  function todoView() {
    var book = T.book.slice().sort(function (a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (!a.deadline) return 1; if (!b.deadline) return -1;
      return a.deadline < b.deadline ? -1 : 1;
    });
    return '<section class="card has-st">' + H("q", "要大家決定的", "pink") + T.decide.map(todoRow).join("") + "</section>" +
      '<section class="card has-st">' + H("ticket", "要訂、要確認的", "yellow") + book.map(todoRow).join("") + "</section>" +
      '<p class="muted small center">打勾狀態由林這邊更新。</p>';
  }

  // ---------- 每日天氣（Open-Meteo，免金鑰；存 3 小時） ----------
  var WX_CODE = [[0, "☀️", "晴"], [2, "🌤️", "晴時多雲"], [3, "☁️", "陰"], [48, "🌫️", "霧"], [57, "🌦️", "毛毛雨"],
    [67, "🌧️", "雨"], [77, "🌨️", "雪"], [82, "🌧️", "陣雨"], [86, "🌨️", "陣雪"], [99, "⛈️", "雷雨"]];
  function wxCode(c) { for (var i = 0; i < WX_CODE.length; i++) if (c <= WX_CODE[i][0]) return WX_CODE[i]; return ["", "", ""]; }
  function wxDates(f) {
    var out = [], t = kst(f.from + "T12:00"), end = kst(f.to + "T12:00");
    for (; t <= end; t = new Date(t.getTime() + 86400000)) out.push(new Date(t.getTime() + 9 * 3600000).toISOString().slice(0, 10));
    return out;
  }
  function todayKst() { return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10); }
  function wxRows(f, d) {
    var today = todayKst(), map = {};
    if (d && d.daily) d.daily.time.forEach(function (t, i) {
      if (d.daily.temperature_2m_max[i] != null) map[t] = i;
    });
    var rows = wxDates(f).map(function (date) {
      var i = map[date], c = i != null ? wxCode(d.daily.weather_code[i]) : null;
      var h = '<li class="' + (date === today ? "now" : "") + (i == null ? " none" : "") + '"><b>' + md(date) + "<small>" + wd(date) + "</small></b>";
      if (i == null) return h + '<span class="wx-ic">·</span><span class="wx-t muted">還沒預報・' + esc(f.avg[date.slice(5, 7)] || "") + "</span></li>";
      var rain = d.daily.precipitation_probability_max[i], wind = d.daily.wind_speed_10m_max[i];
      return h + '<span class="wx-ic" title="' + c[2] + '">' + c[1] + '</span><span class="wx-t"><em>' + Math.round(d.daily.temperature_2m_min[i]) + "°</em> / <em class=\"hi\">" +
        Math.round(d.daily.temperature_2m_max[i]) + "°</em> " + c[2] + '</span><span class="wx-x">' +
        (rain != null ? "☔ " + rain + "%" : "") + (wind != null ? "<br>💨 " + Math.round(wind) + " m/s" : "") + "</span></li>";
    }).join("");
    var note = !d ? "讀取預報中…" : d.err ? "預報讀不到，先看往年平均，或點下面的 Naver 天氣。" :
      "預報約 16 天內才有，越接近越準。更新於 " + new Date(d.at).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
    return '<ul class="wx">' + rows + '</ul><p class="muted small">' + esc(note) + "</p>";
  }
  function paintWx(f, d) { var el = document.getElementById("wx"); if (el) el.innerHTML = wxRows(f, d); }
  function loadWx(f) {
    var key = "wx:" + f.from + ":" + f.to, cached = null;
    try { cached = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    if (cached && Date.now() - cached.at < 3 * 3600000) { paintWx(f, cached); return; }
    if (cached) paintWx(f, cached);
    var today = todayKst(), lastFc = new Date(kst(today + "T12:00").getTime() + 15 * 86400000 + 9 * 3600000).toISOString().slice(0, 10);
    var end = f.to < lastFc ? f.to : lastFc;
    if (end < f.from) { paintWx(f, { at: Date.now(), daily: null }); return; }
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + f.lat + "&longitude=" + f.lon +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max" +
      "&wind_speed_unit=ms&timezone=Asia%2FSeoul&start_date=" + f.from + "&end_date=" + end;
    fetch(url).then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (j) {
      var d = { at: Date.now(), daily: j.daily };
      try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
      paintWx(f, d);
    }).catch(function () { if (!cached) paintWx(f, { at: Date.now(), err: true }); });
  }

  // ---------- 行前注意事項 ----------
  function prepView() {
    var tones = ["sky", "yellow", "pink", "lilac"];
    var pack = window.PACK && PACK.enabled ? '<section class="card has-st pack">' + H("check", "行李清單", "pink") +
      '<p class="muted small">自己的勾自己的，別人只看得到你勾了幾項。</p><div id="packbox"></div></section>' : "";
    if (pack) setTimeout(function () { PACK.paint(); PACK.load(); }, 0);
    var fc = T.prep.find(function (x) { return x.forecast; });
    if (fc) setTimeout(function () { loadWx(fc.forecast); }, 0);
    return pack + T.prep.map(function (sec, i) {
      return '<section class="card has-st prep">' + H(I.has(sec.icon) ? sec.icon : "bag", sec.title, tones[i % tones.length]) +
        (sec.lead ? "<p>" + esc(sec.lead) + "</p>" : "") +
        (sec.forecast ? '<div id="wx">' + wxRows(sec.forecast, null) + "</div>" : "") +
        (sec.rows ? '<table class="tbl">' + sec.rows.map(function (r) {
          return "<tr><td><b>" + esc(r[0]) + "</b></td><td>" + esc(r[1]) + "</td></tr>";
        }).join("") + "</table>" : "") +
        (sec.items ? "<ul>" + sec.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" : "") +
        (sec.links ? '<div class="links">' + sec.links.map(function (l) {
          return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
        }).join("") + "</div>" : "") +
        (sec.source ? '<p class="muted small">資料來源：' + sec.source.map(function (l) {
          return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
        }).join("、") + "</p>" : "") + "</section>";
    }).join("");
  }

  // ---------- 醫美：一步一題的選單＋全部比較表 ----------
  var BQ = [
    { q: "想改善什麼？", opts: [["lift", "輪廓拉提", "臉變緊、變小、線條明顯"], ["skin", "膚質改善", "毛孔、暗沉、細紋、痘疤"]], skip: "都想要" },
    { q: "可以接受恢復期嗎？", opts: [["none", "不要恢復期", "做完就能照常出門"], ["days", "可以紅腫幾天", "換比較明顯的效果"]], skip: "都可以" },
    { q: "希望維持多久？", opts: [["weeks", "幾週", "保養型，價格低"], ["months", "幾個月", ""], ["half", "半年以上", ""]], skip: "都可以" }
  ];
  var BKEY = ["goal", "rec", "last"];
  function bMatch(it, sel) {
    return sel.every(function (v, i) {
      if (!v || v === "any") return true;
      return i === 0 ? it.goal.indexOf(v) >= 0 : it[BKEY[i]] === v;
    });
  }
  function nt(n) { return n.toLocaleString("en-US"); }
  function twPrice(it) { return "NT$" + nt(it.twPrice[0]) + "–" + nt(it.twPrice[1]); }
  function krPrice(it) { return "₩" + it.krPrice[0] + "–" + it.krPrice[1] + " 萬"; }
  function krInTw(it) {
    var w = T.beauty.won;
    function r(n) { var v = n * w, u = v < 5000 ? 100 : 500; return nt(Math.round(v / u) * u); }
    return "約 NT$" + r(it.krPrice[0]) + "–" + r(it.krPrice[1]);
  }
  function bLabel(i, v) {
    var o = BQ[i].opts.filter(function (x) { return x[0] === v; })[0];
    return o ? o[1] : BQ[i].skip;
  }
  function bDoses(it) {
    if (!it.doses) return "";
    return '<div class="bdose"><b>' + esc(it.doseLabel || "劑量") + "怎麼選</b><ul>" + it.doses.map(function (d) {
      return "<li><span>" + esc(d[0]) + "</span>" + esc(d[1]) + "</li>";
    }).join("") + "</ul>" + (it.tip ? '<p class="btip">' + esc(it.tip) + "</p>" : "") + "</div>";
  }
  function bCard(it) {
    return '<article class="card bcard"><h3>' + esc(it.name) + "</h3>" +
      '<p class="btags">' + (it.now ? '<span class="tag now">' + I("bolt") + "當天有感</span>" : '<span class="tag">效果慢慢出來</span>') +
      (it.now && it.rec === "none" ? '<span class="tag d31">適合 12/31</span>' : "") +
      (it.rec === "days" ? '<span class="tag warn">有恢復期</span>' : "") + "</p>" +
      "<p>" + esc(it.what) + "</p>" +
      '<dl class="bdl"><dt>恢復期</dt><dd>' + esc(it.recText) + "</dd><dt>維持</dt><dd>" + esc(it.lastText) + "</dd><dt>劑量</dt><dd>" + esc(it.dose) + "</dd></dl>" + bDoses(it) +
      '<div class="bprice"><div><small>韓國</small><b>' + krPrice(it) + "</b><span>" + krInTw(it) + "</span></div>" +
      "<div><small>台灣</small><b>" + twPrice(it) + "</b></div></div>" +
      '<p class="bnames"><span>台灣叫：' + esc(it.tw) + '</span><span>韓國叫：<b lang="ko">' + esc(it.kr) + "</b>（" + esc(it.krRead) + "）</span></p></article>";
  }
  function beautyView(mode, parts) {
    var b = T.beauty, sel = mode === "pick" ? parts.slice(2, 5) : [], step = sel.length, all = mode === "all", cl = mode === "clinics";
    var h = '<nav class="seg three"><a href="#beauty" class="' + (all || cl ? "" : "on") + '">' + I("dice") + '一步步選</a><a href="#beauty/all" class="' + (all ? "on" : "") + '">' + I("star") + '全部療程</a><a href="#beauty/clinics" class="' + (cl ? "on" : "") + '">' + I("pin") + "找診所</a></nav>";
    if (cl) return h + clinicsView(parts[2] || "");

    if (all) {
      h += '<section class="card has-st">' + H("sparkle", "全部療程比較", "lilac") + '<div class="bscroll"><table class="btbl"><thead><tr><th>療程</th><th>台灣叫法</th><th>韓國叫法</th><th>台灣價</th><th>韓國價</th><th>發數／CC</th></tr></thead><tbody>' +
        [["lift", "輪廓拉提"], ["skin", "膚質改善"]].map(function (g) {
          return '<tr class="grp"><th>' + g[1] + '</th><td colspan="5"></td></tr>' + b.items.filter(function (it) { return it.goal[0] === g[0]; }).map(function (it) {
            return "<tr><th>" + esc(it.name) + (it.now && it.rec === "none" ? '<span class="tag d31">適合 12/31</span>' : "") + "</th><td>" + esc(it.tw) + '</td><td><span lang="ko">' + esc(it.kr) + "</span><small>" + esc(it.krRead) + "</small></td><td>" +
              twPrice(it) + "<small>" + esc(it.dose) + "</small></td><td>" + krPrice(it) + "<small>" + krInTw(it) + "</small></td><td>" + (it.doses ? esc(it.doses.map(function (d) { return d[0]; }).join("／")) : "—") + "</td></tr>";
          }).join("");
        }).join("") + '</tbody></table></div><p class="hint">表格可以左右滑</p></section>';
    } else if (step < BQ.length) {
      var q = BQ[step], base = "#beauty/pick" + sel.map(function (v) { return "/" + v; }).join("");
      h += '<section class="card bq"><div class="bstep">' + BQ.map(function (_, i) { return '<i class="' + (i < step ? "done" : i === step ? "cur" : "") + '"></i>'; }).join("") +
        "<span>" + (step + 1) + " / " + BQ.length + "</span></div><h2>" + esc(q.q) + "</h2>" +
        q.opts.map(function (o, i) {
          var n = b.items.filter(function (it) { return bMatch(it, sel.concat(o[0])); }).length;
          return (n ? '<a class="bopt" href="' + base + "/" + o[0] + '"' : '<span class="bopt off"') + ' style="--tone:var(--' + ["pink", "yellow", "sky"][i] + ')"><b>' + esc(o[1]) + "</b>" +
            (o[2] ? "<span>" + esc(o[2]) + "</span>" : "") + "<em>" + (n ? n + " 項" : "沒有符合的") + "</em>" + (n ? "</a>" : "</span>");
        }).join("") +
        '<div class="bnav">' + (step ? '<a class="btn" href="' + (step === 1 ? "#beauty" : "#beauty/pick/" + sel.slice(0, -1).join("/")) + '">' + I("prev") + "上一步</a>" : "<span></span>") +
        '<a class="btn skip" href="' + base + '/any">' + esc(q.skip) + I("next") + "</a></div></section>";
    } else {
      var list = b.items.filter(function (it) { return bMatch(it, sel); });
      h += '<section class="card bq done"><p class="bsel">' + sel.map(function (v, i) { return "<span>" + esc(bLabel(i, v)) + "</span>"; }).join("") + "</p>" +
        "<h2>" + (list.length ? "符合的有 " + list.length + " 項" : "沒有完全符合的") + "</h2>" +
        '<div class="bnav"><a class="btn" href="#beauty/pick/' + sel.slice(0, -1).join("/") + '">' + I("prev") + '上一步</a><a class="btn skip" href="#beauty">重新選</a></div></section>' +
        list.map(bCard).join("") + (list.length ? "" : '<p class="muted center">回上一步換個選項，或直接看全部。</p>');
    }

    h += '<section class="card has-st beauty">' + H("warn", "先知道", "yellow") + "<ul>" + b.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
      '<p class="muted small">價格是網路行情整理的概略區間，僅供參考，實際以診所報價為準。韓元換算用 ₩10,000 ≈ NT$' + b.won + "。" +
      (b.status ? "<br>" + esc(b.status) + "。" : "") + "</p>" +
      (b.source ? '<p class="muted small">資料來源：' + b.source.map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
      }).join("、") + "</p>" : "") + "</section>";
    return h;
  }

  // ---------- 醫美診所：9 家一起列，點小卡開詳細卡 ----------
  var CL = T.clinics || { items: [], areas: [], filters: [] };
  var CLINIC_ORDER = CL.items.map(function (c) { return c.id; });
  function clinic(id) { return CL.items.filter(function (c) { return c.id === id; })[0]; }
  function clArea(id) { var a = CL.areas.filter(function (x) { return x[0] === id; })[0]; return a || [id, id, "pin"]; }
  var CL_TONE = { haeundae: "a-haeundae", seomyeon: "a-seomyeon", daeyeon: "a-gwangan", nampo: "a-nampo" };
  function clPrice(c) {
    return c.price ? '<span class="cl-price" title="釜山醫美裡的相對價位">' + "$$$".slice(0, c.price) + "<i>" + "$$$".slice(c.price) + "</i></span>"
      : '<span class="cl-price none" title="查不到公開價">$?</span>';
  }
  function clKeep(c, f) { return !f || (f === "near" ? c.area === "haeundae" : !!c[f]); }
  function clTile(c) {
    var ar = clArea(c.area);
    return '<div class="tile cl-tile" style="--tone:var(--' + CL_TONE[c.area] + ')">' +
      '<a class="tile-link" href="#clinic/' + c.id + '"><span class="cl-top">' + I(ar[2]) + "<b>" + esc(ar[1]) + "</b>" + clPrice(c) + "</span>" +
      '<span class="tile-name">' + esc(c.name) + "</span>" +
      '<span class="cl-tags">' + c.tags.slice(0, 2).map(function (t) { return "<i>" + esc(t) + "</i>"; }).join("") + "</span></a>" +
      '<div class="tile-foot"><span class="tile-sub">' + (c.good.length) + " 好評" + (c.bad.length ? "・" + c.bad.length + " 注意" : "") + "</span>" + likeBtn("clinic-" + c.id) + "</div></div>";
  }
  function clinicsView(f) {
    f = CL.filters.some(function (x) { return x[0] === f; }) ? f : "";
    var h = '<nav class="pills small cl-f">' + CL.filters.map(function (x) {
      return '<a href="#beauty/clinics' + (x[0] ? "/" + x[0] : "") + '" class="' + (x[0] === f ? "on" : "") + '">' + I(x[2]) + esc(x[1]) + "</a>";
    }).join("") + "</nav>";
    if (f === "d11" || f === "sun") h += '<p class="muted small">' + (f === "d11" ? "1/1 是國定假日，還沒有一家公告，這些是平常假日也有開的，一定要先私訊確認。" : "1/3 是週日，林、高、洪在西面。") + "</p>";
    var list = CL.items.filter(function (c) { return clKeep(c, f); });
    if (list.length) h += '<div class="tiles">' + list.map(clTile).join("") + "</div>";
    if (!CL.items.some(function (c) { return clKeep(c, f); })) h += '<p class="muted center">沒有符合的，換個條件看看。</p>';
    h += '<p class="hint">點小卡看評價和原文連結，愛心可以直接按</p>';
    h += '<section class="card has-st beauty">' + H("warn", "先知道", "yellow") + "<ul>" + (CL.notes || []).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") +
      '<li>$ 是釜山醫美裡的相對價位，$? 是查不到公開價。</li></ul></section>';
    return h;
  }
  function clinicSheetHtml(id, dir) {
    var c = clinic(id), i = CLINIC_ORDER.indexOf(id), ar = clArea(c.area);
    var prev = CLINIC_ORDER[i - 1], next = CLINIC_ORDER[i + 1];
    function rows(list, cls) {
      return '<ul class="' + cls + '">' + list.map(function (g) {
        return "<li><span>" + esc(g[0]) + '</span><a href="' + esc(g[1]) + '" target="_blank" rel="noopener">看原文</a></li>';
      }).join("") + "</ul>";
    }
    return '<div class="sheet-bg" data-close></div>' +
      '<div class="sheet-card" role="dialog" aria-modal="true" aria-label="' + esc(c.name) + '" style="--tone:var(--' + CL_TONE[c.area] + ')">' +
      '<button class="sheet-x" data-close aria-label="關閉">✕</button>' +
      '<div class="sheet-in' + (dir ? " " + dir : "") + '">' +
      '<span class="sheet-area">' + I(ar[2]) + esc(ar[1]) + "</span>" +
      '<div class="cl-head"><h2>' + esc(c.name) + "</h2>" + clPrice(c) + "</div>" + '<p class="ko" lang="ko">' + esc(c.ko) + "</p>" +
      '<p class="sheet-short">' + esc(c.why) + "</p>" +
      '<div class="chips">' + c.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
      '<h3 class="cl-h good">' + I("heart") + "好評</h3>" + rows(c.good, "cl-rev good") +
      (c.bad.length ? '<h3 class="cl-h bad">' + I("warn") + "要注意</h3>" + rows(c.bad, "cl-rev bad") : '<p class="muted small">查不到具體負評（不代表沒有）。</p>') +
      '<p class="cl-where">' + I("pin") + "<span>" + esc(c.where) + "</span></p>" +
      '<h3 class="cl-h">' + I("won") + "價目</h3>" +
      (c.priceSrc ? '<p class="cl-src">' + esc(c.priceSrc) + "</p>" : "") +
      (c.prices && c.prices.length ? '<ul class="cl-prices">' + c.prices.map(function (p) {
        return "<li><span>" + esc(p[0]) + (p[2] ? "<small>" + esc(p[2]) + "</small>" : "") + "</span><b>" + esc(p[1]) + "</b></li>";
      }).join("") + "</ul>" : '<p class="muted small">查不到公開價目，要私訊問' + (c.links && c.links.length ? "（官方帳號在下面）" : "") + "。</p>") +
      (c.priceNote ? '<p class="cl-note">' + I("won") + "<span>" + esc(c.priceNote) + "</span></p>" : "") +
      (c.hours ? '<div class="sheet-hours">' + I("clock") + "<div><b>營業時間</b><span>" + esc(c.hours) + "</span><small>網路上查的，年假時間出發前一定要私訊確認</small></div></div>" : "") +
      (c.book ? '<p class="cl-note">' + I("check") + "<span>預約：" + esc(c.book) + "</span></p>" : "") +
      likeBtn("clinic-" + id) +
      '<div class="links"><a class="btn nv" href="' + naver(c.ko) + '" target="_blank" rel="noopener">' + I("pin") + "Naver 地圖</a>" + (c.links || []).map(function (l) {
        return '<a class="btn" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + I(/threads/.test(l[1]) ? "q" : "ticket") + esc(l[0]) + "</a>";
      }).join("") + "</div></div>" +
      '<nav class="sheet-nav">' +
      (prev ? '<a href="#clinic/' + prev + '" data-go="' + prev + '" aria-label="上一家">' + I("prev") + "</a>" : "<span></span>") +
      "<b>" + (i + 1) + " / " + CLINIC_ORDER.length + "</b>" +
      (next ? '<a href="#clinic/' + next + '" data-go="' + next + '" aria-label="下一家">' + I("next") + "</a>" : "<span></span>") +
      "</nav></div>";
  }

  // ---------- 路由＋切頁動畫 ----------
  var views = { overview: overview, days: daysView, map: mapView, spots: spotsView, todo: todoView, prep: prepView, beauty: beautyView };
  var prevTab = null, prevDay = -1, prevBeauty = null, prevBStep = 0;
  function center(box, el, smooth) {
    if (!box || !el) return;
    var left = el.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft - (box.clientWidth - el.offsetWidth) / 2;
    try { box.scrollTo({ left: left, behavior: smooth ? "smooth" : "auto" }); } catch (e) { box.scrollLeft = left; }
  }
  var pageHash = null;                       // 現在畫在底下的那一頁
  var sheetEl = document.createElement("div"); sheetEl.id = "sheet"; sheetEl.hidden = true; document.body.appendChild(sheetEl);
  var sheetId = null, sheetPushed = false;

  function route() {
    var hash = location.hash.slice(1) || "overview";
    var parts = hash.split("/");
    if (parts[0] === "spots" && T.spots[parts[1]]) { location.replace("#spot/" + parts[1]); return; }   // 舊連結
    if (parts[0] === "alts" || (parts[0] === "spots" && parts[1] === "free")) { location.replace("#spots"); return; }   // 舊的備選分頁
    if (parts[0] === "spot" && T.spots[parts[1]]) {
      if (pageHash === null) render("spots");           // 直接開景點連結：底下先放景點頁
      else if (sheetId === null) sheetPushed = true;
      openSheet(parts[1], "spot");
      return;
    }
    if (parts[0] === "clinic" && clinic(parts[1])) {
      if (pageHash === null) render("beauty/clinics");  // 直接開診所連結：底下先放診所頁
      else if (sheetId === null) sheetPushed = true;
      openSheet(parts[1], "clinic");
      return;
    }
    if (sheetId !== null) { hideSheet(); if (hash === pageHash) return; }   // 關掉卡片，底下那頁不用重畫
    render(hash);
  }
  function render(hash) {
    var parts = hash.split("/");
    var tab = views[parts[0]] ? parts[0] : "overview";
    var oldPills = app.querySelector(".pills"), keep = oldPills && tab === prevTab ? oldPills.scrollLeft : null;

    // 每日行程換日期：往後往前滑入；其他：卡片依序浮上來
    var anim = "enter";
    if (tab === "days") {
      var idx = dayIndex(parts[1] || defaultDay());
      if (prevTab === "days" && prevDay >= 0 && idx !== prevDay) anim = idx > prevDay ? "slide-next" : "slide-prev";
      prevDay = idx;
    }
    if (tab === "beauty" && prevTab === "beauty" && parts[1] !== "all" && prevBeauty !== "all") {
      var bs = parts[1] === "pick" ? parts.length - 2 : 0;
      if (bs !== prevBStep) anim = bs > prevBStep ? "slide-next" : "slide-prev";
    }
    if (tab === "beauty") { prevBeauty = parts[1]; prevBStep = parts[1] === "pick" ? parts.length - 2 : 0; }
    app.className = "";
    app.innerHTML = views[tab](parts[1], parts);
    void app.offsetWidth;
    app.className = anim;

    var tabs = document.getElementById("tabs");
    tabs.querySelectorAll("a").forEach(function (a) { a.classList.toggle("on", a.dataset.tab === tab); });
    center(tabs, tabs.querySelector(".on"), prevTab !== null);
    var pills = app.querySelector(".pills");
    if (pills && keep !== null) pills.scrollLeft = keep;
    if (pills) center(pills, pills.querySelector(".on"), keep !== null);

    if (!(tab === "spots" && /^area-/.test(parts[1] || ""))) window.scrollTo(0, 0);
    if (window.LIKES) { LIKES.paint(app); paintRank(); }
    prevTab = tab; pageHash = hash;
  }

  var sheetKind = "spot";
  function sheetOrder() { return sheetKind === "clinic" ? CLINIC_ORDER : SPOT_ORDER; }
  function openSheet(id, kind) {
    if (kind !== sheetKind && sheetId !== null) sheetId = null;
    sheetKind = kind || "spot";
    var O = sheetOrder(), i = O.indexOf(id), old = sheetId === null ? -1 : O.indexOf(sheetId);
    var dir = old < 0 || old === i ? "" : i > old ? "in-next" : "in-prev";
    sheetEl.innerHTML = sheetKind === "clinic" ? clinicSheetHtml(id, dir) : sheetHtml(id, dir);
    sheetEl.className = old < 0 ? "opening" : "";
    sheetEl.hidden = false;
    document.documentElement.classList.add("sheet-open");
    sheetId = id;
    if (window.LIKES) LIKES.paint(sheetEl);
  }
  function hideSheet() {
    sheetEl.hidden = true; sheetEl.innerHTML = "";
    document.documentElement.classList.remove("sheet-open");
    sheetId = null; sheetPushed = false;
  }
  function closeSheet() {
    if (sheetId === null) return;
    if (sheetPushed) history.back(); else location.replace("#" + (pageHash || (sheetKind === "clinic" ? "beauty/clinics" : "spots")));
  }
  function goSpot(step) {
    var O = sheetOrder(), next = O[O.indexOf(sheetId) + step];
    if (next) { location.replace("#" + sheetKind + "/" + next); return; }
    var card = sheetEl.querySelector(".sheet-in"); if (!card) return;
    card.classList.remove("shake", "in-next", "in-prev"); void card.offsetWidth; card.classList.add("shake");
    buzz(30);
  }
  sheetEl.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { e.preventDefault(); closeSheet(); return; }
    var go = e.target.closest("[data-go]");
    if (go) { e.preventDefault(); location.replace("#" + sheetKind + "/" + go.dataset.go); }
  });
  document.addEventListener("keydown", function (e) {
    if (sheetId === null) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "ArrowRight") goSpot(1);
    if (e.key === "ArrowLeft") goSpot(-1);
  });
  // 卡片裡左右滑：上一個／下一個景點
  var hx = null, hy = 0;
  sheetEl.addEventListener("touchstart", function (e) {
    hx = null;
    if (e.touches.length !== 1 || e.target.closest(".igrow")) return;
    hx = e.touches[0].clientX; hy = e.touches[0].clientY;
  }, { passive: true });
  sheetEl.addEventListener("touchend", function (e) {
    if (hx === null) return;
    var t = e.changedTouches[0], dx = t.clientX - hx, dy = t.clientY - hy; hx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) goSpot(dx < 0 ? 1 : -1);
  }, { passive: true });

  function paintRank() {
    var el = document.getElementById("rank"); if (!el) return;
    if (!LIKES.isLoaded()) { el.innerHTML = '<p class="muted small">載入中…</p>'; return; }
    var r = LIKES.ranking().filter(function (x) { return T.spots[x.spot]; }).slice(0, 8);
    el.innerHTML = r.length ? '<ol class="rank">' + r.map(function (x) {
      return '<li><a href="#spot/' + x.spot + '">' + esc(T.spots[x.spot].name) + "</a> " + dots(x.who) + "</li>";
    }).join("") + "</ol>" : '<p class="muted small">還沒有人按愛心。</p>';
  }
  if (window.LIKES) LIKES.onChange(paintRank);
  window.addEventListener("hashchange", route);

  // 複製地址
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) {
      var ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); } finally { ta.remove(); }
    });
  }
  app.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]"); if (!c) return;
    copyText(c.dataset.copy).then(function () {
      app.querySelectorAll(".addr.done").forEach(function (x) { if (x !== c) x.classList.remove("done"); });
      c.classList.remove("done"); void c.offsetWidth; c.classList.add("done");
      c.querySelector("i").innerHTML = I("check") + "已複製"; buzz(15);
      clearTimeout(c._t); c._t = setTimeout(function () { c.classList.remove("done"); c.querySelector("i").innerHTML = I("check") + "複製"; }, 1800);
    }).catch(function () { c.classList.add("sel"); });
  });
  // Naver 地圖：手機先試著開 App，沒裝就留在網頁版
  app.addEventListener("click", function (e) {
    var a = e.target.closest("[data-nmap]"); if (!a || !/Android|iPhone|iPad/i.test(navigator.userAgent)) return;
    e.preventDefault();
    var web = a.href, left = false;
    function gone() { left = true; }
    document.addEventListener("visibilitychange", gone, { once: true });
    window.addEventListener("pagehide", gone, { once: true });
    location.href = "nmap://search?query=" + encodeURIComponent(a.dataset.nmap) + "&appname=io.github.kayastaygold.busan";
    setTimeout(function () { if (!left && !document.hidden) location.href = web; }, 1200);
  });

  app.addEventListener("click", function (e) {
    var j = e.target.closest("[data-jump]"); if (!j) return;
    e.preventDefault();
    var el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
  });

  // 每日行程：左右滑換日期，滑到頭會搖一下
  function goDay(step) {
    var next = T.days[prevDay + step];
    if (next) { location.hash = "days/" + next.date; return; }
    var head = app.querySelector(".dayhead"); if (!head) return;
    head.classList.remove("shake"); void head.offsetWidth; head.classList.add("shake");
    buzz(30);
  }
  var sx = null, sy = 0;
  app.addEventListener("touchstart", function (e) {
    sx = null;
    if (prevTab !== "days" || e.touches.length !== 1 || e.target.closest(".pills, .igrow")) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  app.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) goDay(dx < 0 ? 1 : -1);
  }, { passive: true });

  // 分頁圖示、頁尾
  document.querySelectorAll("#tabs a").forEach(function (a) { a.innerHTML = I(TAB_ICON[a.dataset.tab]) + "<span>" + a.textContent + "</span>"; });
  document.getElementById("foot").innerHTML =
    '<svg viewBox="0 0 150 14" aria-hidden="true"><path d="M3 11l9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8" fill="none" stroke="#16130f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    "最後更新 " + esc(T.updated) + "・時間皆為韓國時間";
  route();
})();
