# Search TikTok Top Ads (Creative Center)

> TikTok's official ad library API, the Commercial Content API, is open to the public and researchers, but you have to apply and it covers only ads shown in the EU. The EU Ad Library website (library.tiktok.com) has answered automated searches with a human CAPTCHA since December 2026. What you can still export is TikTok Creative Center Top Ads: the best-performing ads in 81 countries, US included. This page builds that query for the Apify actor.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Ads Intelligence](https://datatooly.xyz/category/ads-intelligence/)
- URL: https://datatooly.xyz/tiktok-ad-library-search/
- Backing Apify actor: [tiktok-ad-library-pro](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Find top TikTok ads in Germany, France and Spain](https://apify.com/constructive_calm/tiktok-ad-library-pro/examples/tiktok-ads-europe-germany-france-spain?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [TikTok Ad Library API: Who Gets Access and What Still Works](https://datatooly.xyz/guides/tiktok-ad-library-api/)

As of 22 December 2026: TikTok has put a human verification challenge in front of its EU Ad Library since December 2026, so the actor's EU Ad Library mode returns no ads. Creative Center, used on this page, is not affected.

Pick countries, a time window and a ranking to build a TikTok Creative Center Top Ads query. TikTok's EU Ad Library is a separate source that now needs a human CAPTCHA, so it cannot be exported.

## Key takeaways

- Since December 2026, TikTok's EU Ad Library (library.tiktok.com) answers logged-out searches with a human CAPTCHA, so its ads and targeting data cannot be exported by script.
- TikTok's official Commercial Content API is offered to the public and researchers, not only academics. You have to apply, TikTok says it replies within 2 working days, and it covers ads shown in the EU.
- TikTok Creative Center Top Ads still works without a login: 81 countries, 3 time windows (7, 30 or 180 days) and 5 rankings, including CTR, likes and 2-second hook rate.
- Creative Center is a leaderboard, not an archive: each combination of filters returns at most 20 ads, and you cannot search it for every ad from one advertiser.
- Creative Center rows do not include age, gender or reach targeting. Only the EU Ad Library publishes that.
- This page is a query builder: you pick countries, a time window and a ranking, preview real example rows, then run the query on the backing Apify actor (it does not fetch live ads in your browser).
- The backing actor 'tiktok-ad-library-pro' by constructive_calm is pay-as-you-go: $2.50 per 1,000 Creative Center ads, with no run-start fee.

## How to use it

1. **Pick countries** — Enter one or more ISO country codes. Creative Center covers 81 countries, including the US, UK, Germany, Japan, Brazil and Saudi Arabia, and each has its own leaderboard.
2. **Choose a time window** — Pick the last 7, 30 or 180 days. If you later add an industry filter in the actor, use 180 days, because narrow filters are often empty over shorter windows.
3. **Choose a ranking** — Rank by CTR, likes, 2-second hook rate, For You (trending) or impressions. Each ranking returns its own top 20.
4. **Preview the output** — Look at the example rows: ad title, brand, country, CTR, likes and landing page. They are real rows from an earlier run, not results for your query.
5. **Run the query on the actor** — Copy the input into the Apify actor and start it. It is pay-as-you-go and exports JSON or CSV.

## Example output

Real output captured on December 22, 2026 from the tiktok-ad-library-pro actor. Your results will differ.

| adTitle | brandName | queryCountry | ctr | likes | landingPage |
| --- | --- | --- | --- | --- | --- |
| $5 off tickets for Black Friday | GLOW Holiday Festival | US | 0.09 | 149 | https://www.glowholiday.com/tickets |
| Head Shaving made easy with Skull Shaver! No nicks, no cuts. #fyp #headshave  #headshaver#easyshave #skullshaver #platinumpro |  | US | 0.06 | 581 | https://skullshaver.com/pages/men-s-shavers |
| Meet Our Newest Sales Host Millsy! | Bob Mills Furniture | US | 0.19 | 100 | https://www.bobmillsfurniture.com/current-promotions |
| Neptune — Go from sofa to bed with ease. One sofa, twice the comfort. |  | US | 0.19 | 327 | https://www.cozey.com/en-us/shop/seating/sofas |
| Make your house look like the pros this year with the Christmas Light Pro pack. @Stephen - DIY knows how the pros do it because he has done many houses as a pro |  | US | 0.08 | 817 | https://www.christmaslightcontractorsusa.com/products/c9-100ft-12in-spacing-roof-pro-pack |

## Free: run this yourself

TikTok's Creative Center shows its Top Ads without an account. The link opens it with your country and time window; you can change the ranking on the page.

- [Open Top Ads for US, last 30 days](https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/en?period=30&region=US)

What this does not do. You browse the ads on screen: there is no export, and TikTok asks you to log in to see more than the first ads.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "creative_center",
  "ccCountries": [
    "US"
  ],
  "ccPeriods": [
    "30"
  ],
  "ccOrderBy": [
    "ctr"
  ],
  "maxItems": 20
}
```

## Key facts

- TikTok's EU Ad Library covers 33 regions: the EU and EEA, the UK, Switzerland and Turkey. (Source: [TikTok Ad Library Pro on Apify](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu))
- As of December 2026, a scripted search on TikTok's EU Ad Library returns HTTP 200 with an empty body and a bdturing-verify header: a human CAPTCHA, not zero results. (Source: [TikTok Ad Library Pro on Apify](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu))
- TikTok offers its Commercial Content API to the public and researchers. You have to apply, TikTok says it replies within 2 working days, and the API covers ads shown in the EU. (Source: [TikTok for Developers: Commercial Content API](https://developers.tiktok.com/products/commercial-content-api))
- TikTok Creative Center's Top Ads list returns at most 20 ads per filter combination, so wider coverage comes from combining countries, time windows and rankings. (Source: [TikTok Ad Library Pro on Apify](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu))
- The backing actor is pay-as-you-go, charging $0.0025 per Creative Center ad with no run-start fee ($2.50 per 1,000 ads), plus $0.0015 per ad for optional detail. (Source: [TikTok Ad Library Pro on Apify](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu))

## FAQ

### Is there an official TikTok ad library API?

Yes. TikTok runs a Commercial Content API for ads shown in the EU. TikTok says it is available to the public and researchers, and that you can apply from any country. You submit an application, and TikTok says it replies within 2 working days. Read its terms before you plan a commercial project on it.

### Does the TikTok EU Ad Library still work?

You can still open library.tiktok.com in a browser, but since December 2026 its search asks for a human CAPTCHA. Scripts that call the search endpoint get HTTP 200 with an empty body and a bdturing-verify header instead of ads. Our actor does not solve CAPTCHAs, so its EU mode stops at the first one, fails with that explanation and charges for no ads. We last checked this on 22 December 2026.

### What can I export from TikTok instead?

TikTok Creative Center Top Ads. It is a public leaderboard of top-performing ads in 81 countries, including the US. You can rank it by CTR, likes, 2-second hook rate, For You (trending) or impressions, over the last 7, 30 or 180 days, and filter by industry, campaign objective and ad language. It shows which creatives perform well, not who they were targeted at.

### Which countries does this cover?

Creative Center Top Ads covers 81 countries, including the US, UK, Germany, France, Spain, Italy, Brazil, Mexico, Japan, South Korea, Indonesia and much of the Middle East and North Africa. India is not available. The separate EU Ad Library covers 33 regions (the EU and EEA, the UK, Switzerland and Turkey), but it cannot be exported while the CAPTCHA is in place.

### Can I search TikTok ads by keyword or advertiser name?

Not at the moment. Keyword and advertiser search belong to the EU Ad Library, which is behind the CAPTCHA. Creative Center has no advertiser lookup in this tool: you narrow it by country, time window, ranking, industry, objective and language. If you need one brand's ads from the EU library, search for it by hand at library.tiktok.com.

### What data fields do I get per ad?

Each Creative Center row has the ad title, the brand name when TikTok shows one, CTR, likes, video and cover-image URLs, video length, industry and objective keys, and the country, time window and ranking it came from. With detail turned on, it adds the landing-page URL, shares, comments and any keywords TikTok lists. Video URLs are signed and expire after a few hours.

### How many ads can I get?

TikTok returns at most 20 ads for each combination of filters and has no deeper pages. To collect more, combine several countries, time windows and rankings; the actor removes duplicates. If you filter by industry, use the 180-day window, because narrow filters are often empty over 7 or 30 days.

### Is it free?

The query builder on this page is free. The Apify actor costs $2.50 per 1,000 Creative Center ads, plus $1.50 per 1,000 when detail is on, with no run-start fee.

### Why does this tool build a query instead of returning live ads?

A static web page cannot call TikTok's Creative Center directly, because the requests need signed headers that a browser page cannot send to another site. So this page builds a ready-to-run configuration and shows a fixed example of the output. You then run that query on the Apify actor, which signs the requests and exports the results.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Facebook Ad Library scraper](https://datatooly.xyz/facebook-ad-library-search/)
- [LLM brand-visibility monitor](https://datatooly.xyz/llm-visibility-monitor-tool/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
