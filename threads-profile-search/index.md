# Scrape Threads profiles, posts & hashtags

> A Threads scraper extracts public data from threads.com — profiles, posts, hashtags, and search results — into structured JSON or CSV. This free query builder lets you configure a scrape (mode, usernames, post limits) and preview the exact output shape, then run it live on the backing Apify actor, which is pay-as-you-go. No login or API key is required for public data.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Social & Community](https://datatooly.xyz/category/social-community/)
- URL: https://datatooly.xyz/threads-profile-search/
- Backing Apify actor: [threads-scraper](https://apify.com/constructive_calm/threads-scraper?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape recent Threads posts from a list of users](https://apify.com/constructive_calm/threads-scraper/examples/threads-scrape-user-posts?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [How to Build a Threads Scraper for Meta Profiles and Posts](https://datatooly.xyz/guides/build-threads-scraper-profiles-posts/)

Enter Threads usernames and preview the public profile records the actor extracts without a login: bio, follower count, verification and links.

## Key takeaways

- This page is a query builder: you configure the scrape and preview the output shape here, then run it live on the Apify actor — it does not fetch live Threads results in your browser.
- The backing actor scrapes public threads.com data in six modes: posts by user, profile, post detail (discussion tree), search, hashtag, and monitor (new posts since last run).
- No Threads login or API key is needed — public profiles and posts are read from server-rendered JSON embedded in the page.
- Output includes username, userId, follower count, bio, verification status, post text, engagement metrics (likes, replies, reposts, quotes), media URLs, and timestamps.
- The actor is pay-as-you-go: $3.50 per 1,000 posts and $5 per 1,000 profiles, with no start fee.
- Private accounts, full follower lists, and deep nested reply chains cannot be scraped without login; per-profile post volume is limited by what Threads serves publicly.

## How to use it

1. **Choose a scrape mode** — Select what you want to extract: posts by user (recent posts feed), profile (user info), hashtag, search, post detail (a post plus its public discussion tree), or monitor (only new posts since the last run). The default template uses posts-by-user mode.
2. **Enter usernames or queries** — Add the Threads usernames you want (without the @), or a hashtag/keyword for hashtag and search modes. For post detail mode, paste full threads.com post URLs. The builder accepts a list, so you can target several accounts in one run.
3. **Set the post limit** — Set maxPostsPerUser to cap how many recent posts to keep per account (the template defaults to 25). Threads shows logged-out visitors only about 4 to 5 recent posts per profile, so a higher cap does not return more.
4. **Preview the output shape** — Review the example output shown here — username, follower count, bio, post text, engagement metrics, media URLs, and timestamps — so you know the dataset structure before you run anything.
5. **Run it live on Apify** — Copy the generated config into the backing Apify actor and start the run. It is pay-as-you-go: $3.50 per 1,000 posts and $5 per 1,000 profiles, with no start fee. The actor executes the scrape and returns the dataset as JSON, CSV, or Excel.

## Example output

Placeholder rows that show the field shape only; no real person's data is published here.

| username | fullName | followerCount | isVerified | biography |
| --- | --- | --- | --- | --- |
| example-handle-1 | Example Person 1 | 100 | false | Example bio text |
| example-handle-2 | Example Person 2 | 100 | false | Example bio text |
| example-handle-3 | Example Person 3 | 100 | false | Example bio text |
| example-handle-4 | Example Person 4 | 100 | false | Example bio text |
| example-handle-5 | Example Person 5 | 100 | false | Example bio text |

## Free: run this yourself

Public Threads profiles open without an account. The link shows the recent posts; the script prints the follower count, thread count and bio.

Example values: @nasa. The form on the page fills in your own.

- [Open @nasa on Threads](https://www.threads.com/@nasa)

Python (pip install requests):

```python
import html, re, requests

count = 0
for name in ["nasa"]:
    page = requests.get(f"https://www.threads.com/@{name}", timeout=30).text
    found = re.search(r'og:description" content="([^"]*)', page)
    print(name, "|", html.unescape(found[1]) if found else "not found")   # followers, thread count, bio
    count += bool(found)
print(count, "profiles")
```

What this does not do. Threads shows a sign-up pop-up you can close with Esc, and only the newest posts (4 to 22 when tested) before it asks you to log in. The script does not return posts, because a plain request gets a page without them.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "profile",
  "maxPostsPerUser": 25
}
```

## Key facts

- Meta offers an official Threads API for developers. The backing actor does not use it: it reads public Threads pages. (Source: [Meta for Developers: Threads API](https://developers.facebook.com/docs/threads/overview))
- The backing actor reads public Threads profiles, posts, hashtags and search results without a login or cookies. (Source: [Threads Scraper on Apify](https://apify.com/constructive_calm/threads-scraper?fpr=v77kxu))
- The backing actor charges $3.50 per 1,000 posts, $5 per 1,000 profiles and $1.50 per 1,000 discussion posts, with no start fee. (Source: [Threads Scraper on Apify](https://apify.com/constructive_calm/threads-scraper?fpr=v77kxu))
- Threads shows logged-out visitors about 4 to 5 recent posts per profile and about 20 results per search. (Source: [Threads Scraper on Apify](https://apify.com/constructive_calm/threads-scraper?fpr=v77kxu))
- In hiQ Labs v. LinkedIn (April 2022), the Ninth Circuit upheld a preliminary injunction and said hiQ had raised serious questions about whether the Computer Fraud and Abuse Act applies to publicly accessible data. It was not a final ruling that scraping is legal. (Source: [Ninth Circuit opinion, 18 April 2022](https://cdn.ca9.uscourts.gov/datastore/opinions/2022/04/18/17-16783.pdf))

## FAQ

### What is a Threads scraper?

A Threads scraper is a tool that extracts public data from Meta's Threads (threads.com) — user profiles, posts, hashtags, and search results — and returns it as structured JSON or CSV instead of raw HTML. It reads data Threads already embeds in the page as server-rendered JSON. This builder configures the scrape and previews the output shape; the backing Apify actor runs it live and is pay-as-you-go.

### Do I need to log in or get an API key to scrape Threads?

No. Public Threads profiles and posts load without authentication, and the backing actor reads them cookie-free, so you do not need a Threads login or an official API key. Meta also offers an official Threads API for developers, which the actor does not use. Logged-out visitors see about 20 results per search, and full follower lists are not available without a login.

### Does this page scrape Threads live in my browser?

No. This is a query builder. You pick a mode (posts by user, profile, hashtag, search, post detail, or monitor), enter usernames or queries, set limits, and preview the exact output shape. The browser cannot fetch threads.com results directly because the page is not CORS-open to other sites. You copy the generated config and run it on the backing Apify actor, which executes the scrape and returns the dataset.

### What data fields can I extract from a Threads profile?

Profile mode returns username, userId, full name, biography, follower count, verification status, and profile/bio links. Post records add the post text, engagement metrics (likes, replies, reposts, and quotes), media URLs, timestamps, and whether a post is a reply or repost. An optional bio-contact step can parse emails and phone numbers from public bios for outreach.

### How many posts per profile can I scrape?

Threads shows logged-out visitors only the most recent few posts of a profile, about 4 to 5 as of November 2026. The maxPostsPerUser setting is an upper limit, not a promise, and the run log says when Threads showed fewer posts than your cap. Older posts sit behind a login, so you cannot page through an account's full history.

### Is scraping Threads legal?

In hiQ Labs v. LinkedIn (April 2022) the Ninth Circuit upheld a preliminary injunction and said hiQ had raised serious questions about whether the Computer Fraud and Abuse Act applies to publicly accessible data. That is not a final ruling that scraping is legal. Meta's Terms of Use restrict automated collection, and GDPR or similar laws can apply when you process personal data of EU residents. Scrape only public data, keep request rates reasonable, and review the relevant terms before commercial use.

### How much does the backing Threads actor cost?

The backing Apify actor has no start fee. It charges $3.50 per 1,000 posts, $5 per 1,000 profiles, $1.50 per 1,000 discussion posts, $0.01 per new post in monitor mode and $0.02 per bio-contact lookup.

### Can I scrape Threads followers or a full follower list?

Not completely. Threads does not display the entire follower or following list for large accounts to anonymous visitors, so no tool can export the full list without login — the unlisted entries simply are not served. You can reliably capture a profile's aggregate follower count, bio, links, and recent posts, but treat exhaustive follower-by-follower exports as out of scope for public scraping.

### Can I monitor a Threads account for new posts?

Yes. The backing actor has a monitor mode that detects only posts published since the previous run for the usernames you specify, instead of re-fetching everything. It keeps a per-user watermark in a named key-value store in your account, so scheduled runs can track a watchlist. Each run also returns and bills every user's profile row ($0.005) plus $0.01 per new post. You configure the usernames in this builder and then schedule the actor run on Apify to keep the dataset incrementally updated.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [LinkedIn profile scraper](https://datatooly.xyz/linkedin-profile-lookup/)
- [Threads keyword monitor](https://datatooly.xyz/threads-keyword-monitor/)
- [Reddit search tool](https://datatooly.xyz/reddit-search-builder/)
- [Telegram channel scraper](https://datatooly.xyz/telegram-channel-search/)
