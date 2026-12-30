# How to Build a Threads Scraper for Meta Profiles and Posts

> A practical, honest guide to building a Threads scraper for Meta's threads.com — what loads cookie-free, what doesn't, and a runnable example.

- URL: https://datatooly.xyz/guides/build-threads-scraper-profiles-posts/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-06-13
- Updated: 2026-12-30
- Free tool: [Scrape Threads profiles, posts & hashtags](https://datatooly.xyz/threads-profile-search/)
- Run this exact query on Apify: [Scrape Threads profile data, bio and follower counts](https://apify.com/constructive_calm/threads-scraper/examples/threads-scrape-profile-data?fpr=v77kxu)
- Another example on Apify: [Scrape recent Threads posts from a list of users](https://apify.com/constructive_calm/threads-scraper/examples/threads-scrape-user-posts?fpr=v77kxu)
- Tags: api, webscraping, socialmedia, datascience

To build a Threads scraper, start with the public profile page at `https://www.threads.com/@username`. A plain `requests` call returns the name, bio and rounded follower count. For the exact count and a handful of recent posts, open the page in a headless browser and parse the embedded JSON. Neither needs a login; search, hashtags and reply trees return only a sample. Meta's official Threads API covers publishing and limited reading, and needs a registered app.

*Last tested: December 30, 2026. A default `requests` call returned a public profile's name, bio and rounded counts, and headless Chrome, logged out, returned the exact follower count and 5 recent posts.*

This guide is the honest version. I'll show you what loads without authentication, what doesn't, where Meta's official API helps versus where it doesn't, and a runnable code example you can adapt today.

| Data | Logged out | How complete |
|---|---|---|
| Profile | Yes | Name, handle, bio, follower count, links |
| A user's posts | Partly | The most recent few; 5 posts in the test below |
| Reply trees | Partly | Roughly 15–30 public posts that quote or reference the post |
| Keyword search and hashtags | Partly | A top sample, not an archive |

## Fact #1: It's threads.com now, not threads.net

A surprising number of tutorials still hardcode `threads.net`. That's stale. On **April 24, 2025**, Meta officially migrated the canonical domain from `threads.net` to **`threads.com`**. Meta didn't own the `.com` at launch — it belonged to a messaging startup — and acquired it in September 2024 before flipping the canonical domain the following spring. Old `threads.net` URLs now redirect, but if you're writing a **Threads scraper**, target `threads.com` directly so you skip a redirect hop and avoid brittle string matching.

```python
# Do this
PROFILE_URL = "https://www.threads.com/@zuck"

# Not this (redirects, and you may parse a redirect interstitial)
# PROFILE_URL = "https://www.threads.net/@zuck"
```

## Fact #2: There is no open public API for general scraping

This is the part people get wrong in both directions, so let's be precise.

Meta *does* publish an official [Threads API](https://developers.facebook.com/documentation/threads/overview), opened to developers in 2024. It is genuinely useful for some things: publishing posts on behalf of an authenticated user, tokenless **oEmbed** for embedding public posts, and a limited ability to search public posts by author or media type. But it is **not an open data firehose**. To use it meaningfully you register a Meta Developer App and go through App Review, and the read surface is narrow and account-scoped — it's built for "let my app post and embed," not "let me pull arbitrary public profiles and their post history at scale."

So when someone says "just use the API," the honest answer is: the official API solves *publishing* well and *bulk public reading* poorly. For competitive research, audience analysis, or trend tracking across accounts you don't own, you're going to read the public web surface instead. Which brings us to the good news.

## Fact #3: Public profiles and posts render cookie-free

Threads shows a public profile and its latest posts to logged-out visitors, so you don't need cookies, an account or GraphQL `doc_id` juggling. How much you get depends on how you load the page. This is what `https://www.threads.com/@zuck` returned on 30 December 2026:

| How the page was requested | What came back |
|---|---|
| `requests` with its default User-Agent | HTTP 200, with the name, bio, rounded follower count and thread count in the `og:title` and `og:description` tags; no posts |
| Plain HTTP request (`curl`) with a browser User-Agent | HTTP 200, an app shell: no profile data, no posts |
| Headless Chrome, no login | Profile fields and 5 posts, as JSON inside `<script type="application/json">` blocks |

Older versions of this guide read a JSON-LD block from the raw HTML. That no longer works: there was no `application/ld+json` on the page in any of these cases.

### The light way: profile summary with `requests`

If the summary is all you need, skip the browser:

```python
import html, re, sys
import requests

name = sys.argv[1] if len(sys.argv) > 1 else "zuck"
# Keep requests' default User-Agent: a browser one got a page without these tags.
r = requests.get(f"https://www.threads.com/@{name}", timeout=60)
r.raise_for_status()
tags = dict(re.findall(r'<meta property="og:(title|description)" content="([^"]*)"', r.text))
if "description" not in tags:
    sys.exit("No profile summary: blocked, private, or the page layout changed")
print(html.unescape(tags.get("title", "")))
print(html.unescape(tags["description"]))
```

On 30 December 2026 it printed:

```text
Mark Zuckerberg (@zuck) • Threads, Say more
6.5M Followers • 185 Threads • Mostly superintelligence and MMA takes. See the latest conversations with @zuck.
```

### The full way: exact count and recent posts with Chrome

This example lets Chrome render the page, then walks the embedded JSON. It needs Python 3.10 or later and an installed Chrome or Chromium, and no other packages. If Chrome isn't on your PATH, set the `CHROME` environment variable to its full path.

```python
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

SCRIPT_RE = re.compile(r'<script[^>]*type="application/json"[^>]*>(.*?)</script>', re.S)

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

def dicts(node):
    """Yield every JSON object nested anywhere inside a decoded block."""
    if isinstance(node, dict):
        yield node
    for child in (node.values() if isinstance(node, dict) else node if isinstance(node, list) else ()):
        yield from dicts(child)

def parse_profile(page, username):
    profile, posts = {}, {}
    m = re.search(r'<meta property="og:description" content="([^"]*)"', page)
    if m:
        profile["summary"] = html.unescape(m[1])
    for block in SCRIPT_RE.findall(page):
        try:
            data = json.loads(block)
        except ValueError:
            continue
        for d in dicts(data):
            if d.get("username") == username and "follower_count" in d:
                profile.update({k: d.get(k) for k in ("full_name", "biography", "follower_count")})
            if isinstance(d.get("code"), str) and "caption" in d and "taken_at" in d:
                if (d.get("user") or {}).get("username") == username:
                    posts[d["code"]] = {
                        "url": f"https://www.threads.com/@{username}/post/{d['code']}",
                        "taken_at": d["taken_at"],               # unix seconds
                        "text": (d["caption"] or {}).get("text"),
                        "likes": d.get("like_count"),
                    }
    return profile, sorted(posts.values(), key=lambda p: -p["taken_at"])

if __name__ == "__main__":
    name = sys.argv[1] if len(sys.argv) > 1 else "zuck"
    profile, posts = parse_profile(load_page(f"https://www.threads.com/@{name}"), name)
    if not profile and not posts:
        sys.exit("No profile data: blocked, private, or the page layout changed")
    print(json.dumps(profile, indent=2, ensure_ascii=False))
    print(len(posts), "posts")
    for p in posts:
        print(p["taken_at"], p["likes"], (p["text"] or "")[:60].replace("\n", " "))
```

For `zuck` it printed the full name, the bio, a follower count of 6,504,404 and five posts with their time, like count and text.

A few notes so this holds up in production:

- **Walk the JSON, don't hard-code a path.** The objects are nested deep inside Meta's own envelope, and the path can move. The script looks for objects by their keys instead.
- **Keep a fallback.** The `og:description` meta tag repeats the rounded follower count, the number of threads and the bio, so the script reads it as well.
- **Treat an empty result as "blocked", not "no posts".** The script exits with a message when it finds neither a profile nor posts.
- **Validate the host.** If you accept arbitrary input URLs, make sure the host is *exactly* `threads.com` (or `www.threads.com`). A naive suffix check like "ends with threads.com" will happily accept `notthreads.com` and open you to SSRF. Match the host, not a substring.

## Fact #4: Search and reply-trees are the hard part

Here's where logged-out reading hits its ceiling, and where honest expectation-setting matters.

**Profiles and a profile's latest posts: easy.** Public and cookie-free. The summary comes with a plain request, and the posts come once a browser has rendered the page. Older posts are not in that first page.

**Full reply trees: limited.** Without an authenticated session, a post's discussion tree returns only the publicly-indexed posts that reference or quote it — roughly 15–30 — not the complete comment list. The deep thread requires a login Threads doesn't hand to anonymous crawlers.

**Keyword search and hashtags: partial.** You can pull top results for a tag or query from the public surface, but the volume and depth are capped by what Threads chooses to expose to logged-out users. Treat search/hashtag as "top sample," not "exhaustive archive," and design your downstream analytics around a sample, not a census.

This isn't a flaw in your code — it's the platform boundary. A good **Threads scraper** is explicit about which mode returns complete data (profile, posts-by-user) and which returns a public subset (search, hashtag, reply-tree). On the legal side, logged-out scraping of public data has generally been treated more favorably by US case law than authenticated scraping (e.g., *hiQ v. LinkedIn*, *Meta v. Bright Data*) — but that's a posture, not legal advice. Read Meta's terms and your own jurisdiction.

## Putting it together: modes you actually want

A complete Threads scraper usually exposes these modes:

1. **Profile** — handle, bio, follower count, bio links, verification.
2. **Posts by user** — recent posts for one or more usernames.
3. **Post detail** — a source post plus its public quote-reposts/references.
4. **Search** — top results for a keyword (sampled).
5. **Hashtag** — top posts for a tag (sampled).
6. **Monitor** — emit only posts new since your last run, for ongoing tracking.

Only the profile is complete. The other modes return a recent slice, a sample or a delta. Knowing that distinction up front saves you from promising stakeholders an "everything" dataset the platform won't give you.

## A faster path than hand-rolling it

The code above works, but going from "fetches one profile" to "retries transient failures, rotates IPs when Meta rate-limits, paginates posts, and dedupes a monitor run" is real engineering. If you'd rather skip the maintenance treadmill, I built two things to help.

First, a free **[Threads query builder](https://datatooly.xyz/threads-profile-search/)**. Important honest caveat: it is a *query builder*, **not** a live in-browser scraper. Threads isn't CORS-open, so nothing fetches live results in your tab. You pick a mode, type usernames or a query, set limits, and it previews the exact **output shape** so you know the field structure before you run anything. It's the fastest way to design your schema.

Second, the backing **[Threads Scraper actor on Apify](https://apify.com/constructive_calm/threads-scraper?fpr=v77kxu)** runs the configured job for real. It reads the same public pages (no login, no cookie management), supports all six modes above including monitor-deltas and bio-contact extraction, and is **pay-as-you-go**: $3.50 per 1,000 posts and $5 per 1,000 profiles, with no start fee, so you can validate output on a small run first.

*Disclosure: I built the query-builder tool and the Apify actor referenced above.*

Whether you hand-roll it with the snippet here or run the actor, the takeaways are the same: target `threads.com`, expect no open public API, use a plain request for the profile summary, render the page for recent posts, and treat search/hashtag/reply-trees as public samples rather than complete archives. Build for those boundaries and your scraper stays correct as Threads keeps shipping changes.

## Related guides

- [How to Scrape Reddit Without the API (After the 2023 Price Changes)](https://datatooly.xyz/guides/scrape-reddit-without-api/)
- [How to Scrape a Telegram Channel Without Login (No API Key)](https://datatooly.xyz/guides/scrape-telegram-channel-without-login/)
- [threads_keyword_search: App Review, 2,200 Limit, Workaround](https://datatooly.xyz/guides/threads-keyword-search-without-app-review/)
- [Scrape YouTube Shorts Data: Exact Views, Likes & Comments](https://datatooly.xyz/guides/scrape-youtube-shorts-data/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
