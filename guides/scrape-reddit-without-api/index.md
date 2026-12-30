# How to Scrape Reddit Without the API (After the 2023 Price Changes)

> What still works for getting Reddit data without API credentials, tested December 30, 2026: a post archive and oEmbed, with Python. And what is now blocked.

- URL: https://datatooly.xyz/guides/scrape-reddit-without-api/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-05-31
- Updated: 2026-12-30
- Free tool: [Search Reddit by keyword or subreddit — and export it clean](https://datatooly.xyz/reddit-search-builder/)
- Run this exact query on Apify: [Search all of Reddit for a keyword](https://apify.com/constructive_calm/reddit-scraper-pro/examples/reddit-sitewide-keyword-search?fpr=v77kxu)
- Another example on Apify: [Scrape a subreddit's top posts of the week](https://apify.com/constructive_calm/reddit-scraper-pro/examples/reddit-scrape-subreddit-top-posts?fpr=v77kxu)
- Tags: webscraping, python, api, datascience

You can still get Reddit data without API credentials, but not by scraping reddit.com. Listings, search, `.json` and RSS are now blocked or empty for scripts. Two routes answered without a key: PullPush, a third-party archive that ended in mid-October 2026 when I checked, and Reddit's oEmbed endpoint, one post at a time. For live data, use Reddit's official API.

*Last tested: December 30, 2026. Every route in the table below was requested from a home connection with no login, and the Python script returned 200 archived posts.*

## What works and what is blocked

| Route | Result on 30 December 2026 | Use it for |
|---|---|---|
| `api.pullpush.io` (third-party archive) | HTTP 200, full post and comment JSON | Past posts by subreddit, keyword or date |
| `www.reddit.com/oembed?url=<post URL>` | HTTP 200, JSON with title and author | Checking one post you already know |
| `old.reddit.com/r/{sub}/`, and its `.json`, `.rss` and `/search` | `302` to `/login/?reason=lor2` | Blocked |
| `www.reddit.com/r/{sub}/`, `/search/`, a comments page | HTTP 200, but only a JavaScript check page with no posts | Blocked |
| The same `www` pages in headless Chrome, logged out | A "Prove your humanity" page or an error page | Blocked |
| `www.reddit.com/r/{sub}/.json` and `/search.json` | HTTP 403 | Blocked |
| `www.reddit.com/r/{sub}/.rss` and `/search.rss` | HTTP 404 with an empty feed titled "Not Found", or HTTP 429 | Not usable |
| `oauth.reddit.com` without a token | HTTP 403 | Needs the official API |

The requests used an ordinary Chrome user agent. A script that names itself, such as `research-bot/1.0`, ended at the same login page on old Reddit.

Two of these are easy to misread. The `www` pages answer HTTP 200, so a scraper that only checks the status code will record "no posts found" when it was blocked. The feeds return valid XML with no entries, so a feed reader shows an empty subreddit instead of an error. Check for the data itself.

Most older tutorials teach the `.json` trick or parsing `old.reddit.com`, and so did earlier versions of this page. Neither works for a new reader today. I last saw old Reddit's listings load for some clients in November 2026, when search already returned 403.

## Route 1: past posts from the PullPush archive

PullPush is an archive of Reddit posts and comments run by a third party, not by Reddit. It needs no key. These calls worked:

| Goal | Request |
|---|---|
| Newest archived posts in a subreddit | `/reddit/search/submission/?subreddit=programming&size=100` |
| Posts matching a keyword | `/reddit/search/submission/?subreddit=python&q=beautifulsoup` |
| Posts in a date range | `/reddit/search/submission/?subreddit=python&after=1735689600&before=1738368000` |
| Comments | `/reddit/search/comment/?subreddit=python&size=5` |

`after` and `before` are Unix seconds, and results come newest first. To go further back, pass the oldest `created_utc` you have as the next `before`.

This script does that paging, writes a CSV, and then asks Reddit's oEmbed endpoint whether the newest post is still there. It needs `requests`:

```python
import csv
import sys
import time
from datetime import datetime, timezone

import requests

ARCHIVE = "https://api.pullpush.io/reddit/search/submission/"
OEMBED = "https://www.reddit.com/oembed"

def get_json(url, params, tries=4):
    """GET with backoff. The archive is a free service and sometimes times out."""
    for i in range(tries):
        try:
            r = requests.get(url, params=params, timeout=60)
            if r.status_code == 200:
                return r.json()
            print(f"HTTP {r.status_code}, retrying", file=sys.stderr)
        except (requests.RequestException, ValueError) as e:
            print(f"{type(e).__name__}, retrying", file=sys.stderr)
        time.sleep(5 * (i + 1))
    raise RuntimeError(f"no answer from {url}")

def archived_posts(subreddit, query=None, limit=200):
    """Newest archived posts first, walking back in time with `before`."""
    rows, seen, before = [], set(), None
    while len(rows) < limit:
        params = {"subreddit": subreddit, "size": 100}
        if query:
            params["q"] = query
        if before:
            params["before"] = before
        page = [p for p in get_json(ARCHIVE, params)["data"] if p["id"] not in seen]
        if not page:
            break
        for p in page:
            seen.add(p["id"])
            rows.append({
                "id": p["id"],
                "created": datetime.fromtimestamp(int(p["created_utc"]), timezone.utc).isoformat(),
                "title": p["title"],
                "archived_score": p.get("score"),
                "archived_comments": p.get("num_comments"),
                "url": "https://www.reddit.com" + p["permalink"],
            })
        before = min(int(p["created_utc"]) for p in page)
        time.sleep(2)
    return rows[:limit]

def live_title(url):
    """Ask Reddit's own oEmbed endpoint about one post. None if it won't answer."""
    r = requests.get(OEMBED, params={"url": url}, timeout=30)
    return r.json().get("title") if r.status_code == 200 else None

if __name__ == "__main__":
    sub = sys.argv[1] if len(sys.argv) > 1 else "programming"
    posts = archived_posts(sub, sys.argv[2] if len(sys.argv) > 2 else None)
    if not posts:
        sys.exit("The archive returned no posts for that search.")
    with open("reddit_posts.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=posts[0].keys())
        w.writeheader()
        w.writerows(posts)
    print(f"{len(posts)} posts, {posts[-1]['created'][:10]} to {posts[0]['created'][:10]} -> reddit_posts.csv")
    print("newest archived post:", posts[0]["title"])
    print("live title on Reddit:", live_title(posts[0]["url"]))
```

Save it as `reddit_archive.py`. Output on 30 December 2026:

```text
$ python reddit_archive.py programming
200 posts, 2026-09-27 to 2026-10-13 -> reddit_posts.csv
newest archived post: Built-in alternatives to pre-commit-hooks in prek and hk
live title on Reddit: Built-in alternatives to pre-commit-hooks in prek and hk
```

With a keyword, `python reddit_archive.py python beautifulsoup` returned 200 posts dated from March 2021 to July 2026.

### What the archive can't do

- **It is not live.** The newest post it had for r/programming was from 13 October 2026, eleven weeks before I ran the script. The newest r/Python comment was from 10 October. Always print the newest date you got.
- **Scores and comment counts are snapshots.** They show what the archive saw when it saved the post, not today's numbers. The newest posts I checked had a score of 1.
- **It can be slow or fail.** One keyword search across all of Reddit timed out after 60 seconds. Searches limited to a subreddit worked. The script retries with a growing pause.
- **It may keep things people deleted.** If an author has removed a post on Reddit, leave it out of your data too.
- **It could stop.** It is a free service with no promise attached. A similar archive, Arctic Shift, answered HTTP 500 to every request I sent the same day.

## Route 2: check one post with oEmbed

Reddit's oEmbed endpoint exists so that sites can embed posts. It takes a post URL and returns a small JSON object:

```bash
curl -s -G "https://www.reddit.com/oembed" \
  --data-urlencode "url=https://www.reddit.com/r/programming/comments/1x4x5b4/builtin_alternatives_to_precommithooks_in_prek/"
```

The useful fields are `title`, `author_name` and `html`, which is the embed code. There is no score, comment count or post text. A post that doesn't exist returned HTTP 404, and a subreddit URL returned HTTP 400, so you can't use it to list anything.

## Route 3: the official API, for anything live

If you need new posts, current scores, search or full comment threads, Reddit's Data API is the supported route. It does need credentials, so it isn't "without the API", but it is the only live route I can point you to that Reddit itself supports.

In outline, from Reddit's own documentation:

1. Register an app to get a client ID and secret.
2. Exchange them for an access token. The [OAuth2 guide](https://github.com/reddit-archive/reddit/wiki/OAuth2) covers the `client_credentials` grant, which suits a script that only reads. Tokens expire after one hour.
3. Send requests to `https://oauth.reddit.com`, not `www.reddit.com`, with the token in the `Authorization` header.
4. Page through listings with `after`. The [API reference](https://www.reddit.com/dev/api/) gives a maximum of 100 items per request.

The [Data API Terms](https://redditinc.com/policies/data-api-terms) (last revised 20 July 2026) set conditions that matter before you build:

- Commercial use, and research above the rate limits, needs "a separate agreement with Reddit".
- You must "not misrepresent or mask either the user agent or OAuth identity".
- You may not keep data "beyond your approved use case".

I didn't run this route, because it needs an account. Check the current rate limits and the approval process in Reddit's help pages before you plan around them. Those pages refused automated requests, so I haven't quoted figures from them.

## What about permission?

Reddit's [robots.txt](https://www.reddit.com/robots.txt) disallows every path for every user agent and points to its [Public Content Policy](https://support.reddithelp.com/hc/en-us/articles/26410290525844-Public-Content-Policy) for the rules on access and use. It also points researchers to [r/reddit4researchers](https://www.reddit.com/r/reddit4researchers/).

So a scraper that finds a way past the login page is working against a clear "no". I don't describe ways to do that here. Using an archive doesn't remove your duties either: posts were written by people, privacy law still applies, and an archive's copy doesn't give you a licence to republish.

## Which route should you pick?

- **Past discussions about a topic, up to a few months ago:** the archive script above.
- **Checking whether a post you know is still up:** oEmbed.
- **New posts, monitoring, current scores or full threads:** the official API.
- **A handful of posts, once:** open them in your browser and copy what you need.

## Plan the query first

The free [Reddit Search Builder](https://datatooly.xyz/reddit-search-builder/) helps you put together a search with a subreddit, a time window, a sort order and an exact phrase, and shows an example of the output fields. It builds the query and doesn't fetch live results.

## If you'd rather not build it

I also maintain a paid [Reddit Scraper](https://apify.com/constructive_calm/reddit-scraper-pro?fpr=v77kxu) on Apify. It takes a list of targets (keywords, `r/subreddit`, `r/subreddit keyword`, `u/user` or any Reddit link), can fetch comments, and has an `onlyNew` switch for scheduled runs. It costs $0.0025 per post, billed from the first item. It reads public Reddit pages rather than the official API, so the robots.txt and policy points above apply to it as well, and Reddit's blocking can affect it. I didn't run it for this test.

*Disclosure: I built the search builder and the Apify actor. The script above works without either.*

Sources: [Reddit Data API Terms](https://redditinc.com/policies/data-api-terms), [Reddit API reference](https://www.reddit.com/dev/api/), [Reddit OAuth2 guide](https://github.com/reddit-archive/reddit/wiki/OAuth2), [Reddit robots.txt](https://www.reddit.com/robots.txt), and live responses on 30 December 2026.

## Related guides

- [How to Scrape a Telegram Channel Without Login (No API Key)](https://datatooly.xyz/guides/scrape-telegram-channel-without-login/)
- [threads_keyword_search: App Review, 2,200 Limit, Workaround](https://datatooly.xyz/guides/threads-keyword-search-without-app-review/)
- [How to Build a Threads Scraper for Meta Profiles and Posts](https://datatooly.xyz/guides/build-threads-scraper-profiles-posts/)
- [Scrape YouTube Shorts Data: Exact Views, Likes & Comments](https://datatooly.xyz/guides/scrape-youtube-shorts-data/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
