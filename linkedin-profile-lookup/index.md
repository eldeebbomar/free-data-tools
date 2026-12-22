# Extract LinkedIn profiles — posts & articles

> A LinkedIn profile scraper extracts public profile data (name, current employer, location, education, recent posts and articles) without logging in. This free tool builds a ready-to-run query and previews the exact JSON output shape; it does not fetch live results in your browser. Run the query on the backing Apify actor (LinkedIn Profile Pro), which is pay-as-you-go; your first 10 resolved profiles are free once per Apify account.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Lead Generation](https://datatooly.xyz/category/lead-generation/)
- URL: https://datatooly.xyz/linkedin-profile-lookup/
- Backing Apify actor: [linkedin-profile-pro](https://apify.com/constructive_calm/linkedin-profile-pro?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape a LinkedIn profile by URL (no login)](https://apify.com/constructive_calm/linkedin-profile-pro/examples/linkedin-scrape-profile-by-url?fpr=v77kxu)
- Another example on Apify: [Pull a profile's recent LinkedIn posts](https://apify.com/constructive_calm/linkedin-profile-pro/examples/linkedin-recent-posts-for-outreach?fpr=v77kxu)
- Updated: 2026-12-22
- Full guide: [How to Build a LinkedIn Profile Scraper: The Honest Technical Guide](https://datatooly.xyz/guides/build-linkedin-profile-scraper/)

Paste public LinkedIn profile URLs and preview the records the actor extracts without logging in: name, headline, location, followers, work history and recent posts.

## Key takeaways

- This is a query builder: paste LinkedIn profile URLs or slugs, set options, and copy a ready-to-run config plus see a fixed example of the output shape — it does not return live data in the browser.
- The backing actor (LinkedIn Profile Pro by constructive_calm) is cookie-free and login-free: it parses public JSON-LD embedded in profile pages, so no LinkedIn account or session cookie is needed.
- Output includes the name, current employer, country, schools, follower count, up to ~10 recent posts and up to ~10 published articles. Headline and job titles are usually empty, because LinkedIn hides them from logged-out visitors.
- Pricing is pay-as-you-go on Apify: $4.00 per 1,000 profiles resolved, and your first 10 resolved profiles are free once per Apify account (a lifetime allowance, not per run) (Apify also gives new accounts platform free credits to start).
- Cookie-free architecture has limits: skills, certifications, per-reaction breakdowns, and comment-thread bodies are not available — that data only loads behind a login wall.
- Public does not mean unrestricted: LinkedIn's Terms of Service and privacy laws such as GDPR still apply. Collect only public data you have a reason to use.

## How to use it

1. **Add profile URLs or slugs** — Paste one or more public LinkedIn profile URLs (e.g. linkedin.com/in/username) or bare slugs into the profileUrls field. The builder accepts both formats and automatically deduplicates repeats so you aren't charged twice.
2. **Set your options** — Keep includeRecentPosts on to bundle each person's recent posts and articles at no extra charge, and set maxItems to cap how many profiles the run processes (the actor defaults to 500).
3. **Preview the output shape** — Review the fixed example output to confirm the JSON fields you'll receive — name, current employer, country, education, posts and articles — so you know the shape before spending anything.
4. **Copy the generated query** — Copy the ready-to-run input config that the builder produces. This is the exact JSON you'll paste into the backing Apify actor.
5. **Run it live on the actor** — Open LinkedIn Profile Pro on Apify (by constructive_calm), paste the config, and run. Your first 10 resolved profiles are free once per Apify account, so validate results before scaling — then it's pay-as-you-go at $4.00 per 1,000 profiles resolved.

## Example output

Placeholder rows that show the field shape only; no real person's data is published here.

| name | headline | country | city | followers |
| --- | --- | --- | --- | --- |
| Example Person 1 | Example Job Title at Example Company Ltd | Example Country | Example City | 100 |
| Example Person 2 | Example Job Title at Example Company Ltd | Example Country | Example City | 100 |
| Example Person 3 | Example Job Title at Example Company Ltd | Example Country | Example City | 100 |
| Example Person 4 | Example Job Title at Example Company Ltd | Example Country | Example City | 100 |
| Example Person 5 | Example Job Title at Example Company Ltd | Example Country | Example City | 100 |

## Ready-to-run actor input

```json
{
  "includeRecentPosts": true,
  "maxItems": 50
}
```

## Key facts

- The backing actor charges $4.00 per 1,000 profiles resolved ($0.004 per profile), and your first 10 resolved profiles are free once per Apify account (a lifetime allowance, not per run). (Source: [LinkedIn Profile Pro on Apify](https://apify.com/constructive_calm/linkedin-profile-pro?fpr=v77kxu))
- The actor extracts up to roughly 10 recent posts and up to roughly 10 published articles per public profile — the set exposed by the cookie-free page rather than a profile's full posting history. (Source: [LinkedIn Profile Pro on Apify](https://apify.com/constructive_calm/linkedin-profile-pro?fpr=v77kxu))
- In hiQ Labs v. LinkedIn (April 2022), the Ninth Circuit upheld a preliminary injunction and said hiQ had raised serious questions about whether the Computer Fraud and Abuse Act applies to publicly accessible data. It was not a final ruling that scraping is legal. (Source: [Ninth Circuit opinion, 18 April 2022](https://cdn.ca9.uscourts.gov/datastore/opinions/2022/04/18/17-16783.pdf))
- The actor does not return skills, certifications or the text of comment threads, because the logged-out data it reads does not include them. (Source: [LinkedIn Profile Pro on Apify](https://apify.com/constructive_calm/linkedin-profile-pro?fpr=v77kxu))

## FAQ

### How do I find public LinkedIn profiles with consent?

Without logging in you only see a member's public profile, and each member controls it: LinkedIn's public profile settings (linkedin.com/public-profile/settings) let members opt out of appearing on search tools like Google or Bing and choose which sections are public. Public is not the same as consent for every use. A 2023 joint statement by 12 data-protection authorities, including the UK ICO, says publicly accessible personal information is still subject to data protection and privacy laws in most jurisdictions. If your use needs consent, for example outreach or storing profiles, ask the person, and keep only what you need.

### What is a LinkedIn profile scraper?

A LinkedIn profile scraper is a tool that extracts structured data from public LinkedIn profile pages — name, current employer, location, education, follower counts, recent posts and articles — and returns it as JSON. This page is a query builder: you paste profile URLs and it generates a ready-to-run config plus a preview of the output shape. The actual extraction runs on the backing Apify actor, not in your browser.

### Does this tool scrape LinkedIn live in my browser?

No. This is a query builder, not a live scraper. It assembles a ready-to-run query and shows a fixed example of the JSON output shape so you know exactly what fields you'll get. LinkedIn is anti-bot and not CORS-open, so live in-browser fetching is not possible. To get real data, run the generated query on the backing Apify actor, LinkedIn Profile Pro.

### Do I need to log in or provide LinkedIn cookies?

No. The backing actor is cookie-free and login-free. It works by parsing the public JSON-LD structured data that LinkedIn embeds in profile pages, fetched over plain HTTP requests. Because no account session is involved, there is no LinkedIn account to flag or ban from the scraping itself. You only need public profile URLs or bare slugs as input.

### How much does the LinkedIn profile scraper cost?

The backing Apify actor is pay-as-you-go: $4.00 per 1,000 profiles resolved ($0.004 per profile). Your first 10 resolved profiles are free once per Apify account (a lifetime allowance, not per run), and new Apify accounts also get platform free credits to start. Recent posts and articles are bundled into that per-profile charge with no extra per-post fee. You are not charged for invalid slugs, soft-blocks, empty responses, or duplicate inputs.

### What data fields does it return?

For each profile: name, current employer, country and location, the employers and schools listed (with education years), a shortened About, photo URL and follower count. It also returns up to roughly 10 recent posts with full text and likes, plus up to roughly 10 published articles. Headline and job titles are usually empty. Skills, certifications, per-reaction breakdowns and comment-thread bodies are not available without a login.

### Is scraping LinkedIn profiles legal?

In hiQ Labs v. LinkedIn (April 2022) the Ninth Circuit upheld a preliminary injunction and said hiQ had raised serious questions about whether the Computer Fraud and Abuse Act applies to publicly accessible data. That is not a final ruling that scraping is legal. Scraping public data can still breach LinkedIn's Terms of Service, which carries civil risk (cease-and-desist letters, account or IP blocks). This is general information, not legal advice: collect only public data, respect privacy laws like GDPR, avoid login-gated content, and consult a lawyer for your specific use case.

### How accurate or reliable is the extraction?

Not every profile resolves. Misses come from temporary blocks, profiles whose owners switched off public visibility, and pages without the structured data the actor reads. You are not charged for profiles that do not resolve. You can raise maxRetriesPerProfile (default 5, up to 10) or turn on the residential proxy fallback, which adds cost, to retry stubborn profiles.

### Can I scrape posts and articles too, or just the profile?

Both. The actor bundles recent posts and articles into each profile result at no extra charge. Toggle includeRecentPosts and includeArticles (both default to true). The actor extracts up to roughly 10 recent posts and up to roughly 10 published articles per profile — that is what the public, cookie-free page exposes, not a profile's complete posting history. For the full archive you'd need a logged-in session, which this actor deliberately avoids.

### Can it find email addresses or phone numbers?

No. This actor extracts public profile data, posts, and articles only — it does not perform email or phone enrichment. Public LinkedIn profiles don't expose contact details in their JSON-LD, so emails and phone numbers are out of scope. Tools that claim email lookup typically rely on separate enrichment databases, which are priced and sourced differently.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Threads profile scraper](https://datatooly.xyz/threads-profile-search/)
- [Threads keyword monitor](https://datatooly.xyz/threads-keyword-monitor/)
- [Reddit search tool](https://datatooly.xyz/reddit-search-builder/)
- [Telegram channel scraper](https://datatooly.xyz/telegram-channel-search/)
- [find LinkedIn profiles by job title and location](https://datatooly.xyz/linkedin-people-search/)
