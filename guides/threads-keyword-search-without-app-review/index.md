# threads_keyword_search: App Review, 2,200 Limit, Workaround

> What Meta's threads_keyword_search permission unlocks, why unapproved apps only search your own posts, the 2,200 queries/24h cap, and a Python monitor.

- URL: https://datatooly.xyz/guides/threads-keyword-search-without-app-review/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-09-29
- Updated: 2026-12-30
- Free tool: [Monitor Threads by keyword or hashtag](https://datatooly.xyz/threads-keyword-monitor/)
- Run this exact query on Apify: [Search Threads posts by keyword](https://apify.com/constructive_calm/threads-search-monitor/examples/threads-search-keyword-posts-2?fpr=v77kxu)
- Another example on Apify: [Search Threads within a date range](https://apify.com/constructive_calm/threads-search-monitor/examples/threads-date-window-search?fpr=v77kxu)
- Tags: python, webscraping, socialmedia, api

Without app review, Meta's Threads `keyword_search` endpoint only searches posts owned by the authenticated user. Public posts become searchable only after Meta approves your app for the `threads_keyword_search` permission. To monitor public keywords before (or instead of) that approval, read the public search page at `threads.com/search?q=…` and dedupe posts by their `code` between runs.

*Last tested: December 30, 2026. The script gathered 46 posts for one keyword without a login, and a second run reported 0 new; it now uses a normal headless Chrome because plain HTTP requests returned no posts.*

That is the whole trick. The rest of this guide covers what the official endpoint gives you once approved, how the public page ships its data, a monitoring script that only prints new posts, and where the public route stops.

## Why your keyword search only returns your own posts

The official endpoint is `GET /keyword_search` on the Threads Graph API. Per [Meta's documentation](https://developers.facebook.com/documentation/threads/keyword-search) (checked on 30 December 2026):

- It needs two permissions: `threads_basic` and `threads_keyword_search`.
- Until your app is approved for `threads_keyword_search`, "the search will be performed only on posts owned by the authenticated user." That is why a fresh app returns your own posts and nothing else.
- A user can send at most 2,200 queries in a rolling 24-hour window. Queries that return no results do not count.
- Parameters: `q` (required), `search_type` (`TOP` or `RECENT`), `search_mode` (`KEYWORD` or `TAG`), `media_type`, `since` / `until`, `limit` (default 25, max 100), and `author_username`.

If you can get through app review, use the API. It is the sanctioned route, and it gives you date bounds and 100 results per page, which the public page does not. The rest of this guide is for the case where you can't, or not yet: a prototype, a one-off research pull, or a team without a Meta business app.

## The public route: server-rendered search pages

Threads has three public URLs that matter for keyword monitoring:

| URL | What it shows |
|---|---|
| `https://www.threads.com/search?q=<term>&serp_type=default` | Relevance-ranked results for a keyword |
| `https://www.threads.com/search?q=<term>&serp_type=recent` | Newest-first results for the same keyword |
| `https://www.threads.com/tag/<name>` | A topic tag's feed (Threads' version of a hashtag) |

In a real browser, these pages end up with the post data embedded as JSON inside `<script type="application/json">` blocks, without a login. A plain HTTP request is not enough: with an ordinary browser user agent, `requests` or `curl` gets a thin app shell with no posts. So the script below lets Chrome open the page and reads the rendered HTML. On 30 December 2026 the default search view for "web scraping" held 27 posts that way.

The JSON is nested inside Meta's module envelope, and the exact path moves around between releases. So don't hard-code a path. Walk every block recursively and pick out anything that looks like a post: an object with a string `code`, a `caption`, a string `pk`, and either `taken_at` or `like_count`.

Two properties of these pages shape everything below:

1. **There is no cursor.** The page's `page_info` reports `has_next_page: false`. Each view renders a bounded sample, typically a few dozen posts, and you can't page deeper without logging in.
2. **The two views differ.** `default` (relevance) and `recent` (newest) overlap but aren't identical, so fetching both and merging on `code` widens what you see per term.

## Runnable Python: print only new posts per keyword

This script opens both views for each term in headless Chrome, with an empty profile and Chrome's own user agent, merges them, and compares the result with a local state file. It keeps each post's `code` plus a "high-water mark" timestamp, and prints only posts it hasn't returned before. Run it on a cron and you have a keyword monitor.

```python
import json, os, pathlib, re, shutil, subprocess, sys, tempfile, time
from urllib.parse import quote

SCRIPT_RE = re.compile(r'<script[^>]*type="application/json"[^>]*>(.*?)</script>', re.S)
STATE = pathlib.Path("threads_seen.json")

# Path to Chrome or Chromium. Set the CHROME environment variable if it isn't on your PATH.
CHROME = os.environ.get("CHROME") or next(
    filter(None, map(shutil.which, ("google-chrome", "chromium", "chrome"))), None)

def load_page(url):
    """Open a public page in headless Chrome, logged out, and return the rendered HTML."""
    if not CHROME:
        sys.exit("Chrome not found: set the CHROME environment variable to its path")
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:   # empty profile, no cookies
        out = subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={profile}",
             "--virtual-time-budget=20000", "--dump-dom", url],
            capture_output=True, timeout=120)
    return out.stdout.decode("utf-8", errors="replace")

def walk(node, posts, depth=0):
    """Collect post nodes: code + caption + pk + (taken_at or like_count)."""
    if depth > 30 or node is None:
        return
    if isinstance(node, list):
        for v in node:
            walk(v, posts, depth + 1)
    elif isinstance(node, dict):
        if (isinstance(node.get("code"), str) and "caption" in node
                and isinstance(node.get("pk"), str)
                and ("taken_at" in node or "like_count" in node)):
            old = posts.get(node["code"])
            if old is None or len(json.dumps(node)) > len(json.dumps(old)):
                posts[node["code"]] = node          # keep the richest copy
        for v in node.values():
            walk(v, posts, depth + 1)

def fetch_view(term, view, attempts=2):
    url = f"https://www.threads.com/search?q={quote(term)}&serp_type={view}"
    for i in range(attempts):
        posts = {}
        for block in SCRIPT_RE.findall(load_page(url)):
            try:
                walk(json.loads(block), posts)
            except ValueError:
                continue
        if posts:
            return list(posts.values())
        time.sleep(5 * (i + 1))     # zero posts: a login gate, an empty shell, or a real "no results"
    return []

def to_row(p, term):
    user, info = p.get("user") or {}, p.get("text_post_app_info") or {}
    return {
        "matchedQuery": term,
        "code": p["code"],
        "url": f"https://www.threads.com/@{user.get('username')}/post/{p['code']}",
        "username": user.get("username"),
        "text": (p.get("caption") or {}).get("text"),
        "takenAt": p.get("taken_at"),                  # unix seconds
        "likes": p.get("like_count"),
        "replies": info.get("direct_reply_count"),
        "reposts": info.get("repost_count"),
        "quotes": info.get("quote_count"),
    }

def monitor(terms):
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    new_rows = []
    for term in terms:
        prior = state.get(term, {})
        seen, high_water = set(prior.get("codes", [])), prior.get("lastTakenAt", 0)
        union = {}
        for view in ("recent", "default"):              # recency view first, then relevance
            for p in fetch_view(term, view):
                union.setdefault(p["code"], p)
        fresh = [p for p in union.values()
                 if p["code"] not in seen
                 and (p.get("taken_at") is None or p["taken_at"] > high_water)]
        new_rows += [to_row(p, term) for p in fresh]
        stamps = [p.get("taken_at") or 0 for p in union.values()] + [high_water]
        codes = list(dict.fromkeys([*union, *prior.get("codes", [])]))[:2000]   # newest first, capped
        state[term] = {"codes": codes, "lastTakenAt": max(stamps)}
        print(f"{term!r}: {len(union)} gathered, {len(fresh)} new", file=sys.stderr)
    STATE.write_text(json.dumps(state))
    return new_rows

if __name__ == "__main__":
    for row in monitor(sys.argv[1:] or ["web scraping"]):
        print(json.dumps(row, ensure_ascii=False))
```

It needs only the Python standard library (3.10 or later) and an installed Chrome or Chromium:

```bash
python threads_monitor.py "web scraping" "n8n"
```

If Chrome isn't on your PATH, set `CHROME` to its full path first. On 30 December 2026 the first run for "web scraping" printed `46 gathered, 46 new`, and a second run right after it printed `46 gathered, 0 new`.

The first run for a term prints everything currently visible. That's your baseline. After that, a post has to clear two gates to print: its `code` has never been seen, and it's newer than the last timestamp recorded for that term. The code check stops repeats. The timestamp check stops a post from coming back after its code ages out of the capped list.

## Field reference

These are the raw keys on each post node the walker collects, and what the script maps them to:

| Raw key | Script field | Notes |
|---|---|---|
| `code` | `code` | Short post ID, used in the URL. The dedupe key. |
| `pk` | — | Numeric post ID as a string |
| `user.username` | `username` | Author handle |
| `caption.text` | `text` | Post body. `caption` can be present with empty text. |
| `taken_at` | `takenAt` | Unix seconds |
| `like_count` | `likes` | |
| `text_post_app_info.direct_reply_count` | `replies` | |
| `text_post_app_info.repost_count` | `reposts` | |
| `text_post_app_info.quote_count` | `quotes` | |
| `image_versions2`, `carousel_media`, `video_versions` | — | Media candidates. Pick the largest `width × height`. |

The post URL is built as `https://www.threads.com/@<username>/post/<code>`. Use `threads.com`: `threads.net` URLs redirect, and a redirect is one more hop to go wrong.

## Pitfalls

- **Zero posts is ambiguous.** Threads can answer with a "Threads · Log in" gate or an empty shell instead of results, and this can vary by connection and by moment. That's why the script retries and logs "0 gathered" instead of treating the term as dead. Don't record it as "nobody posted about this".
- **It's slow.** Each view is a full browser page load, so a run over many terms takes minutes. That is also a polite pace.
- **Coverage is a sample, not an archive.** With no cursor, one term yields a few dozen posts at most, even when thousands exist. Widen coverage by monitoring related terms and by running more often, not by trying to page backwards.
- **Busy terms rotate.** For a high-volume keyword, consecutive fetches can surface different slices. Early runs will look "new-heavy" until the seen-set fills.
- **Tags are separate.** Topic tags live at `/tag/<name>`. Searching `q=%23name` gives an overlapping but different sample, so fetch both if a tag matters.
- **Date filters only narrow.** Filtering on `taken_at` trims what the page showed you. It can't reach older posts the page never exposed.
- **Terms and privacy.** Meta's terms restrict automated collection, and post authors are people. Collect public posts only, keep request rates modest, and have a lawful basis before you store or contact anyone.

## Do it without code

The free [Threads keyword monitor query builder](https://datatooly.xyz/threads-keyword-monitor/) lets you pick a mode (search, hashtag, or monitor), enter your terms, and set sort and limits. It generates a ready-to-run input and shows a fixed example of the output shape. It's a query builder: Threads isn't open to cross-site browser requests, so it doesn't fetch live posts in your browser.

## At scale

[Threads Search & Monitor on Apify](https://apify.com/constructive_calm/threads-search-monitor?fpr=v77kxu) runs the same public-page approach with the parts that are tedious to maintain yourself. It fetches through Apify datacenter proxies and automatically retries gated pages through residential. It merges the relevance and recency views (and the tag view for hashtags). Its monitor mode keeps the seen-codes and high-water state in a named key-value store in your own Apify account, so a scheduled run returns only new posts. Reply trees and author bio contacts are both opt-in. It's pay-as-you-go, charged per post returned. In monitor mode, only new posts are charged.

*Disclosure: I built the query builder and the actor. The script above works on its own.*

## FAQ

### Does the Threads API support keyword search?

Yes. `GET /keyword_search` accepts `q`, `search_type` (`TOP` or `RECENT`), `search_mode` (`KEYWORD` or `TAG`), `since`/`until` and `limit` up to 100. It needs the `threads_keyword_search` permission, and a user can make at most 2,200 queries per rolling 24 hours.

### Why does keyword_search only return my own posts?

Your app hasn't been approved for `threads_keyword_search` yet. Until it is, Meta scopes the search to posts owned by the authenticated user. Public posts become searchable after approval through App Review.

### Can I search Threads without logging in?

For public posts, yes. `threads.com/search?q=<term>` and `threads.com/tag/<name>` render public results for anonymous visitors. Private accounts and anything behind the login wall stay out of reach, and there's no cursor for deeper pages.

### How many posts can I get per keyword without the API?

A bounded sample per view, typically a few dozen posts. Merging the `default` and `recent` views widens it somewhat. For broader coverage, monitor several related terms on a schedule instead of trying to backfill one term's history.

### How do I get only new Threads posts for a keyword?

Store each post's `code` plus the newest `taken_at` you've seen for that term. On every run, emit only posts whose code is new and whose timestamp is newer than the stored mark, then update both. The script above does exactly this in a local JSON file.

### Is it threads.net or threads.com?

`threads.com`. Old `threads.net` links still redirect, but build URLs on `threads.com` directly.

## Quick answers

### What does the threads_keyword_search permission allow?

It lets an app call `GET /keyword_search` on the Threads API, together with `threads_basic`. Until Meta approves the app for `threads_keyword_search`, searches only cover posts owned by the authenticated user; after approval they cover public posts. A user can send at most 2,200 queries in a rolling 24-hour period, and queries that return no results don't count. `limit` goes up to 100. Source: Meta's Threads keyword search documentation, checked 2026-10-14.

## Related guides

- [How to Scrape Reddit Without the API (After the 2023 Price Changes)](https://datatooly.xyz/guides/scrape-reddit-without-api/)
- [How to Scrape a Telegram Channel Without Login (No API Key)](https://datatooly.xyz/guides/scrape-telegram-channel-without-login/)
- [How to Build a Threads Scraper for Meta Profiles and Posts](https://datatooly.xyz/guides/build-threads-scraper-profiles-posts/)
- [Scrape YouTube Shorts Data: Exact Views, Likes & Comments](https://datatooly.xyz/guides/scrape-youtube-shorts-data/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
