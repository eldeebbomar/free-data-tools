# Facebook Ad Library Scraper — search & export competitor ads

> A Facebook Ad Library scraper is a tool that pulls public ad data — creatives, copy, CTAs, advertiser, and run dates — from Meta's Ad Library at scale. This page is a query builder: you set a keyword, country, and active-status filter to generate a ready-to-run config and preview the output shape, then run it live on the backing Apify actor, which charges $0.49 per 1,000 ads.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Ads Intelligence](https://datatooly.xyz/category/ads-intelligence/)
- URL: https://datatooly.xyz/facebook-ad-library-search/
- Backing Apify actor: [facebook-ad-library-pro](https://apify.com/constructive_calm/facebook-ad-library-pro?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape Facebook Ad Library ads by keyword](https://apify.com/constructive_calm/facebook-ad-library-pro/examples/facebook-ads-by-keyword?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Facebook Ad Library Scraper: API Limits and the Real Approach](https://datatooly.xyz/guides/facebook-ad-library-scraper/)

Search Meta's public Ad Library by keyword, advertiser and country, then preview the ad records the actor exports: advertiser page, ad copy, platforms and start date.

## Key takeaways

- This is a query builder: it assembles a ready-to-run config and shows a fixed example of the export shape — it does not fetch live ads in your browser.
- Set three core inputs — keyword (or advertiser name), country (ISO code like US), and active status (active vs all) — plus an optional max-items cap.
- The Facebook Ad Library itself is free and public at facebook.com/ads/library, with no login required, but it has no native bulk export or CSV.
- The backing Apify actor (facebook-ad-library-pro) runs the search at scale for $0.49 per 1,000 ads. It has no start fee and no free events; Apify's free plan includes $5 of usage a month.
- Ads shown in Brazil, the EU or the UK carry extra information and stay in the library for one year after their last impression. Political and social-issue ads stay for 7 years with spend and funding details.
- The actor reads the public Ad Library, so you need no Facebook login, developer app or API token.

## How to use it

1. **Enter a keyword or advertiser name** — Type the brand, product, or topic you want to research into the keyword field — for example a competitor's name or a niche term. This becomes the search term the backing actor runs against Meta's public Ad Library.
2. **Choose a country** — Set the country using an ISO code such as US, GB, or DE. Ad availability and content vary by region, and EU/UK selections surface extra transparency fields like demographic reach.
3. **Set the active status and item cap** — Pick 'active' to see only ads running now, or 'all' to include the inactive ads Meta still keeps. Set max items (for example 50) to control how many ads the run returns and to keep the test small.
4. **Generate the query and preview the output shape** — The builder assembles your inputs into a ready-to-run config and shows a fixed example of the export — fields like creative, copy, CTA, advertiser, and run dates — so you know exactly what to expect.
5. **Run it live on the Apify actor** — Send the config to the backing actor (facebook-ad-library-pro) to execute the real scrape. It costs $0.49 per 1,000 ads. Download the results as CSV, JSON, or Excel when the run finishes.

## Example output

Real output captured on December 22, 2026 from the facebook-ad-library-pro actor. Your results will differ.

| pageName | bodyText | publisherPlatform | startDate | isActive |
| --- | --- | --- | --- | --- |
| Nike | It’s go time. Nike Black Friday Days are here with up to 40% off selected styles. Find your next favourite. Ends on December 1st. | FACEBOOK, INSTAGRAM, AUDIENCE_NETWORK, THREADS | 1794988800 | false |
| Nike | Get the gear not afraid to put in the work. | FACEBOOK, INSTAGRAM | 1794988800 | true |
| Depop | Free Depop Shipping just dropped. Go find something you love. | FACEBOOK, INSTAGRAM, MESSENGER | 1779433200 | true |
| King County Metro Transit | Skip the parking stress. Ride Trailhead Direct to Mt. Si and Issaquah Alps this summer. | FACEBOOK, INSTAGRAM, AUDIENCE_NETWORK, WHATSAPP, THREADS | 1782198000 | false |
| Intersport Elverys | Shop our best offers online NOW and get FREE standard delivery on orders over €70! 🔥 | FACEBOOK, INSTAGRAM, AUDIENCE_NETWORK, MESSENGER | 1728457200 | false |

## Free: run this yourself

The Meta Ad Library is public and needs no login for this. The link opens it with your keyword, country and status already filled in.

Example values: running shoes. The form on the page fills in your own.

- [Open ads matching "running shoes" in the Meta Ad Library](https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&q=running%20shoes&search_type=keyword_unordered&media_type=all)

What this does not do. You read the ads on screen: the page has no export button for commercial ads, and Meta refuses plain scripts (HTTP 403 when tested), so there is no command to copy here.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "country": "US",
  "activeStatus": "active",
  "count": 50
}
```

## Key facts

- Anyone can search all ads currently running across Meta's products in the Ad Library. (Source: [Meta Transparency Center: Ad Library tools](https://transparency.meta.com/researchtools/ad-library-tools))
- Ads about social issues, elections or politics stay in the Ad Library for 7 years, with information on spend, reach and funding entities. (Source: [Meta Transparency Center: Ad Library tools](https://transparency.meta.com/researchtools/ad-library-tools))
- Ads that had impressions in Brazil, the EU or the UK carry extra information and stay in the Ad Library for one year after their last impression. (Source: [Meta Transparency Center: Ad Library tools](https://transparency.meta.com/researchtools/ad-library-tools))
- The backing Apify actor charges $0.49 per 1,000 ads, with no start fee and no free events. (Source: [Facebook Ad Library Pro on Apify](https://apify.com/constructive_calm/facebook-ad-library-pro?fpr=v77kxu))
- The backing actor offers a country dropdown of 50+ common ISO codes plus a Custom country code field for any other 2-letter ISO 3166-1 code, and reads the public Ad Library without requiring login credentials. (Source: [Facebook Ad Library Pro on Apify](https://apify.com/constructive_calm/facebook-ad-library-pro?fpr=v77kxu))

## FAQ

### What is a Facebook Ad Library scraper?

A Facebook Ad Library scraper is a tool that automatically collects public ad data from Meta's Ad Library — the searchable archive of ads running on Facebook, Instagram, Messenger, and related surfaces. It pulls fields like ad creative, body copy, headline, call-to-action, destination URL, advertiser name, and run dates so you can analyze competitor ads in bulk instead of clicking through the web UI one ad at a time.

### Is scraping the Facebook Ad Library legal?

The Ad Library is a public transparency tool that Meta launched specifically so anyone — no Facebook account required — can inspect active ads. Collecting the public, non-personal ad data it displays is generally lower-risk than scraping private or logged-in content. That said, you are responsible for complying with Meta's terms and your local laws. Avoid collecting personal data, and consult counsel for commercial or high-volume use cases.

### Does this tool return live Facebook ads in my browser?

No. This page is a query builder. It takes your keyword, country, and active-status inputs and assembles a ready-to-run configuration, then shows a fixed example of the output shape so you know what fields to expect. The Ad Library source is anti-bot and not open to direct browser requests, so the actual scrape runs on the backing Apify actor, which you launch with one click using the config you built here.

### What data fields can I extract from the Facebook Ad Library?

Public fields typically include the ad creative (image, video, or carousel previews), ad body text, headline, link description, call-to-action text, destination URL, advertiser page name, active status, and the date the ad started running. EU and UK ads add demographic reach and targeting data due to regional transparency laws. Political and social-issue ads also expose spend ranges and the funding entity behind them.

### How much does the Facebook Ad Library scraper cost?

The Ad Library website itself is free to browse. The backing Apify actor charges $0.49 per 1,000 ads, with no start fee. Two optional extras cost more: $0.001 per advertiser looked up, and $0.00025 per ad when Facebook returns audience details. There are no free events in the actor, but Apify's free plan includes $5 of usage a month, which you can use to test a small query.

### Do I need the official Meta Ad Library API or an access token?

Not for this tool. The backing actor reads the public Ad Library directly, so you do not need a Meta developer app, an access token or a Facebook login. If you prefer Meta's official Ad Library API, check its current access requirements and coverage on Meta's site first.

### Can I search all countries or only specific ones?

You set a country per query using an ISO country code (for example, US, GB, or DE). The backing actor's country dropdown covers 50+ common ISO codes, and a Custom country code field accepts any other 2-letter ISO 3166-1 code for markets outside the dropdown. Ad content and availability vary by region because Meta filters the Ad Library by country, and EU/UK regions surface additional transparency fields. To cover multiple markets, run one query per country or supply multiple Ad Library search URLs.

### What is the difference between 'active' and 'all' ads?

Active status controls which ads the search returns. 'Active' returns only ads currently running, which is best for seeing what a competitor is spending on right now. 'All' adds inactive ads that Meta still keeps: political and social-issue ads for 7 years, and ads shown in Brazil, the EU or the UK for one year after their last impression.

### How do I export competitor ads to CSV?

The Ad Library web interface has no native bulk export or CSV download. With this builder, you set your keyword, country, and active-status filter, generate the config, and run it on the backing Apify actor. The actor returns a flat, CSV-ready dataset of every matching ad, which you can download as CSV, JSON, or Excel from the run's dataset, or pull through Apify's API for automated reporting.

### Why can't I see ad spend or impressions for every ad?

Meta shows spend and funding details only for ads about social issues, elections or politics. For ordinary commercial ads, the Ad Library shows the creative, copy, advertiser and run dates, and ads shown in Brazil, the EU or the UK carry some extra information. The scraper can only return what Meta makes public: it cannot reveal a competitor's cost per click, conversions or private targeting settings.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [TikTok Ad Library API tool](https://datatooly.xyz/tiktok-ad-library-search/)
- [LLM brand-visibility monitor](https://datatooly.xyz/llm-visibility-monitor-tool/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
