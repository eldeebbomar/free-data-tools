# Monitor Threads by keyword or hashtag

> This is a query builder for searching Threads (threads.com) by keyword or hashtag and scheduling monitoring of saved searches for new matching posts. You configure the mode (search, hashtag, or monitor), terms, and limits here, then run it on the backing Apify actor. It scrapes public Threads cookie-free — no login or API token — finding posts that match your terms, not a single profile.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Social & Community](https://datatooly.xyz/category/social-community/)
- URL: https://datatooly.xyz/threads-keyword-monitor/
- Backing Apify actor: [threads-search-monitor](https://apify.com/constructive_calm/threads-search-monitor?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Search Threads posts by keyword](https://apify.com/constructive_calm/threads-search-monitor/examples/threads-search-keyword-posts-2?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [threads_keyword_search: App Review, 2,200 Limit, Workaround](https://datatooly.xyz/guides/threads-keyword-search-without-app-review/)

Enter keywords or hashtags and preview the matching public Threads posts the actor finds (author, text, likes, replies and the query that matched), or schedule it as a monitor.

## Key takeaways

- This page builds a config for keyword and hashtag SEARCH plus scheduled MONITORING of saved searches — it is distinct from the threads-profile-search page, which extracts one given user's profile and posts.
- Three modes: search (keyword or phrase), hashtag (topic-tag feed), and monitor (re-runs a saved search on a schedule and returns only new matching posts since the last run).
- Cookie-free: it reads public threads.com pages with no Threads login, OAuth token, or official API key — search and monitor find posts matching your terms, not a specific profile.
- Common uses are brand monitoring, lead generation, and trend tracking — surface every post mentioning your brand, product, niche, or hashtag.
- Optional add-ons: reply-tree extraction, author bio contacts (email or phone parsed from public bios), and linktree or beacons link resolution.
- This is a builder and fixed-sample preview, not live in-browser results — Threads pages are not CORS-open, so you copy the generated config into the Apify actor to run it.
- The backing actor is pay-as-you-go via Apify platform credits using a pay-per-event model: $0.01 per run start, then $0.0035 per search result.

## How to use it

1. **Choose a mode** — Pick search for a keyword or phrase, hashtag for a topic tag, or monitor to track new matching posts for a saved search on a schedule. Search and hashtag are for one-off pulls; monitor is for recurring brand, lead, or trend tracking.
2. **Enter your terms and limits** — Add keywords or phrases (search mode) or tags (hashtag mode), then set the per-query result cap and optional date range. You can include several terms in one run; results carry a matchedQuery field so you know which term surfaced each post.
3. **Toggle optional enrichments** — Optionally enable reply-tree extraction with a depth limit, author bio contact resolution (email and phone), and linktree resolution. Each is opt-in and, on the actor, billed as a separate event, so turn on only what your use case needs.
4. **Preview the output shape** — Review the fixed sample to see the record structure — matchedQuery, post id, username, text, timestamp, engagement counts, media URLs, and any reply or author fields — before you run anything at scale.
5. **Run or schedule it on Apify** — Copy the generated config into the backing Apify actor and start it, or set mode to monitor and create a schedule. The actor runs cookie-free and returns the dataset as JSON, CSV, or Excel; it is pay-as-you-go.

## Example output

Placeholder rows that show the field shape only; no real person's data is published here.

| username | text | likeCount | replyCount | matchedQuery |
| --- | --- | --- | --- | --- |
| example-handle-1 | Example post text 1 | 100 | 10 | example keyword |
| example-handle-2 | Example post text 2 | 100 | 10 | example keyword |
| example-handle-3 | Example post text 3 | 100 | 10 | example keyword |
| example-handle-4 | Example post text 4 | 100 | 10 | example keyword |
| example-handle-5 | Example post text 5 | 100 | 10 | example keyword |

## Free: run this yourself

Threads search opens without an account. The link runs your search there, sorted the way you chose.

Example values: "web scraping". The form on the page fills in your own.

- [Open Threads top posts for "web scraping"](https://www.threads.com/search?q=web%20scraping&serp_type=default)

What this does not do. You read the posts on screen. Threads shows a sign-up pop-up you can close with Esc, then a short list (5 to 29 posts when tested) before it asks you to log in. There is no export and nothing tells you which posts are new.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "search",
  "sort": "top",
  "maxItems": 50
}
```

## Key facts

- Meta said on its Q3 2025 earnings call that Threads had recently passed 150 million daily active users. (Source: [Meta Q3 2025 earnings call transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf))
- Meta's official Threads keyword search API needs an access token and allows 2,200 queries per user in a rolling 24 hours. The backing actor reads public Threads pages instead. (Source: [Meta for Developers: Threads keyword search](https://developers.facebook.com/docs/threads/keyword-search))
- The backing Apify actor is pay-as-you-go via Apify platform credits: $0.01 per run start, then $0.0035 per search result. (Source: [Threads Search Monitor on Apify](https://apify.com/constructive_calm/threads-search-monitor?fpr=v77kxu))

## FAQ

### How is this different from the Threads profile search page?

The threads-profile-search page targets a specific account: you give it a username and it returns that user's profile and recent posts. This page is the opposite starting point — you give it a keyword or hashtag and it finds posts across Threads that match those terms, regardless of who posted them. It also adds monitor mode, which re-runs a saved search on a schedule and returns only new matching posts. Use profile search when you know the account; use this when you are tracking a topic, brand, or tag.

### Does Threads have a public search, and is there an official API?

Threads (Meta's X competitor at threads.com) supports searching public posts and topic tags on its public web. Meta also ships an official Threads API with a keyword_search endpoint, but that path requires OAuth login and is rate-limited (around 2,200 queries per user in a rolling 24 hours), and it is oriented around an authenticated app context. The backing actor instead reads the public Threads web cookie-free, so you do not need a token or login. Logged-in search on Threads itself may surface a fuller set, but public search returns real results.

### What are the search, hashtag, and monitor modes?

Search mode takes keywords or phrases and returns matching public posts. Hashtag mode takes topic tags (Threads' version of hashtags) and pulls that tag's feed. Monitor mode is for scheduled runs: it stores a watermark of what it has already seen and, on each new run, returns only posts that have appeared since the last run for your saved search. Monitor is what turns a one-off search into ongoing brand monitoring, lead-gen, or trend tracking.

### Does this page return live Threads results in my browser?

No. It is a query builder. You choose the mode, enter your keywords or hashtags, set limits, and preview a fixed example of the output shape so you know the dataset structure. A browser cannot fetch threads.com results directly because the page is not CORS-open to other sites. You copy the generated config into the backing Apify actor, which executes the scrape server-side and returns the dataset as JSON, CSV, or Excel.

### What does each result record contain?

Post records include the matched query, post id, username, full name, post text, timestamp, engagement counts (likes, replies, reposts, quotes), media type and media URLs, and the post URL. When reply trees are enabled, reply records add a depth and a parent post id. When contact extraction is enabled, author records add parsed emails, phone numbers, and bio links. A recordType field labels each row as a post, reply, or author.

### Can it extract author contact details and resolve linktrees?

Optionally, yes. Turn on contact resolution and the actor parses public bios for emails and phone numbers and collects bio links — useful for lead generation from people posting about your niche. Linktree resolution follows Linktree, Beacons, or Stan links from the bio to surface the destinations behind them. Both are opt-in because they add per-author processing and, on the actor, are priced as separate events. Only scrape and use public contact data in line with applicable terms and privacy law.

### How much does the backing actor cost?

The actor is pay-as-you-go using Apify platform credits on a pay-per-event model. Current per-event pricing: $0.01 per run start, $0.0035 per surfaced search result, $0.0015 per fetched reply, $0.01 per monitor delta (new post detected), and $0.02 per unique author for the optional bio-contact extraction. A 50-post search runs roughly $0.19. Check the Apify listing for current pricing.

### How do I run this on a schedule for monitoring?

Build a search or hashtag config here, then on Apify set the actor's mode to monitor and create a schedule (for example hourly or daily). On each run, monitor mode compares against its stored watermark and writes only new matching posts to the dataset, so you get an incrementally updated feed instead of re-fetching everything. Pair it with Apify integrations to push new matches to Slack, a webhook, or a sheet for live brand or trend alerts.

### Is scraping Threads search results legal?

In hiQ Labs v. LinkedIn (April 2022) the Ninth Circuit upheld a preliminary injunction and said hiQ had raised serious questions about whether the Computer Fraud and Abuse Act applies to publicly accessible data. That is not a final ruling that scraping is legal. Meta's Terms of Use restrict automated collection, and GDPR or similar laws apply when you process personal data of EU residents, which is especially relevant if you extract author contacts. Scrape only public data, keep request rates reasonable, and review the relevant terms before commercial use. This is not legal advice.

### What are the coverage limits of cookie-free public search?

Public, cookie-free search reads what Threads serves to anonymous visitors, so it does not deep-paginate an unlimited archive — set realistic per-query caps rather than expecting an exhaustive backfill of every historical post for a term. Logged-in or official-API search may surface a fuller set. Private accounts are out of scope, and very deep nested reply chains can be partial. The actor is honest about these bounds; use monitor mode going forward to capture new posts reliably rather than trying to scrape the entire past.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [LinkedIn profile scraper](https://datatooly.xyz/linkedin-profile-lookup/)
- [Threads profile scraper](https://datatooly.xyz/threads-profile-search/)
- [Reddit search tool](https://datatooly.xyz/reddit-search-builder/)
- [Telegram channel scraper](https://datatooly.xyz/telegram-channel-search/)
- [Search Hacker News for the same keyword (live)](https://datatooly.xyz/hacker-news-search/)
