/* Free Data Tools — widget runtime (no dependencies)
   Each tool page sets window.TOOL before this script loads. */
(function () {
  "use strict";
  var TOOL = window.TOOL || null;

  /* ---------- analytics (GA4 events through the page's gtag) ----------
     The <head> tag skips Google Analytics entirely when navigator.webdriver is true and leaves a no-op
     gtag(), so these calls are harmless there. Params never include anything the visitor typed.
     Key events to mark in GA4 admin: outbound_apify, copy_input, run_tool, guide_to_tool, partner_click. */
  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); } catch (e) { /* analytics must never break the page */ }
  }
  function pageToolId() { return (TOOL && TOOL.id) || (document.body && document.body.getAttribute("data-tool-id")) || ""; }
  function isLiveTool() { return !!(TOOL && /^live-/.test(TOOL.mode || "")); }
  // first matching ancestor wins (most specific first)
  var LINK_POSITIONS = [
    [".masthead", "nav"], [".foot", "footer"], [".guide-cta", "guide-cta"], [".guide-end", "guide-end"],
    [".guide-quick", "guide-answers"], [".guide-body", "guide-body"], [".cta", "cta"], [".disclaimer", "disclaimer"],
    [".term-out", "widget"], [".faq", "faq"], [".related", "related"], [".hero", "hero"], [".prose", "body"],
  ];
  function linkPosition(a) {
    var explicit = a.closest("[data-pos]");
    if (explicit) return explicit.getAttribute("data-pos");
    for (var i = 0; i < LINK_POSITIONS.length; i++) if (a.closest(LINK_POSITIONS[i][0])) return LINK_POSITIONS[i][1];
    return "other";
  }
  var NOT_TOOL_PATHS = { guides: 1, category: 1, about: 1, assets: 1, og: 1, data: 1 };
  function onLinkClick(e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var url;
    try { url = new URL(a.getAttribute("href"), location.href); } catch (err) { return; }
    var pos = linkPosition(a);
    // referral-partner links (crypto pages only) carry data-partner; data-track-url keeps typed addresses out of GA
    var partner = a.getAttribute("data-partner");
    if (partner) {
      var pp = { partner: partner, link_position: pos, link_url: a.getAttribute("data-track-url") || (url.hostname + url.pathname), transport_type: "beacon" };
      var ptid = pageToolId();
      if (ptid) pp.tool_id = ptid;
      track("partner_click", pp);
      return;
    }
    if (/(^|\.)apify\.com$/i.test(url.hostname)) {
      if (pos === "cta" && url.hash === "#pricing") pos = "cta-pricing";
      var p = { link_position: pos, link_url: url.hostname + url.pathname, transport_type: "beacon" };
      var tid = pageToolId();
      if (tid) p.tool_id = tid;
      track("outbound_apify", p);
      markCtaClicked(); // the visitor already went to Apify from this page: never show the slide-in here again
      return;
    }
    // guide page -> one of the tool pages (/<tool-id>/ on this site)
    if (url.origin === location.origin && document.querySelector("article.guide")) {
      var m = url.pathname.match(/^\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(?:index\.html)?$/);
      if (m && !NOT_TOOL_PATHS[m[1]]) track("guide_to_tool", { tool_id: m[1], link_position: pos, transport_type: "beacon" });
    }
  }
  // capture phase: runs before navigation for same-tab links, and for target=_blank links too
  document.addEventListener("click", onLinkClick, true);

  /* ---------- slide-in "Run this exact query on Apify" (tool + guide pages only) ----------
     Server-rendered as <aside id="slidein" hidden> inside an aria-live="polite" wrapper. Shown once the reader
     scrolls past ~50% of the page or after ~25 s of engaged time (tab visible, after a first interaction),
     never while an inline Apify CTA is on screen. Never shown to navigator.webdriver browsers, after a
     dismissal (site-wide, localStorage), or after an apify.com link was clicked on this page. No focus trap:
     it only takes focus if the visitor tabs into it; Esc or the close button dismisses it. */
  var SI_DISMISSED = "dt_slidein_dismissed", SI_CLICKED = "dt_cta_clicked:";
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode / blocked storage */ } }
  var ctaClickedHere = false, slideHide = null;
  function markCtaClicked() {
    ctaClickedHere = true;
    lsSet(SI_CLICKED + location.pathname, "1");
    if (slideHide) slideHide(null);
  }
  function initSlideIn() {
    var box = document.getElementById("slidein");
    if (!box || navigator.webdriver) return;
    if (lsGet(SI_DISMISSED) || lsGet(SI_CLICKED + location.pathname)) return;
    var shown = false, done = false, engaged = 0, interacted = false, tick = null;
    var pageType = document.querySelector("article.guide") ? "guide" : "tool";
    var barMode = window.matchMedia ? window.matchMedia("(max-width: 1359px)") : { matches: false };
    function inlineCtaOnScreen() {
      var els = document.querySelectorAll(".cta, .run-cta, .postrun");
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.height && r.top < window.innerHeight && r.bottom > 0) return true;
      }
      return false;
    }
    function pad() {
      // bottom bar on small screens: reserve its height so it never covers the end of the page
      document.body.style.paddingBottom = shown && !done && barMode.matches ? box.offsetHeight + "px" : "";
    }
    function show(trigger) {
      if (shown || done || ctaClickedHere || inlineCtaOnScreen()) return;
      shown = true;
      box.hidden = false;
      document.body.classList.add("slidein-on");
      pad();
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("is-in"); }); });
      var p = { trigger: trigger, page_type: pageType };
      var tid = pageToolId();
      if (tid) p.tool_id = tid;
      track("slidein_shown", p);
      stop();
    }
    function hide(method) {
      if (done) return;
      done = true;
      stop();
      if (!shown) return;
      var hadFocus = box.contains(document.activeElement);
      box.classList.remove("is-in");
      setTimeout(function () { box.hidden = true; document.body.classList.remove("slidein-on"); pad(); }, 260);
      if (method) {
        lsSet(SI_DISMISSED, String(Date.now()));
        var p = { method: method, page_type: pageType };
        var tid = pageToolId();
        if (tid) p.tool_id = tid;
        track("slidein_dismiss", p);
      }
      if (hadFocus) { var m = document.querySelector("main"); if (m) { m.setAttribute("tabindex", "-1"); m.focus({ preventScroll: true }); } }
    }
    slideHide = hide;
    function onScroll() {
      interacted = true;
      if (shown || done) return;
      var d = document.documentElement;
      var max = Math.max(d.scrollHeight, document.body.scrollHeight);
      if (max > 0 && (window.scrollY + window.innerHeight) / max >= 0.5) show("scroll");
    }
    function onInteract() { interacted = true; }
    function stop() {
      if (tick) { clearInterval(tick); tick = null; }
      window.removeEventListener("scroll", onScroll);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { window.addEventListener(ev, onInteract, { passive: true, once: true }); });
    tick = setInterval(function () {
      if (document.visibilityState !== "visible" || !interacted) return;
      engaged++;
      if (engaged >= 25) show("time");
    }, 1000);
    box.querySelector(".slidein-x").addEventListener("click", function () { hide("button"); });
    document.addEventListener("keydown", function (e) { if ((e.key === "Escape" || e.key === "Esc") && shown && !done) hide("esc"); });
    if (barMode.addEventListener) barMode.addEventListener("change", pad);
    window.addEventListener("resize", pad);
  }

  /* ---------- post-run CTA (live tools): real counts from the API, neutral wording when there is none ---------- */
  function fmtN(n) { try { return Number(n).toLocaleString("en-US"); } catch (e) { return String(n); } }
  function postRunCTA(out, o) {
    var pr = TOOL && TOOL.postRun;
    if (!pr || !out) return;
    var box = el("div", "postrun");
    box.setAttribute("data-pos", "post-run");
    var msg;
    if (typeof o.matched === "number" && isFinite(o.matched) && o.matched > 0) {
      msg = o.matched <= o.shown
        ? o.lead + " " + fmtN(o.matched) + " " + o.noun + ", and this page shows all of them. " + (o.allShownAction || "Run it on a schedule and export it as JSON or CSV on Apify.")
        : o.lead + " " + (o.approx ? "about " : "") + fmtN(o.matched) + " " + o.noun + "; this page shows " + o.shown + ". " + o.action;
    } else {
      msg = o.neutral;
    }
    box.appendChild(el("p", "pr-t", msg));
    var acts = el("div", "pr-actions");
    var a = el("a", "btn btn-primary", "Open the " + pr.actorName + " actor on Apify ");
    a.href = pr.actorHref; a.target = "_blank"; a.rel = pr.actorRel || "sponsored nofollow noopener";
    var arr = el("span", "arr", "→"); a.appendChild(arr);
    acts.appendChild(a);
    var c = el("a", "pr-copy", "Copy this run's input ↓");
    c.href = "#run-it";
    acts.appendChild(c);
    box.appendChild(acts);
    box.appendChild(el("p", "pr-f", "The input box below now holds this exact run: copy it, open the actor, paste it and start. " + pr.freeTier));
    out.appendChild(box);
  }

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }

  /* @partner-links:start — pure (no DOM); unit-tested by _test_partner_links.mjs, which evaluates this block.
     Mirrors mev-pair-scanner's parsePairRef: "chain:address" overrides per row, bare 0x addresses use the
     default chain, bare base58 is Solana. Only chains in partner.networks get a link; anything else is skipped. */
  var EVM_ADDR_RE = /^0x[0-9a-fA-F]{40}$/, SOL_ADDR_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  function partnerUrl(p, path) {
    var u = String(p.base).replace(/\/+$/, "") + (path.charAt(0) === "/" ? path : "/" + path);
    var h = u.indexOf("#"), frag = h >= 0 ? u.slice(h) : "";
    if (h >= 0) u = u.slice(0, h);
    if (/[?&]ref=/.test(u)) return u + frag;
    return u + (u.indexOf("?") >= 0 ? "&" : "?") + "ref=" + encodeURIComponent(p.ref) + frag;
  }
  function partnerDeepLinks(p, raw, defaultChain, asPool, max) {
    var items = (Array.isArray(raw) ? raw.join(",") : String(raw == null ? "" : raw)).split(/[\s,]+/);
    var nets = (p && p.networks) || {}, out = [], seen = {};
    var host = String(p.base).replace(/^https?:\/\//, "").replace(/\/+$/, "");
    for (var i = 0; i < items.length && out.length < (max || 5); i++) {
      var s = String(items[i] == null ? "" : items[i]).trim();
      if (!s) continue;
      var chain = null, addr = s, c = s.indexOf(":");
      if (c > 0 && c < s.length - 1) { chain = s.slice(0, c).trim().toLowerCase(); addr = s.slice(c + 1).trim(); }
      else if (EVM_ADDR_RE.test(s)) chain = String(defaultChain || "ethereum").toLowerCase();
      else if (SOL_ADDR_RE.test(s)) chain = "solana";
      else continue;
      var net = Object.prototype.hasOwnProperty.call(nets, chain) ? nets[chain] : null;
      if (!net) continue;                                                   // chain Defined can't chart → no link
      if (net === "sol" ? !SOL_ADDR_RE.test(addr) : !EVM_ADDR_RE.test(addr)) continue;
      if (net !== "sol") addr = addr.toLowerCase();                         // EVM is case-insensitive; base58 is NOT
      if (seen[net + "/" + addr]) continue;
      seen[net + "/" + addr] = 1;
      var path = asPool ? "/" + net + "/" + addr : "/token/" + net + "/" + addr;
      out.push({ net: net, address: addr, kind: asPool ? "pool" : "token", url: partnerUrl(p, path),
        short: addr.slice(0, 6) + "…" + addr.slice(-4),
        trackUrl: host + (asPool ? "/" + net : "/token/" + net) });              // analytics never sees the address
    }
    return out;
  }
  /* @partner-links:end */

  /* @cell-text:start — pure (no DOM); build.mjs and _verify_all.mjs evaluate this block for the static tables.
     Sample values as readable text: lists are joined, objects show their obvious name field, else compact JSON. */
  function cellText(v) {
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    if (Array.isArray(v)) return v.map(cellText).filter(Boolean).join(", ");
    var names = ["title", "name", "webName", "planName", "label"];
    for (var i = 0; i < names.length; i++) {
      var x = v[names[i]];
      if ((typeof x === "string" && x) || typeof x === "number") return String(x);
    }
    return JSON.stringify(v);
  }
  /* @cell-text:end */

  function highlightJSON(obj) {
    var json = JSON.stringify(obj, null, 2);
    return esc(json)
      .replace(/(&quot;[^&]*?&quot;)(\s*:)/g, '<span class="k">$1</span>$2')
      .replace(/:\s*(&quot;.*?&quot;)/g, ': <span class="s">$1</span>')
      .replace(/:\s*(-?\d+(?:\.\d+)?)/g, ': <span class="n">$1</span>')
      .replace(/:\s*(true|false|null)/g, ': <span class="n">$1</span>');
  }

  function collectFields() {
    var out = {};
    $all("[data-key]").forEach(function (inp) {
      var k = inp.getAttribute("data-key");
      var v = inp.value;
      if (v === "" || v == null) return;
      if (inp.getAttribute("data-type") === "number") v = Number(v);
      var dt = inp.getAttribute("data-type");
      if (dt === "list") v = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
      // urls: Apify requestListSources shape [{ url }]; URLs may be separated by commas, spaces or newlines
      if (dt === "urls") v = v.split(/[\s,]+/).map(function (x) { return x.trim(); }).filter(Boolean).map(function (u) { return { url: u }; });
      // json: select option values are JSON (true/false, or an array of enum values)
      if (dt === "json") { try { v = JSON.parse(v); } catch (e) { return; } }
      if (Array.isArray(v) && !v.length) return;
      out[k] = v;
    });
    return out;
  }

  function buildInput() {
    var base = {};
    if (TOOL && TOOL.inputTemplate) base = JSON.parse(JSON.stringify(TOOL.inputTemplate));
    var f = collectFields();
    for (var k in f) base[k] = f[k];
    return base;
  }

  function renderJSON() {
    var panel = $("#json-code");
    if (!panel) return;
    var input = buildInput();
    panel.innerHTML = highlightJSON(input);
  }

  /* "Free: run this yourself" block: links and scripts for the original source, rebuilt from the form values.
     assets/diy.js (loaded only on pages that have the block) builds and escapes the HTML. Nothing here is tracked. */
  function renderDIY() {
    var out = $("#diy-out");
    if (!out || typeof DIY === "undefined") return;
    var r = DIY.build(TOOL.id, buildInput());
    out.innerHTML = r ? DIY.html(r) : '<p class="diy-ex">There is no free version for these exact values. Try a different value in the form above.</p>';
  }
  function wireDIY() {
    var out = $("#diy-out");
    if (!out) return;
    renderDIY();
    out.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-diy-copy]") : null;
      if (!btn) return;
      navigator.clipboard.writeText(btn.parentNode.querySelector("code").textContent).then(function () {
        btn.classList.add("copied"); btn.textContent = "copied ✓";
        setTimeout(function () { btn.classList.remove("copied"); btn.textContent = "copy"; }, 1600);
      });
    });
  }

  function wireCopy() {
    var btn = $("#copy-json");
    if (!btn) return;
    btn.addEventListener("click", function () {
      track("copy_input", { tool_id: pageToolId(), live: isLiveTool() ? "true" : "false" });
      // live runners put their run-specific input in window.__ctaInput (shown in the panel) — copy exactly that
      var txt = JSON.stringify(window.__ctaInput || buildInput(), null, 2);
      navigator.clipboard.writeText(txt).then(function () {
        btn.classList.add("copied"); var o = btn.textContent; btn.textContent = "copied ✓";
        setTimeout(function () { btn.classList.remove("copied"); btn.textContent = o; }, 1600);
      });
    });
  }

  /* ---------- live: Greenhouse hiring snapshot ---------- */
  var SIGNALS = [
    { key: "expanding-sales", words: ["sales", "account executive", "ae,", "revenue", "business development", "bdr", "sdr", "gtm", "go-to-market"] },
    { key: "engineering-build-out", words: ["engineer", "developer", "software", "swe", "backend", "frontend", "infrastructure", "platform", "devops", "sre"] },
    { key: "data-and-ai-push", words: ["data", "machine learning", "ml ", "ai ", "analytics", "scientist"] },
    { key: "marketing-ramp", words: ["marketing", "growth", "demand gen", "content", "brand", "seo"] },
    { key: "exec-hiring", words: ["head of", "vp ", "director", "chief", "lead "] },
    { key: "ops-scale", words: ["operations", "support", "success", "recruit", "people", "finance", "legal"] },
  ];
  function classify(titles) {
    var counts = {};
    SIGNALS.forEach(function (s) { counts[s.key] = 0; });
    titles.forEach(function (t) {
      var lt = " " + t.toLowerCase() + " ";
      SIGNALS.forEach(function (s) { if (s.words.some(function (w) { return lt.indexOf(w) > -1; })) counts[s.key]++; });
    });
    var best = null;
    for (var k in counts) if (best === null || counts[k] > counts[best]) best = k;
    return { signal: best, count: counts[best], all: counts };
  }

  function runGreenhouse() {
    var status = $("#status"), out = $("#results");
    var tokenInp = $("[data-gh-token]");
    var token = (tokenInp && tokenInp.value.trim().toLowerCase()) || "";
    if (!token) { status.innerHTML = '<span class="err">Enter a company board name first (e.g. stripe).</span>'; return; }
    status.innerHTML = '<span class="run">› fetching ' + esc(token) + ' open roles…</span>';
    out.innerHTML = "";
    var url = "https://boards-api.greenhouse.io/v1/boards/" + encodeURIComponent(token) + "/jobs?content=false";
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status === 404 ? "No public Greenhouse board for '" + token + "'. Try stripe, airbnb, gitlab, figma…" : "HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      var jobs = (data && data.jobs) || [];
      if (!jobs.length) { status.innerHTML = '<span class="err">Board found but no open roles.</span>'; return; }
      var titles = jobs.map(function (j) { return j.title || ""; });
      var locs = {};
      jobs.forEach(function (j) { var l = (j.location && j.location.name) || "—"; locs[l] = (locs[l] || 0) + 1; });
      var topLocs = Object.keys(locs).sort(function (a, b) { return locs[b] - locs[a]; }).slice(0, 3);
      var c = classify(titles);
      status.innerHTML = '<span class="ok">✓ ' + jobs.length + ' open roles · live from Greenhouse</span>';
      var head = el("div", "result-item");
      head.innerHTML = '<div class="rt">' + esc(token) + ' is hiring — <span class="signal-pill">' + esc(c.signal) + '</span></div>' +
        '<div class="rm"><span><b>' + jobs.length + '</b> open roles</span><span>top locations: <b>' + topLocs.map(esc).join("</b>, <b>") + '</b></span></div>';
      out.appendChild(head);
      var ul = el("ul", "result-list");
      jobs.slice(0, 8).forEach(function (j) {
        var li = el("li", "result-item");
        li.innerHTML = '<div class="rt">' + esc(j.title) + '</div><div class="rm"><span>' + esc((j.location && j.location.name) || "—") + '</span><span>updated <b>' + esc((j.updated_at || "").slice(0, 10)) + '</b></span></div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      if (jobs.length > 8) { var more = el("div", "term-hint"); more.style.marginTop = "12px"; more.textContent = "+ " + (jobs.length - 8) + " more roles. The actor pulls them all, for every company you list, with optional AI intent tags and change tracking between runs."; out.appendChild(more); }
      // feed the CTA input with this company
      var tmpl = (TOOL && TOOL.inputTemplate) || {};
      var demoBox = $("#json-code");
      if (demoBox) { var inp = JSON.parse(JSON.stringify(tmpl)); inp.atsTargets = ["greenhouse:" + token]; /* actor schema: stringList of 'platform:slug' */ demoBox.innerHTML = highlightJSON(inp); window.__ctaInput = inp; }
      // the board endpoint returns every open job in one response, so jobs.length is the real total
      postRunCTA(out, { lead: "This Greenhouse board lists", matched: jobs.length, approx: false, shown: Math.min(8, jobs.length), noun: "open roles",
        action: "Pull every role (and other companies' boards, with weekly changes) on Apify.",
        allShownAction: "Track this board, or many companies at once, with weekly change alerts on Apify." });
    }).catch(function (e) {
      status.innerHTML = '<span class="err">' + esc(e.message) + '</span>';
    });
  }

  /* read a value from a field marked with a custom data-attribute, e.g. data-hn-query */
  function fieldAttr(name) { var i = $("[data-" + name + "]"); return i ? (i.value || "").trim() : ""; }
  function setCTA(inp) { var box = $("#json-code"); if (box) { box.innerHTML = highlightJSON(inp); window.__ctaInput = inp; } }

  /* ---------- live: Hacker News search (Algolia API, CORS-open) ---------- */
  function runHackerNews() {
    var status = $("#status"), out = $("#results");
    var q = fieldAttr("hn-query");
    var tag = fieldAttr("hn-tags") || "story";
    var sort = fieldAttr("hn-sort") || "relevance";
    var minp = parseInt(fieldAttr("hn-minpoints"), 10) || 0;
    if (!q) { status.innerHTML = '<span class="err">Enter a keyword to search (e.g. Claude, GPT-5, rust).</span>'; return; }
    status.innerHTML = '<span class="run">› searching Hacker News for "' + esc(q) + '"…</span>';
    out.innerHTML = "";
    var base = sort === "date" ? "search_by_date" : "search";
    var url = "https://hn.algolia.com/api/v1/" + base + "?query=" + encodeURIComponent(q) + "&tags=" + encodeURIComponent(tag) + "&hitsPerPage=20";
    if (minp > 0) url += "&numericFilters=" + encodeURIComponent("points>=" + minp);
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HN Algolia API returned HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      var hits = (data && data.hits) || [];
      if (!hits.length) { status.innerHTML = '<span class="err">No matches for "' + esc(q) + '" with these filters. Try a broader keyword or lower min points.</span>'; }
      else { status.innerHTML = '<span class="ok">✓ ' + hits.length + ' live results · Hacker News (Algolia API)</span>'; }
      var ul = el("ul", "result-list");
      hits.slice(0, 10).forEach(function (h) {
        var li = el("li", "result-item");
        var title = h.title || h.story_title || h.comment_text || "(untitled)";
        var hnUrl = "https://news.ycombinator.com/item?id=" + h.objectID;
        li.innerHTML = '<div class="rt">' + esc(title) + '</div><div class="rm">' +
          '<span>points: <b>' + (h.points != null ? h.points : 0) + '</b></span>' +
          '<span>comments: <b>' + (h.num_comments != null ? h.num_comments : 0) + '</b></span>' +
          '<span>by <b>' + esc(h.author || "—") + '</b></span>' +
          '<span>' + esc((h.created_at || "").slice(0, 10)) + '</span></div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      var note = el("div", "term-hint"); note.style.marginTop = "12px";
      note.textContent = "↑ Live from the public HN Algolia API (the same source the actor uses). The actor adds 9 modes — full nested comment trees, user histories, the monthly Who-is-hiring parser, date/score/domain filters — and exports JSON/CSV/API at scale.";
      out.appendChild(note);
      setCTA({ mode: "search", searchQuery: q, sortSearchBy: sort, searchTags: [tag], minScore: minp, maxItems: 30 });
      // nbHits is Algolia's total for this query; it is an estimate when exhaustiveNbHits is false
      if (hits.length) postRunCTA(out, { lead: "Your search matched", matched: data.nbHits, approx: data.exhaustiveNbHits === false,
        shown: Math.min(10, hits.length), noun: "Hacker News " + (tag === "comment" ? "comments" : tag === "story" ? "stories" : "items"),
        action: "Export all of them on Apify: set maxItems in the input below (it starts at 30).",
        neutral: "This page shows the first " + Math.min(10, hits.length) + " matches. Export the full result set on Apify." });
    }).catch(function (e) { status.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; });
  }

  /* ---------- live: App Store top charts (Apple iTunes RSS, CORS-open) ---------- */
  function runAppStore() {
    var status = $("#status"), out = $("#results");
    var cc = (fieldAttr("as-country") || "us").toLowerCase();
    var chart = fieldAttr("as-chart") || "top-free";
    var feedMap = { "top-free": "topfreeapplications", "top-paid": "toppaidapplications", "top-grossing": "topgrossingapplications" };
    var feed = feedMap[chart] || "topfreeapplications";
    status.innerHTML = '<span class="run">› fetching App Store ' + esc(chart) + ' — ' + esc(cc.toUpperCase()) + '…</span>';
    out.innerHTML = "";
    var url = "https://itunes.apple.com/" + encodeURIComponent(cc) + "/rss/" + feed + "/limit=25/json";
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("Apple iTunes RSS returned HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      var entries = (data && data.feed && data.feed.entry) || [];
      if (!Array.isArray(entries)) entries = [entries];
      if (!entries.length) { status.innerHTML = '<span class="err">No chart data for "' + esc(cc) + '". Try a valid 2-letter country code (us, gb, de, jp…).</span>'; return; }
      status.innerHTML = '<span class="ok">✓ live App Store ' + esc(chart) + ' · ' + esc(cc.toUpperCase()) + '</span>';
      var ul = el("ul", "result-list");
      entries.slice(0, 10).forEach(function (e2, i) {
        var li = el("li", "result-item");
        var name = (e2["im:name"] && e2["im:name"].label) || "—";
        var dev = (e2["im:artist"] && e2["im:artist"].label) || "—";
        var cat = (e2.category && e2.category.attributes && e2.category.attributes.label) || "—";
        li.innerHTML = '<div class="rt"><b>#' + (i + 1) + '</b>  ' + esc(name) + '</div><div class="rm"><span>' + esc(dev) + '</span><span>' + esc(cat) + '</span></div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      var note = el("div", "term-hint"); note.style.marginTop = "12px";
      note.textContent = "↑ Live from Apple's official iTunes RSS feed (top 10 shown; Apple caps this feed at 100/chart). The actor tracks 150+ countries × all 3 charts + categories, enriches each app (ratings, reviews, developer, screenshots), computes rank deltas + risers/fallers + a forecast, and exports JSON/CSV/API. (Google Play is server-side only.)";
      out.appendChild(note);
      setCTA({ platforms: ["apple"], countries: [cc], chartTypes: [chart], resultsPerChart: 100 });
      // the RSS feed has no total count, so the wording stays neutral
      postRunCTA(out, { matched: null, shown: Math.min(10, entries.length),
        neutral: "This page shows the top " + Math.min(10, entries.length) + " of one chart (" + chart + ", " + cc.toUpperCase() + "). Track all three charts across many countries, every day, on Apify." });
    }).catch(function (e) { status.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; });
  }

  /* ---------- live: ClinicalTrials.gov v2 search (CORS-open, no key) ---------- */
  function runClinicalTrials() {
    var status = $("#status"), out = $("#results");
    var cond = fieldAttr("ct-condition");
    var intervention = fieldAttr("ct-intervention");
    var phase = fieldAttr("ct-phase");
    var st = fieldAttr("ct-status");
    if (!cond && !intervention) { status.innerHTML = '<span class="err">Enter a condition (e.g. diabetes) or a drug/intervention to search.</span>'; return; }
    var qlabel = cond || intervention;
    status.innerHTML = '<span class="run">› searching ClinicalTrials.gov for "' + esc(qlabel) + '"…</span>';
    out.innerHTML = "";
    // countTotal=true: without it the v2 API omits totalCount entirely
    var p = ["pageSize=20", "countTotal=true", "fields=NCTId,BriefTitle,OverallStatus,Phase,LeadSponsorName,StartDate"];
    if (cond) p.push("query.cond=" + encodeURIComponent(cond));
    if (intervention) p.push("query.intr=" + encodeURIComponent(intervention));
    var filters = [];
    if (phase) filters.push("AREA[Phase]" + phase);
    if (st) filters.push("AREA[OverallStatus]" + st);
    if (filters.length) p.push("filter.advanced=" + encodeURIComponent(filters.join(" AND ")));
    fetch("https://clinicaltrials.gov/api/v2/studies?" + p.join("&")).then(function (r) {
      if (!r.ok) throw new Error("ClinicalTrials.gov API returned HTTP " + r.status);
      return r.json();
    }).then(function (d) {
      var studies = d.studies || [];
      if (!studies.length) { status.innerHTML = '<span class="err">No studies matched. Try a broader condition or fewer filters.</span>'; return; }
      var hasTotal = typeof d.totalCount === "number";
      status.innerHTML = '<span class="ok">✓ ' + (hasTotal ? fmtN(d.totalCount) + ' matching studies' : studies.length + ' studies returned') + ' · live from ClinicalTrials.gov (showing ' + Math.min(10, studies.length) + ')</span>';
      var ul = el("ul", "result-list");
      studies.slice(0, 10).forEach(function (s) {
        var id = (s.protocolSection && s.protocolSection.identificationModule) || {};
        var sm = (s.protocolSection && s.protocolSection.statusModule) || {};
        var sp = (s.protocolSection && s.protocolSection.sponsorCollaboratorsModule) || {};
        var dm = (s.protocolSection && s.protocolSection.designModule) || {};
        var ph = (dm.phases || []).join("/") || "N/A";
        var spon = (sp.leadSponsor && sp.leadSponsor.name) || "—";
        var li = el("li", "result-item");
        li.innerHTML = '<div class="rt">' + esc(id.briefTitle || "(untitled)") + '</div><div class="rm">' +
          '<span><b>' + esc(id.nctId || "") + '</b></span>' +
          '<span>' + esc((sm.overallStatus || "").replace(/_/g, " ").toLowerCase()) + '</span>' +
          '<span>phase: <b>' + esc(ph) + '</b></span>' +
          '<span>' + esc(spon) + '</span></div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      var note = el("div", "term-hint"); note.style.marginTop = "12px";
      note.textContent = "↑ Live from the official ClinicalTrials.gov v2 API. The actor adds FDA layers — drug approvals, 510(k)/PMA device clearances, adverse events, recalls, drug shortages, and a per-sponsor pipeline rollup — with monitoring + CSV/JSON/API export.";
      out.appendChild(note);
      var inp = { mode: "trials", maxItems: 100 };
      if (cond) inp.conditions = [cond];
      if (intervention) inp.interventions = [intervention];
      if (phase) inp.phases = [phase];
      if (st) inp.statuses = [st];
      setCTA(inp);
      postRunCTA(out, { lead: "Your search matched", matched: hasTotal ? d.totalCount : null, approx: false, shown: Math.min(10, studies.length), noun: "studies on ClinicalTrials.gov",
        action: "Export all of them on Apify: set maxItems in the input below (it starts at 100).",
        neutral: "This page shows the first " + Math.min(10, studies.length) + " studies. Export the full result set on Apify." });
    }).catch(function (e) { status.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; });
  }

  /* ---------- live: Shopify store products (/products.json, CORS-open) ---------- */
  function runShopify() {
    var status = $("#status"), out = $("#results");
    var raw = fieldAttr("shop-domain");
    if (!raw) { status.innerHTML = '<span class="err">Enter a Shopify store domain (e.g. allbirds.com).</span>'; return; }
    // normalize: strip scheme + path + trailing slash
    var domain = raw.replace(/^https?:\/\//i, "").replace(/\/.*$/, "").trim().toLowerCase();
    status.innerHTML = '<span class="run">› fetching ' + esc(domain) + ' products…</span>';
    out.innerHTML = "";
    fetch("https://" + domain + "/products.json?limit=20").then(function (r) {
      var ctype = (r.headers.get("content-type") || "");
      if (!r.ok || ctype.indexOf("json") === -1) {
        throw new Error("'" + domain + "' didn't return a public products.json (HTTP " + r.status + "). Either it's not Shopify, or it's WAF-protected (e.g. Gymshark) — those need the actor's server-side fallback. Try allbirds.com, kith.com, or another open store.");
      }
      return r.json();
    }).then(function (d) {
      var products = (d && d.products) || [];
      if (!products.length) { status.innerHTML = '<span class="err">No public products found for ' + esc(domain) + '.</span>'; return; }
      // currency from first variant isn't in products.json; show price as-is
      var inStock = products.filter(function (p) { return (p.variants || []).some(function (v) { return v.available; }); }).length;
      var types = {};
      products.forEach(function (p) { var t = p.product_type || "—"; types[t] = (types[t] || 0) + 1; });
      var topType = Object.keys(types).sort(function (a, b) { return types[b] - types[a]; })[0];
      status.innerHTML = '<span class="ok">✓ ' + products.length + ' products · live from ' + esc(domain) + '/products.json</span>';
      var head = el("div", "result-item");
      head.innerHTML = '<div class="rt">' + esc(domain) + ' — ' + products.length + ' products shown</div>' +
        '<div class="rm"><span><b>' + inStock + '</b> in stock</span><span>top type: <b>' + esc(topType) + '</b></span><span>vendor: <b>' + esc(products[0].vendor || "—") + '</b></span></div>';
      out.appendChild(head);
      var ul = el("ul", "result-list");
      products.slice(0, 8).forEach(function (p) {
        var v = (p.variants && p.variants[0]) || {};
        var li = el("li", "result-item");
        li.innerHTML = '<div class="rt">' + esc(p.title || "(untitled)") + '</div><div class="rm">' +
          '<span>price: <b>' + esc(v.price != null ? v.price : "—") + '</b></span>' +
          '<span>' + (v.available ? 'in stock' : '<span style="color:#FF8367">out of stock</span>') + '</span>' +
          '<span>' + esc(p.product_type || "—") + '</span></div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      var note = el("div", "term-hint"); note.style.marginTop = "12px";
      note.textContent = "↑ Live from the store's public /products.json. The actor scans many stores at once and adds price-change deltas, new-launch detection, stock signals, true inventory levels, and an AI store-audit — exported as JSON/CSV/API, with a server-side fallback for WAF-protected stores.";
      out.appendChild(note);
      setCTA({ mode: "catalog_snapshot", storeDomains: [domain], maxProductsPerStore: 500 });
      // products.json has no total count, so the wording stays neutral
      postRunCTA(out, { matched: null, shown: Math.min(8, products.length),
        neutral: "This page shows " + Math.min(8, products.length) + " of the first " + products.length + " products " + domain + "/products.json returned (the browser asks for 20 at most). Export the full catalog, with price and stock changes over time, on Apify." });
    }).catch(function (e) { status.innerHTML = '<span class="err">' + esc(e.message) + '</span>'; });
  }

  /* ---------- referral deep links for the addresses the visitor typed (opted-in crypto tools only) ---------- */
  function renderPartnerLinks(out) {
    var p = TOOL && TOOL.partner, dl = p && p.deepLinks;
    if (!dl) return;
    var input = buildInput();
    var asPool = (dl.poolModes || []).indexOf(input[dl.modeField]) >= 0;
    var links = partnerDeepLinks(p, input[dl.addressField], input[dl.chainField], asPool, 5);
    if (!links.length) return;                       // nothing valid typed: the static partner card already covers it
    var box = el("div", "partner-links");
    box.setAttribute("data-pos", "widget_deeplink");
    box.appendChild(el("div", "pl-head", "Live " + (asPool ? "pool" : "token") + " charts for the addresses you entered:"));
    var ul = el("ul", "pl-list");
    links.forEach(function (l) {
      var li = el("li"), a = el("a", null, "View " + l.short + " live on " + p.name + " →");
      a.href = l.url; a.target = "_blank"; a.rel = p.rel || "sponsored nofollow noopener";
      a.setAttribute("data-partner", p.key);
      a.setAttribute("data-track-url", l.trackUrl);
      li.appendChild(a);
      li.appendChild(el("span", "pl-net", " " + l.kind + " · " + l.net));
      ul.appendChild(li);
    });
    box.appendChild(ul);
    var d = el("p", "pl-d", (p.disclosure || "Referral link.") + " ");
    var da = el("a", null, "Disclosure");
    da.href = p.disclosureHref || "/about/#affiliate";
    d.appendChild(da);
    d.appendChild(document.createTextNode("."));
    box.appendChild(d);
    out.appendChild(box);
  }

  /* ---------- configurator: build input + show sample ---------- */
  function runConfigurator() {
    var status = $("#status"), out = $("#results");
    renderJSON();
    status.innerHTML = $("#diy-out")
      ? '<span class="ok">✓ query ready. <a href="#run-free">Run it yourself for free</a>, or copy the actor input further down</span>'
      : '<span class="ok">✓ query ready — copy it below and paste into the actor for live results</span>';
    out.innerHTML = "";
    renderPartnerLinks(out);
    if (!TOOL || !TOOL.sampleUrl) return;
    fetch(TOOL.sampleUrl).then(function (r) { return r.json(); }).then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;   // no sample to show: the built query above is the result
      var head = el("div", "example-head");
      head.innerHTML = '<span class="example-badge">Example output</span> ' + (TOOL.sampleCaption
        ? esc(TOOL.sampleCaption) + " Not live results for your query."
        : "A fixed sample showing the <b>data shape</b> the actor returns — not live results for your query.");
      out.appendChild(head);
      var ul = el("ul", "result-list");
      rows.slice(0, 6).forEach(function (row) {
        var li = el("li", "result-item");
        var f = TOOL.sampleFields || Object.keys(row).slice(0, 3);
        li.innerHTML = '<div class="rt">' + esc(cellText(row[f[0]]) || "—") + '</div><div class="rm">' +
          f.slice(1).map(function (k) { return "<span>" + esc(k) + ": <b>" + esc(cellText(row[k]) || "—") + "</b></span>"; }).join("") + '</div>';
        ul.appendChild(li);
      });
      out.appendChild(ul);
      var note = el("div", "term-hint"); note.style.marginTop = "12px";
      note.textContent = "↑ Fixed example — the same rows every time, not your live results. To run the exact query you built above, paste it into the actor; it fetches live at scale and exports JSON/CSV/API.";
      out.appendChild(note);
    }).catch(function () { /* the built query is already shown above; the example sample is optional */ });
  }

  /* ---------- boot ---------- */
  function boot() {
    initSlideIn();
    if (!TOOL) return;
    wireCopy();
    renderJSON();
    wireDIY();
    $all("[data-key]").forEach(function (i) { i.addEventListener("input", function () { renderJSON(); renderDIY(); }); });
    var runBtn = $("#run");
    var RUNNERS = { "live-greenhouse": runGreenhouse, "live-hackernews": runHackerNews, "live-appstore": runAppStore, "live-clinicaltrials": runClinicalTrials, "live-shopify": runShopify };
    if (runBtn) runBtn.addEventListener("click", function () {
      track("run_tool", { tool_id: pageToolId(), live: isLiveTool() ? "true" : "false" });
      (RUNNERS[TOOL.mode] || runConfigurator)();
    });
    // allow Enter to run from a text field
    $all(".term-input").forEach(function (i) { i.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); runBtn && runBtn.click(); } }); });

    // reveal-on-scroll (respect reduced motion)
    if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = "none"; io.unobserve(en.target); } }); }, { threshold: .12 });
      $all("[data-reveal]").forEach(function (n) { n.style.opacity = 0; n.style.transform = "translateY(14px)"; n.style.transition = "opacity .5s ease, transform .5s ease"; io.observe(n); });
    }
  }
  if (document.readyState !== "loading") boot(); else document.addEventListener("DOMContentLoaded", boot);
})();
