/* Data Tooly: the "Free: run this yourself" block on query-builder pages (no dependencies, no DOM).
   DIY.build(toolId, input) turns the form values into links to the original source and/or a script that reads it.
   DIY.html(result) renders that as escaped HTML. build.mjs evaluates this same file for the server-rendered
   defaults and site.js calls it on every form change, so the two can never differ.
   Every link and script here is executed for real by _verify_diy.mjs before the build prints it. */
var DIY = (function () {
  "use strict";

  /* ---------- helpers ---------- */
  // encodeURIComponent leaves ! ' ( ) * alone; encode them too so a URL is safe inside a quoted shell argument
  function enc(s) { return encodeURIComponent(s).replace(/[!'()*]/g, function (c) { return "%" + c.charCodeAt(0).toString(16).toUpperCase(); }); }
  function py(v) { return Array.isArray(v) ? "[" + v.map(py).join(", ") + "]" : JSON.stringify(v); } // a JSON string is a valid Python string
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function list(v) { return (Array.isArray(v) ? v : v == null || v === "" ? [] : [v]).map(function (x) { return String(x && typeof x === "object" ? x.url || "" : x).trim(); }).filter(Boolean); }
  function str(v) { return v == null ? "" : String(v).trim(); }
  function int(v, dflt, max) { var n = parseInt(v, 10); return n > 0 ? Math.min(n, max) : dflt; }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function httpUrls(v) { return list(v).filter(function (u) { return /^https?:\/\/[^\s"'<>\\]+$/i.test(u); }); }
  function lines() { return Array.prototype.slice.call(arguments).join("\n"); }
  function python(text, pip) { return { t: "Python (pip install " + pip + ")", l: "python", c: text }; }
  function curl(text) { return { t: "curl", l: "bash", c: text }; }

  /* ---------- one builder per tool: (input) -> { links: [{t,u}], code: [{t,l,c}], ex: example text or "" } ---------- */
  var B = {};

  B["google-patents-search-builder"] = function (i) {
    var q = str(i.query), as = list(i.assignees), inv = list(i.inventors), ex = "";
    if (!q && !as.length && !inv.length) { q = "\"solid state battery\""; ex = q; }
    var clean = function (x) { return enc(x.replace(/,/g, " ")); };
    var p = [];
    if (q) p.push("q=" + enc("(" + q + ")"));
    if (inv.length) p.push("inventor=" + inv.map(clean).join(","));
    if (as.length) p.push("assignee=" + as.map(clean).join(","));
    return { links: [{ t: "Open this search on Google Patents", u: "https://patents.google.com/?" + p.join("&") + "&num=100" }], code: [], ex: ex };
  };

  B["facebook-ad-library-search"] = function (i) {
    var kw = str(i.keyword), adv = str(i.advertiserName), ex = "";
    if (!kw && !adv) { kw = "running shoes"; ex = kw; }
    var link = function (q) {
      return "https://www.facebook.com/ads/library/?active_status=" + enc(str(i.activeStatus) || "active") + "&ad_type=all&country=" + enc(str(i.country) || "US") +
        "&q=" + enc(q) + "&search_type=keyword_unordered&media_type=all";
    };
    var out = [];
    if (kw) out.push({ t: "Open ads matching \"" + kw + "\" in the Meta Ad Library", u: link(kw) });
    if (adv) out.push({ t: "Open ads matching the name \"" + adv + "\"", u: link(adv) });
    return { links: out, code: [], ex: ex };
  };

  B["tiktok-ad-library-search"] = function (i) {
    var cc = list(i.ccCountries).map(function (c) { return c.toUpperCase(); }).filter(function (c) { return /^[A-Z]{2}$/.test(c); }), ex = "";
    if (!cc.length) { cc = ["US"]; ex = "US"; }
    var days = list(i.ccPeriods)[0] || "30";
    return {
      links: uniq(cc).slice(0, 6).map(function (c) {
        return { t: "Open Top Ads for " + c + ", last " + days + " days", u: "https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en?period=" + enc(days) + "&region=" + c };
      }), code: [], ex: ex,
    };
  };

  B["crypto-news-search"] = function (i) {
    var q = str(i.search_query), ex = "", lang = str(i.language) || "en";
    if (!/^[a-z]{2}$/.test(lang)) lang = "en";
    if (!q) { q = "bitcoin etf"; ex = q; }
    var site = lang === "en" ? "https://cointelegraph.com" : "https://" + lang + ".cointelegraph.com";
    return {
      links: [{ t: "Latest articles as an RSS feed (" + lang + ")", u: site + "/rss" }],
      code: [python(lines(
        "import requests",
        "",
        "SEARCH, LANG, LIMIT = " + py(q) + ", " + py(lang) + ", " + int(i.article_count, 50, 200),
        "QUERY = \"\"\"query($lang: String!, $term: String!, $offset: Int!) {",
        "  locale(short: $lang) { postsSearch(offset: $offset, length: 20, query: $term) {",
        "    hasMorePosts data { url views postTranslate { title published } } } } }\"\"\"",
        "",
        "rows, offset = [], 0",
        "while len(rows) < LIMIT:",
        "    r = requests.post(\"https://conpletus.cointelegraph.com/v1/\", timeout=30, json={",
        "        \"query\": QUERY, \"variables\": {\"lang\": LANG, \"term\": SEARCH, \"offset\": offset}})",
        "    r.raise_for_status()",
        "    page = r.json()[\"data\"][\"locale\"][\"postsSearch\"]",
        "    rows += [p for p in page[\"data\"] if p.get(\"postTranslate\")]",
        "    if not page[\"data\"] or not page[\"hasMorePosts\"]:",
        "        break",
        "    offset += 20",
        "",
        "for p in rows[:LIMIT]:",
        "    print(p[\"postTranslate\"][\"published\"][:10], p[\"views\"], p[\"postTranslate\"][\"title\"], " + py(site) + " + p[\"url\"])",
        "print(len(rows[:LIMIT]), \"articles\")"), "requests")],
      ex: ex,
    };
  };

  // location value -> [governorate path, place suffix]; every pair was opened for both sale and rent
  var EG = {
    "cairo": ["cairo", ""], "new-cairo": ["cairo", "-new-cairo-city"], "6th-of-october": ["giza", "-6-october-city"], "sheikh-zayed": ["giza", "-sheikh-zayed-city"],
    "giza": ["giza", ""], "alexandria": ["alexandria", ""], "madinaty": ["cairo", "-madinaty"], "shorouk": ["cairo", "-shorouk-city"],
    "north-coast": ["north-coast", ""], "ain-sokhna": ["suez", "-al-ain-al-sokhna"], "hurghada": ["red-sea", "-hurghada"],
  };
  B["egypt-real-estate-search"] = function (i) {
    var rent = str(i.listingType) === "rent", loc = EG[str(i.location)];
    var url = "https://www.propertyfinder.eg/en/" + (rent ? "rent" : "buy") + "/" + (loc ? loc[0] + "/" : "") + "properties-for-" + (rent ? "rent" : "sale") + (loc ? loc[1] : "") + ".html";
    var pages = Math.min(5, Math.ceil(int(i.maxListingsPerPlatform, 40, 100) / 20));
    return {
      links: [{ t: "Open these listings on Property Finder Egypt", u: url }],
      code: [python(lines(
        "import json, re, time, requests",
        "",
        "URL = " + py(url),
        "PAGES = " + pages + "   # about 20 listings a page",
        "",
        "rows = []",
        "for page in range(1, PAGES + 1):",
        "    html = requests.get(URL, params={\"page\": page} if page > 1 else None, timeout=60).text",
        "    found = re.search(r'<script id=\"__NEXT_DATA__\"[^>]*>(.*?)</script>', html, re.S)",
        "    if not found:",
        "        raise SystemExit(\"No listing data in the page: blocked, or the layout changed\")",
        "    result = json.loads(found[1])[\"props\"][\"pageProps\"][\"searchResult\"]",
        "    rows += [x[\"property\"] for x in result[\"listings\"] if x.get(\"listing_type\") == \"property\"]",
        "    time.sleep(2)",
        "",
        "for p in rows:",
        "    price, size = p.get(\"price\") or {}, p.get(\"size\") or {}",
        "    print(price.get(\"value\"), \"EGP |\", size.get(\"value\"), \"sqm |\", p.get(\"bedrooms\"), \"bed |\", (p.get(\"location\") or {}).get(\"full_name\"))",
        "print(len(rows), \"listings of\", result[\"meta\"][\"total_count\"])"), "requests")],
      ex: "",
    };
  };

  var FPL = "https://fantasy.premierleague.com/api/";
  B["fpl-intelligence-tool"] = function (i) {
    var mode = str(i.mode), gw = int(i.gameweek, 0, 38), ex = "";
    var ids = list(i.managerIds).filter(function (x) { return /^\d+$/.test(x); });
    var needIds = mode === "mini_league_intel" || mode === "manager_dashboard";
    if (needIds && !ids.length) { ids = ["1", "2", "3"]; ex = "manager IDs 1, 2 and 3"; }
    var boot = "data = requests.get(API + \"bootstrap-static/\", timeout=30).json()";
    var teams = "teams = {t[\"id\"]: t[\"short_name\"] for t in data[\"teams\"]}";
    var code = [], head = lines("import requests", "", "API = " + py(FPL));
    if (mode === "wildcard_optimizer") {
      code.push(curl("curl -o fpl.json \"" + FPL + "bootstrap-static/\"\ncurl -o fixtures.json \"" + FPL + "fixtures/?future=1\""));
      code.push(python(lines(head, boot, teams,
        "fixtures = requests.get(API + \"fixtures/?future=1\", timeout=30).json()",
        "ease = {}   # mean difficulty of each team's next five fixtures (1 easy, 5 hard)",
        "for t in teams:",
        "    nxt = [f[\"team_h_difficulty\"] if f[\"team_h\"] == t else f[\"team_a_difficulty\"] for f in fixtures if t in (f[\"team_h\"], f[\"team_a\"])][:5]",
        "    ease[t] = sum(nxt) / len(nxt) if nxt else 5",
        "",
        "players = [p for p in data[\"elements\"] if p[\"status\"] == \"a\" and p[\"minutes\"] > 450]",
        "players.sort(key=lambda p: p[\"total_points\"] / p[\"now_cost\"], reverse=True)",
        "for p in players[:20]:",
        "    print(p[\"web_name\"], teams[p[\"team\"]], p[\"now_cost\"] / 10, \"points per million:\", round(p[\"total_points\"] / p[\"now_cost\"] * 10, 1), \"next 5 difficulty:\", ease[p[\"team\"]])",
        "print(len(players), \"players ranked\")"), "requests"));
    } else if (mode === "price_change_predictor") {
      code.push(curl("curl -o fpl.json \"" + FPL + "bootstrap-static/\""));
      code.push(python(lines(head, boot, teams,
        "# price_change_percent is FPL's own progress figure: near 100 means a rise is close, near -100 a fall",
        "players = sorted(data[\"elements\"], key=lambda p: float(p[\"price_change_percent\"] or 0))",
        "for label, group in ((\"RISE\", players[::-1][:10]), (\"FALL\", players[:10])):",
        "    for p in group:",
        "        print(label, p[\"web_name\"], teams[p[\"team\"]], p[\"now_cost\"] / 10, p[\"price_change_percent\"])",
        "print(len(players), \"players checked\")"), "requests"));
    } else if (mode === "mini_league_intel") {
      code.push(python(lines(head, "MANAGERS = " + py(ids), boot, teams,
        "names = {p[\"id\"]: p[\"web_name\"] for p in data[\"elements\"]}",
        "gw = " + (gw || "next(e[\"id\"] for e in data[\"events\"] if e[\"is_current\"])"),
        "owners = {}",
        "for m in MANAGERS:",
        "    squad = requests.get(f\"{API}entry/{m}/event/{gw}/picks/\", timeout=30).json().get(\"picks\", [])",
        "    print(m, \"captain:\", next((names[p[\"element\"]] for p in squad if p[\"is_captain\"]), \"no squad found\"))",
        "    for p in squad:",
        "        owners.setdefault(names[p[\"element\"]], []).append(m)",
        "for name, who in sorted(owners.items(), key=lambda x: -len(x[1])):",
        "    print(len(who), \"of\", len(MANAGERS), name)",
        "print(len(owners), \"different players in gameweek\", gw)"), "requests"));
    } else if (mode === "manager_dashboard") {
      code.push(curl(ids.map(function (m) { return "curl \"" + FPL + "entry/" + m + "/history/\""; }).join("\n")));
      code.push(python(lines(head, "MANAGERS = " + py(ids), "count = 0",
        "for m in MANAGERS:",
        "    team = requests.get(f\"{API}entry/{m}/\", timeout=30).json()",
        "    print(m, team[\"name\"], \"total points:\", team[\"summary_overall_points\"], \"overall rank:\", team[\"summary_overall_rank\"])",
        "    for week in requests.get(f\"{API}entry/{m}/history/\", timeout=30).json()[\"current\"]:",
        "        print(\"  GW\", week[\"event\"], \"points:\", week[\"points\"], \"transfer cost:\", week[\"event_transfers_cost\"], \"value:\", week[\"value\"] / 10)",
        "        count += 1",
        "print(count, \"gameweek rows\")"), "requests"));
    } else {
      code.push(curl("curl -o fpl.json \"" + FPL + "bootstrap-static/\"" + (gw ? "\ncurl -o fixtures.json \"" + FPL + "fixtures/?event=" + gw + "\"" : "")));
      code.push(python(lines(head, boot, teams,
        "# ep_next is FPL's own expected points for the next gameweek",
        "players = [p for p in data[\"elements\"] if p[\"status\"] == \"a\"]",
        "players.sort(key=lambda p: float(p[\"ep_next\"] or 0), reverse=True)",
        "for p in players[:20]:",
        "    print(p[\"web_name\"], teams[p[\"team\"]], p[\"now_cost\"] / 10, \"expected:\", p[\"ep_next\"], \"form:\", p[\"form\"], \"owned %:\", p[\"selected_by_percent\"])",
        (gw ? lines("for f in requests.get(API + \"fixtures/?event=" + gw + "\", timeout=30).json():",
          "    print(\"GW" + gw + ":\", teams[f[\"team_h\"]], \"v\", teams[f[\"team_a\"]], \"difficulty\", f[\"team_h_difficulty\"], \"/\", f[\"team_a_difficulty\"])", "") : "") +
        "print(len(players), \"available players\")"), "requests"));
    }
    return { links: [], code: code, ex: ex };
  };

  // walks every JSON-LD block of a page and yields (product name, offer)
  var LD_HEAD = lines(
    "def nodes(x):",
    "    if isinstance(x, list):",
    "        for y in x:",
    "            yield from nodes(y)",
    "    elif isinstance(x, dict):",
    "        yield x",
    "        for y in x.values():",
    "            yield from nodes(y)",
    "",
    "def offers(html):   # (product name, offer) pairs from the page's schema.org markup",
    "    for block in re.findall(r'<script[^>]*application/ld\\+json[^>]*>(.*?)</script>', html, re.S):",
    "        try:",
    "            data = json.loads(block)",
    "        except ValueError:",
    "            continue",
    "        for product in nodes(data):",
    "            for o in nodes(product.get(\"offers\") or []):",
    "                if o.get(\"@type\") == \"Offer\":",
    "                    yield product.get(\"name\"), o");
  B["ecommerce-price-tracker"] = function (i) {
    var urls = httpUrls(i.detailsUrls), ex = "";
    if (!urls.length) { urls = ["https://www.ikea.com/us/en/p/billy-bookcase-white-20522046/"]; ex = "an IKEA product page"; }
    return {
      links: [],
      code: [python(lines(
        "import json, re, requests",
        "",
        "URLS = [",
        urls.slice(0, 20).map(function (u) { return "    " + py(u) + ","; }).join("\n"),
        "]",
        "",
        LD_HEAD,
        "",
        "total = 0",
        "for url in URLS:",
        "    r = requests.get(url, headers={\"User-Agent\": \"Mozilla/5.0\"}, timeout=30)",
        "    found = [(name, o) for name, o in offers(r.text) if o.get(\"price\")]",
        "    print(url, \"HTTP\", r.status_code, \"offers:\", len(found) or \"none in the page (blocked, or no price markup)\")",
        "    for name, o in found:",
        "        print(\"  \", name, \"|\", o.get(\"sku\") or \"\", \"|\", o[\"price\"], o.get(\"priceCurrency\"), str(o.get(\"availability\") or \"\").split(\"/\")[-1])",
        "    total += len(found)",
        "print(total, \"offers\")"), "requests")],
      ex: ex,
    };
  };

  B["saas-pricing-tracker-tool"] = function (i) {
    var urls = httpUrls(i.startUrls), ex = "";
    if (!urls.length) { urls = ["https://monday.com/pricing", "https://calendly.com/pricing"]; ex = "monday.com and calendly.com"; }
    return {
      links: [],
      code: [python(lines(
        "import json, os, re, requests",
        "",
        "URLS = " + py(urls.slice(0, 20)),
        "",
        LD_HEAD,
        "",
        "now = {}",
        "for url in URLS:",
        "    html = requests.get(url, headers={\"User-Agent\": \"Mozilla/5.0\"}, timeout=30).text",
        "    rows = []",
        "    for product, o in offers(html):",
        "        specs = o.get(\"priceSpecification\") or []",
        "        for s in [o] + (specs if isinstance(specs, list) else [specs]):",
        "            if s.get(\"price\") is not None:",
        "                rows.append([str(product), str(o.get(\"name\")), str(s[\"price\"]), str(s.get(\"priceCurrency\")), str(s.get(\"unitCode\") or s.get(\"billingDuration\") or \"\")])",
        "    now[url] = sorted(rows)",
        "    print(url, len(rows), \"prices\", rows)",
        "",
        "# run it again another day: anything that changed since the last run is printed",
        "old = json.load(open(\"pricing.json\")) if os.path.exists(\"pricing.json\") else {}",
        "for url, rows in now.items():",
        "    if url in old and old[url] != rows:",
        "        print(\"CHANGED\", url, \"gone:\", [r for r in old[url] if r not in rows], \"new:\", [r for r in rows if r not in old[url]])",
        "json.dump(now, open(\"pricing.json\", \"w\"))",
        "print(sum(len(r) for r in now.values()), \"prices saved to pricing.json\")"), "requests")],
      ex: ex,
    };
  };

  var GT = { ethereum: "eth", bsc: "bsc", polygon: "polygon_pos", base: "base", arbitrum: "arbitrum", optimism: "optimism", avalanche: "avax" };
  B["mev-pair-scanner-tool"] = function (i) {
    var mode = str(i.mode), net = GT[str(i.default_evm_chain)] || "eth", ex = "";
    var addrs = list(i.tokens).map(function (a) { return a.split(":").pop().trim(); }).filter(function (a) { return /^0x[0-9a-fA-F]{40}$/.test(a); });
    var pool = mode === "scan-pair", disc = mode === "discover-mev";
    if (!disc && !addrs.length) {
      net = "eth"; ex = pool ? "the PEPE/WETH pool on Ethereum" : "the PEPE token on Ethereum";
      addrs = [pool ? "0xa43fe16908251ee70ef74718545e4fe6c5ccec9f" : "0x6982508145454ce325ddbe47a25d4ec3d2311933"];
    }
    addrs = addrs.slice(0, 5);
    var pick = disc ? "pools = [p[\"attributes\"][\"address\"] for p in get(\"/trending_pools\")][:3]"
      : pool ? "pools = " + py(addrs)
        : lines("pools = []", "for token in " + py(addrs) + ":",
          "    for p in get(f\"/tokens/{token}/pools\")[:3]:   # the token's top pools",
          "        a = p[\"attributes\"]",
          "        print(a[\"name\"], a[\"address\"], \"24h volume $\", a[\"volume_usd\"][\"h24\"], \"liquidity $\", a[\"reserve_in_usd\"])",
          "        pools.append(a[\"address\"])");
    return {
      links: [],
      code: [
        curl("curl \"https://api.geckoterminal.com/api/v2/networks/" + net + (disc ? "/trending_pools" : pool ? "/pools/" + addrs[0] + "/trades" : "/tokens/" + addrs[0] + "/pools") + "\""),
        python(lines(
          "import time, requests",
          "",
          "def get(path):",
          "    for wait in (3, 15, 30, 60):   # the keyless API answers HTTP 429 when calls come quickly",
          "        time.sleep(wait)",
          "        r = requests.get(\"https://api.geckoterminal.com/api/v2/networks/" + net + "\" + path, timeout=30)",
          "        if r.status_code != 429:",
          "            break",
          "    r.raise_for_status()",
          "    return r.json()[\"data\"]",
          "",
          pick,
          "",
          "total = 0",
          "for pool in pools:",
          "    trades = [t[\"attributes\"] for t in get(f\"/pools/{pool}/trades\")]   # up to 300 recent trades",
          "    sides = {}",
          "    for t in trades:",
          "        sides.setdefault((t[\"block_number\"], t[\"tx_from_address\"]), set()).add(t[\"kind\"])",
          "    # one wallet buying and selling inside one block is the usual footprint of a sandwich or arbitrage bot",
          "    bots = [k for k, v in sides.items() if len(v) == 2]",
          "    print(pool, len(trades), \"trades,\", len(bots), \"same-block round trips\", bots[:3])",
          "    total += len(trades)",
          "print(total, \"trades checked\")"), "requests")],
      ex: ex,
    };
  };

  var PEP = {
    "glp-1": ["semaglutide", "tirzepatide", "retatrutide"], "healing": ["BPC-157", "TB-500", "GHK-Cu"], "gh-ghrp": ["CJC-1295", "ipamorelin", "sermorelin"],
    "cosmetic": ["GHK-Cu"], "sexual": ["PT-141"], "longevity": ["epithalon", "MOTS-c"], "nootropic": ["semax", "selank"],
  };
  B["peptide-market-intel-tool"] = function (i) {
    var terms = [], ex = "";
    list(i.compoundCategories).forEach(function (c) { terms = terms.concat(PEP[c.toLowerCase()] || []); });
    if (!terms.length) { terms = ["semaglutide", "tirzepatide", "BPC-157"]; ex = terms.join(", "); }
    terms = uniq(terms).slice(0, 9);
    return {
      links: terms.map(function (t) { return { t: "YouTube videos about " + t, u: "https://www.youtube.com/results?search_query=" + enc(t) }; }),
      code: [python(lines(
        "import json, re, time, requests",
        "",
        "def videos(x):",
        "    if isinstance(x, list):",
        "        for y in x:",
        "            yield from videos(y)",
        "    elif isinstance(x, dict):",
        "        if \"videoRenderer\" in x:",
        "            yield x[\"videoRenderer\"]",
        "        for y in x.values():",
        "            yield from videos(y)",
        "",
        "total = 0",
        "for term in " + py(terms) + ":",
        "    html = requests.get(\"https://www.youtube.com/results\", params={\"search_query\": term},",
        "                        headers={\"Accept-Language\": \"en\"}, timeout=30).text",
        "    data = json.loads(re.search(r\"ytInitialData = (\\{.*?\\});</script>\", html, re.S)[1])",
        "    found = {v[\"videoId\"]: v for v in videos(data)}",
        "    for vid, v in found.items():",
        "        title = \"\".join(r[\"text\"] for r in v[\"title\"][\"runs\"])",
        "        print(term, \"|\", title, \"|\", v.get(\"viewCountText\", {}).get(\"simpleText\"), \"|\", \"https://www.youtube.com/watch?v=\" + vid)",
        "    total += len(found)",
        "    time.sleep(2)",
        "print(total, \"videos\")"), "requests")],
      ex: ex,
    };
  };

  B["sec-edgar-search"] = function (i) {
    var mode = str(i.mode), tk = list(i.tickers), ex = "", limit = int(i.maxItems, 25, 200);
    var forms = mode === "form4" ? ["4"] : mode === "form13f" ? ["13F-HR"] : mode === "eight_k_items" ? ["8-K"] : list(i.forms);
    if (!forms.length) forms = ["10-K"];
    if (!tk.length) { tk = [mode === "form13f" ? "BRK-B" : "AAPL"]; ex = tk[0]; }
    tk = tk.slice(0, 20);
    var ua = "HEADERS = {\"User-Agent\": \"Your Name you@example.com\"}   # the SEC asks for your real name and email";
    var find = lines(
      "companies = list(requests.get(\"https://www.sec.gov/files/company_tickers.json\", headers=HEADERS, timeout=30).json().values())",
      "",
      "def company(wanted):   # match a ticker first, then part of the company name",
      "    return next((c for c in companies if c[\"ticker\"] == wanted.upper()), None) or next((c for c in companies if wanted.lower() in c[\"title\"].lower()), None)");
    var links = tk.filter(function (t) { return mode !== "financials" && mode !== "full_text_search" && /^([A-Z]{1,5}|[A-Za-z]{1,4})([.-][A-Za-z])?$/.test(t); }).slice(0, 6).map(function (t) {
      return { t: t.toUpperCase() + ": " + forms[0] + " filings on EDGAR", u: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=" + enc(t.toUpperCase()) + "&type=" + enc(forms[0]) + "&owner=" + (mode === "form4" ? "only" : "include") + "&count=40" };
    });
    var body;
    if (mode === "financials") {
      body = lines(
        "count = 0",
        "for wanted in " + py(tk) + ":",
        "    c = company(wanted)",
        "    if not c:",
        "        print(wanted, \"not found\")",
        "        continue",
        "    facts = requests.get(f\"https://data.sec.gov/api/xbrl/companyfacts/CIK{c['cik_str']:010d}.json\", headers=HEADERS, timeout=60).json()[\"facts\"].get(\"us-gaap\", {})",
        "    for tag in (\"RevenueFromContractWithCustomerExcludingAssessedTax\", \"Revenues\", \"NetIncomeLoss\", \"Assets\"):",
        "        for v in facts.get(tag, {}).get(\"units\", {}).get(\"USD\", []):",
        "            if v[\"form\"] == \"10-K\" and \"frame\" in v:",
        "                print(c[\"ticker\"], tag, v[\"end\"], v[\"val\"])",
        "                count += 1",
        "print(count, \"annual values\")");
    } else if (mode === "full_text_search") {
      body = lines(
        "PHRASE = '\"supply chain\"'   # change this; keep the inner quotes for an exact phrase",
        "for wanted in " + py(tk) + ":",
        "    c = company(wanted)",
        "    if not c:",
        "        print(wanted, \"not found\")",
        "        continue",
        "    r = requests.get(\"https://efts.sec.gov/LATEST/search-index\", headers=HEADERS, timeout=60,",
        "                     params={\"q\": PHRASE, \"forms\": " + py(forms.join(",").toUpperCase()) + ", \"ciks\": f\"{c['cik_str']:010d}\"})",
        "    r.raise_for_status()",
        "    hits = r.json()[\"hits\"]",
        "    for h in hits[\"hits\"][:" + limit + "]:",
        "        adsh, doc = h[\"_id\"].split(\":\")",
        "        print(h[\"_source\"][\"form\"], h[\"_source\"][\"file_date\"], f\"https://www.sec.gov/Archives/edgar/data/{c['cik_str']}/{adsh.replace('-', '')}/{doc}\")",
        "    print(hits[\"total\"][\"value\"], \"matching documents for\", c[\"title\"])");
    } else {
      body = lines(
        "FORMS = " + py(forms.map(function (f) { return f.toUpperCase(); })),
        "for wanted in " + py(tk) + ":",
        "    c = company(wanted)",
        "    if not c:",
        "        print(wanted, \"not found\")",
        "        continue",
        "    f = requests.get(f\"https://data.sec.gov/submissions/CIK{c['cik_str']:010d}.json\", headers=HEADERS, timeout=30).json()[\"filings\"][\"recent\"]",
        "    rows = [x for x in zip(f[\"form\"], f[\"filingDate\"], f[\"items\"], f[\"accessionNumber\"], f[\"primaryDocument\"]) if x[0] in FORMS]",
        "    for form, date, items, adsh, doc in rows[:" + limit + "]:",
        "        print(form, date, items, f\"https://www.sec.gov/Archives/edgar/data/{c['cik_str']}/{adsh.replace('-', '')}/{doc}\")",
        "    print(len(rows), \"filings for\", c[\"title\"])");
    }
    return { links: links, code: [python(lines("import requests", "", ua, find, "", body), "requests")], ex: ex };
  };

  B["telegram-channel-search"] = function (i) {
    var search = str(i.mode) === "search_by_keyword", ex = "";
    var ch = uniq(list(i.channels).map(function (c) { return c.replace(/^https?:\/\/(www\.)?t\.me\/(s\/)?/i, "").replace(/^@/, "").replace(/[/?#].*$/, ""); })
      .filter(function (c) { return /^[A-Za-z0-9_]{4,32}$/.test(c); })).slice(0, 10);
    if (!ch.length) { ch = ["telegram"]; ex = "the channel @telegram"; }
    return {
      links: ch.map(function (c) { return { t: "Open @" + c + " in the web preview", u: "https://t.me/s/" + c }; }),
      code: [python(lines(
        "import requests",
        "from bs4 import BeautifulSoup",
        "",
        "LIMIT = " + int(i.maxPostsPerChannel, 50, 500),
        "KEYWORD = " + (search ? "\"update\"   # the word to search for in each channel" : "\"\"   # set a word to search inside the channel"),
        "",
        "for channel in " + py(ch) + ":",
        "    posts, before = {}, None",
        "    while len(posts) < LIMIT:",
        "        params = {k: v for k, v in ((\"q\", KEYWORD), (\"before\", before)) if v}",
        "        soup = BeautifulSoup(requests.get(f\"https://t.me/s/{channel}\", params=params, timeout=30).text, \"html.parser\")",
        "        if not posts:",
        "            info = soup.select_one(\".tgme_channel_info_counter\")",
        "            print(channel, info.get_text(\" \") if info else \"no public preview\")",
        "        new = {}",
        "        for m in soup.select(\".tgme_widget_message[data-post]\"):",
        "            text, views, when = (m.select_one(s) for s in (\".tgme_widget_message_text\", \".tgme_widget_message_views\", \"time[datetime]\"))",
        "            new[int(m[\"data-post\"].split(\"/\")[-1])] = (when and when[\"datetime\"][:10], views and views.text, text.get_text(\" \")[:120] if text else \"\")",
        "        if not new or min(new) == before:",
        "            break",
        "        posts.update(new)",
        "        before = min(new)",
        "    for post_id in sorted(posts, reverse=True)[:LIMIT]:",
        "        print(post_id, *posts[post_id])",
        "    print(len(sorted(posts)[-LIMIT:]), \"posts\")"), "requests beautifulsoup4")],
      ex: ex,
    };
  };

  B["threads-profile-search"] = function (i) {
    var ex = "";
    var us = uniq(list(i.usernames).map(function (u) { return u.replace(/^https?:\/\/(www\.)?threads\.(net|com)\/@?/i, "").replace(/^@/, "").replace(/[/?#].*$/, ""); })
      .filter(function (u) { return /^[A-Za-z0-9._]{1,30}$/.test(u); })).slice(0, 10);
    if (!us.length) { us = ["nasa"]; ex = "@nasa"; }
    return {
      links: us.map(function (u) { return { t: "Open @" + u + " on Threads", u: "https://www.threads.com/@" + u }; }),
      code: [python(lines(
        "import html, re, requests",
        "",
        "count = 0",
        "for name in " + py(us) + ":",
        "    page = requests.get(f\"https://www.threads.com/@{name}\", timeout=30).text",
        "    found = re.search(r'og:description\" content=\"([^\"]*)', page)",
        "    print(name, \"|\", html.unescape(found[1]) if found else \"not found\")   # followers, thread count, bio",
        "    count += bool(found)",
        "print(count, \"profiles\")"), "requests")],
      ex: ex,
    };
  };

  B["threads-keyword-monitor"] = function (i) {
    var tags = str(i.mode) === "hashtag", ex = "";
    var terms = (tags ? list(i.hashtags) : list(i.searchQueries).concat(list(i.hashtags))).map(function (t) { return t.replace(/^#/, ""); }).filter(Boolean);
    if (!terms.length) { terms = [tags ? "photography" : "web scraping"]; ex = "\"" + terms[0] + "\""; }
    var type = tags ? "tags" : str(i.sort) === "recent" ? "recent" : "default";
    return {
      links: uniq(terms).slice(0, 10).map(function (t) {
        return { t: "Open Threads " + (tags ? "tag results" : type === "recent" ? "recent posts" : "top posts") + " for \"" + t + "\"", u: "https://www.threads.com/search?q=" + enc(t) + "&serp_type=" + type };
      }), code: [], ex: ex,
    };
  };

  B["youtube-shorts-search"] = function (i) {
    var ex = "", links = [], handles = [];
    var ins = list(i.startUrls);
    if (!ins.length) { ins = ["@MrBeast"]; ex = "@MrBeast"; }
    ins.slice(0, 10).forEach(function (s) {
      var tag = s.match(/youtube\.com\/hashtag\/([^\/?#\s]+)/i);
      if (tag) { try { s = "#" + decodeURIComponent(tag[1]); } catch (e) { s = "#" + tag[1]; } }
      var h = s.match(/^(?:https?:\/\/(?:www\.)?youtube\.com\/)?@([\w.-]+)/i), short = s.match(/youtube\.com\/shorts\/([\w-]{6,})/i);
      if (h) { handles.push(h[1]); links.push({ t: "Open the Shorts tab of @" + h[1], u: "https://www.youtube.com/@" + enc(h[1]) + "/shorts" }); }
      else if (short) links.push({ t: "Title and channel of this Short as JSON (oEmbed)", u: "https://www.youtube.com/oembed?format=json&url=" + enc("https://www.youtube.com/shorts/" + short[1]) });
      else if (/^#[^\s#]+$/.test(s)) links.push({ t: "Open Shorts tagged " + s, u: "https://www.youtube.com/hashtag/" + enc(s.slice(1).toLowerCase()) + "/shorts" });
      else if (!/^https?:/i.test(s)) links.push({ t: "Search YouTube for \"" + s + "\", Shorts only", u: "https://www.youtube.com/results?search_query=" + enc(s) + "&sp=EgIQCQ%253D%253D" });
    });
    var code = !handles.length ? [] : [python(lines(
      "import re, requests",
      "import xml.etree.ElementTree as ET",
      "",
      "NS = {\"a\": \"http://www.w3.org/2005/Atom\", \"m\": \"http://search.yahoo.com/mrss/\"}",
      "total = 0",
      "for handle in " + py(uniq(handles)) + ":",
      "    page = requests.get(f\"https://www.youtube.com/@{handle}/shorts\", timeout=30).text",
      "    channel_id = re.search(r'\"externalId\":\"(UC[\\w-]{22})\"', page)[1]",
      "    # UUSH + the channel ID without its UC prefix is the playlist of that channel's Shorts",
      "    feed = requests.get(\"https://www.youtube.com/feeds/videos.xml\", params={\"playlist_id\": \"UUSH\" + channel_id[2:]}, timeout=30)",
      "    feed.raise_for_status()",
      "    shorts = ET.fromstring(feed.content).findall(\"a:entry\", NS)",
      "    for s in shorts:",
      "        print(s.find(\"a:published\", NS).text[:10], s.find(\".//m:statistics\", NS).get(\"views\"), \"views |\", s.find(\"a:title\", NS).text, \"|\", s.find(\"a:link\", NS).get(\"href\"))",
      "    total += len(shorts)",
      "print(total, \"Shorts\")"), "requests")];
    return { links: links, code: code, ex: ex };
  };

  // DOL disclosure workbook (H-1B labor condition applications): the newest quarterly file when last tested
  var LCA_FILE = "LCA_Disclosure_Data_FY2026_Q4.xlsx";
  function lca(v, tail) {
    return python(lines(
      "import csv, os, statistics, urllib.request",
      "from collections import Counter",
      "from openpyxl import load_workbook",
      "",
      "FILE = " + py(LCA_FILE) + "   # newer files: https://www.dol.gov/agencies/eta/foreign-labor/performance",
      "ROLE, CITY = " + py(v.role) + ", " + py(v.city) + "   # \"\" means any",
      "STATE, EMPLOYER = " + py(v.state) + ", " + py(v.employer) + "   # state as two letters, such as \"TX\"",
      "PER_YEAR = {\"Year\": 1, \"Month\": 12, \"Bi-Weekly\": 26, \"Week\": 52, \"Hour\": 2080}",
      "",
      "if not os.path.exists(FILE):   # about 80 MB, downloaded once",
      "    urllib.request.urlretrieve(\"https://www.dol.gov/media/\" + FILE, FILE)",
      "",
      "table = load_workbook(FILE, read_only=True).worksheets[0].iter_rows(values_only=True)",
      "col = {name: n for n, name in enumerate(next(table))}",
      "rows = []",
      "for line in table:   # reading the file takes a minute or two",
      "    get = lambda name: str(line[col[name]] or \"\").strip()",
      "    if get(\"CASE_STATUS\") != \"Certified\" or get(\"VISA_CLASS\") != \"H-1B\":",
      "        continue",
      "    if ROLE.lower() not in (get(\"JOB_TITLE\") + \" | \" + get(\"SOC_TITLE\")).lower() or EMPLOYER.lower() not in get(\"EMPLOYER_NAME\").lower():",
      "        continue",
      "    if (CITY and get(\"WORKSITE_CITY\").lower() != CITY.lower()) or (STATE and get(\"WORKSITE_STATE\").lower() != STATE.lower()):",
      "        continue",
      "    wage = float(line[col[\"WAGE_RATE_OF_PAY_FROM\"]] or 0) * PER_YEAR.get(get(\"WAGE_UNIT_OF_PAY\"), 0)",
      "    rows.append((get(\"EMPLOYER_NAME\"), get(\"JOB_TITLE\"), get(\"WORKSITE_CITY\"), get(\"WORKSITE_STATE\"), round(wage)))",
      "",
      tail,
      "print(len(rows), \"certified H-1B filings\")"), "openpyxl");
  }
  var LCA_TAIL = {
    top: lines("for employer, n in Counter(r[0] for r in rows).most_common(25):", "    print(n, employer)"),
    titles: lines("for title, n in Counter(r[1] for r in rows).most_common(25):", "    print(n, title)"),
    wages: lines("wages = sorted(r[4] for r in rows if r[4])", "if len(wages) > 1:", "    p25, median, p75 = statistics.quantiles(wages, n=4)",
      "    print(\"yearly wage offered: 25th percentile\", round(p25), \"median\", round(median), \"75th percentile\", round(p75))"),
    csv: lines("with open(\"h1b_filings.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:",
      "    csv.writer(f).writerows([(\"employer\", \"job_title\", \"city\", \"state\", \"yearly_wage\")] + rows)"),
  };
  function lcaTool(pick) {
    return function (i) {
      var mode = str(i.mode), ex = "", v = { role: str(i.role), city: str(i.city), state: str(i.state), employer: str(i.employer) };
      if (!v.role && !v.city && !v.state && !v.employer) {
        if (mode === "company-check") { v.employer = "Microsoft"; ex = "Microsoft"; } else { v.role = "software engineer"; v.city = "Seattle"; ex = "software engineer in Seattle"; }
      }
      return { links: [{ t: "DOL page with every disclosure file", u: "https://www.dol.gov/agencies/eta/foreign-labor/performance" }], code: [lca(v, LCA_TAIL[pick[mode] || "top"])], ex: ex };
    };
  }
  B["visa-sponsor-finder"] = lcaTool({ "sponsor-finder": "top", "company-check": "titles", "salary-lookup": "wages", "bulk-export": "csv" });
  B["salary-benchmark-lookup"] = lcaTool({ "salary-benchmark": "wages", "salary-samples": "csv" });

  /* ---------- public ---------- */
  function build(id, input) {
    var r = B[id] ? B[id](input || {}) : null;
    return r && (r.links.length || r.code.length) ? r : null;
  }
  function html(r) {
    var h = "";
    if (r.ex) h += '<p class="diy-ex">Example values (' + esc(r.ex) + ") until you fill in the form above.</p>";
    if (r.links.length) h += '<ul class="diy-links">' + r.links.map(function (l) {
      return '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + "</a><code>" + esc(l.u) + "</code></li>";
    }).join("") + "</ul>";
    r.code.forEach(function (c) {
      h += '<div class="json-panel"><span class="diy-l">' + esc(c.t) + '</span><button type="button" class="copy-btn" data-diy-copy>copy</button><pre><code class="language-' + esc(c.l) + '">' + esc(c.c) + "</code></pre></div>";
    });
    return h;
  }
  return { ids: Object.keys(B), build: build, html: html };
})();
