# TikTok Ad Library API: Who Gets Access and What Still Works

> TikTok's EU Ad Library has needed a human CAPTCHA since December 2026. What it covers, who gets the official API, and what you can still export.

- URL: https://datatooly.xyz/guides/tiktok-ad-library-api/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-06-13
- Updated: 2026-12-30
- Free tool: [Search TikTok Top Ads (Creative Center)](https://datatooly.xyz/tiktok-ad-library-search/)
- Run this exact query on Apify: [Find top TikTok ads in Germany, France and Spain](https://apify.com/constructive_calm/tiktok-ad-library-pro/examples/tiktok-ads-europe-germany-france-spain?fpr=v77kxu)
- Another example on Apify: [Find top travel and hotel TikTok ads in the US and UK](https://apify.com/constructive_calm/tiktok-ad-library-pro/examples/tiktok-ads-travel-hotel-creatives?fpr=v77kxu)
- Tags: api, marketing, webdev, tiktok

As of December 2026, TikTok's public EU Ad Library (library.tiktok.com) answers scripted searches with a human CAPTCHA instead of ads: HTTP 200, an empty body and a `bdturing-verify` header. The official API is open only to approved, non-commercial researchers.

*Last tested: December 30, 2026. The library search below still returned HTTP 200 with an empty body and the CAPTCHA headers; Creative Center data was not re-tested.*

So if you are building something commercial, there is currently no working TikTok ad library API for you. This guide explains what the library covers, who can get official access, how the public endpoint behaves now, and which TikTok ad source you can still export: Creative Center Top Ads.

## What the TikTok Ad Library actually is

TikTok runs a **Commercial Content Library** at [library.tiktok.com](https://library.tiktok.com). It exists because of the EU's **Digital Services Act (DSA)**, which requires very large online platforms to keep a searchable, public archive of the advertising they serve. So this is not a marketing feature TikTok built for fun — it is a regulatory obligation.

That regulatory origin shapes everything about it, including the single most important fact you need before you write a line of code:

> **US ads are not in this library.** The Commercial Content Library covers ads shown to users in the EU/EEA, plus the UK, Switzerland, and Türkiye. It does not cover the United States, Brazil, India, Mexico, Canada, Japan, or Australia.

In practice the supported set is the 27 EU member states, the three additional EEA countries (Iceland, Liechtenstein, Norway), the UK, Switzerland, and Türkiye — 33 regions in total. If you query an unsupported country, you get an HTTP 400, not an empty result. I have seen plenty of teams burn a sprint building "US TikTok ad monitoring" on top of this data before discovering the US simply is not there. Don't be that team.

(Separately, TikTok also runs the **Creative Center**, a global "top ads" showcase at `ads.tiktok.com/business/creativecenter`. That is a leaderboard of top-performing ads, not an archive, and it is a different surface from the DSA library. Keep the two straight — people conflate them constantly. It is covered below, because it is the one that still works.)

## The two access paths

There have been two ways to reach Commercial Content Library data from code. Only the first is still an option, and most people do not qualify for it.

### 1. The official Commercial Content API (gated)

TikTok publishes an official **Commercial Content API** under [developers.tiktok.com](https://developers.tiktok.com/products/commercial-content-api). It is OAuth-based and free, but it is *gated*. Per TikTok's own documentation, eligibility is limited to qualifying academic institutions and non-profit researchers in the US, EEA, UK, and Switzerland (plus certain Brazilian researchers studying youth safety). **Commercial users, creators, and advertisers are explicitly ineligible.** Approved applications get a client key and are tightly rate-limited under a non-commercial-use commitment — TikTok's Research Tools documentation cites a ceiling on the order of 1,000 requests per day, and the Commercial Content endpoints additionally cap a single call at roughly 50 ads, so high-volume pulls mean a lot of paginated calls. TikTok says you typically hear back on a Commercial Content API application within about two working days.

So if you are an academic, this is your path. If you are building anything commercial, you are not eligible — and that is by design, not an oversight.

### 2. The public library's JSON endpoints (CAPTCHA since December 2026)

The public library at `library.tiktok.com` is a web app that talks to a JSON backend. Until late 2026 those read endpoints answered without OAuth, and most third-party tools for the DSA library were built on them.

That has stopped working. Since December 2026, logged-out search and ad-detail requests get a human-verification CAPTCHA. The website shows a puzzle in a normal browser too, so a person can solve it and search by hand, but a script cannot. This looks like deliberate gating rather than an outage, and I don't recommend trying to get around it.

## How to recognise the CAPTCHA response

The response is easy to misread, because the status code is 200. This is the search request that used to work. I re-ran it on 30 December 2026 and it returned zero bytes:

```js
const end = Math.floor(Date.now() / 1000);
const start = end - 14 * 24 * 60 * 60;

const res = await fetch(
  `https://library.tiktok.com/api/v1/search?region=FR&type=1&start_time=${start}&end_time=${end}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: "skincare",
      query_type: "3",          // STRING. 1=All, 2=AdvName, 3=Keyword
      order: "last_shown_date,desc",
      offset: 0,
      limit: 12,
    }),
  },
);

const text = await res.text();
const captcha = res.headers.has("bdturing-verify") || res.headers.has("x-vc-bdturing-parameters");

if (captcha || text === "") {
  // Not "no ads found": TikTok wants a human. Stop here; retrying will not help.
  throw new Error("TikTok Ad Library asked for a CAPTCHA");
}
console.log(JSON.parse(text).total);
```

If you maintain a scraper for this library, check two things:

- **Do not count an empty body as zero results.** A pipeline that does will report that a competitor has stopped advertising when it has simply been blocked.
- **Do not retry it like a rate limit.** The older soft limit returned HTTP 200 with a plain-text body such as "limit exceed", and backing off helped. The CAPTCHA does not clear that way.

## What still works: Creative Center Top Ads

TikTok's **Creative Center** publishes a Top Ads leaderboard that is still readable without a login. It answers a different question. The Ad Library tells you what one advertiser is running and who it was aimed at; Creative Center tells you which ads perform best in a market.

| | EU Ad Library | Creative Center Top Ads |
|---|---|---|
| Scripted access today | No, human CAPTCHA | Yes |
| Coverage | 33 EU/DSA regions | 81 countries, US included |
| Search by keyword or advertiser | Yes, by hand on the website | No |
| Ranking | By date | CTR, likes, 2-second hook rate, For You, impressions |
| Age, gender and reach targeting | Yes | No |
| Depth | Full archive | Top 20 per combination of filters |

You can narrow the leaderboard by country, by the last 7, 30 or 180 days, and by industry, campaign objective and ad language. Narrow industry filters are often empty over 7 or 30 days, so start with 180.

## What the EU library publishes per ad

It is worth knowing what the DSA library holds, because you can still read it by hand and approved researchers can request it. The law mandates targeting transparency, so each ad detail record goes far beyond a creative thumbnail. It covers the creative URLs, advertiser identity and registered business location, the sponsor/payer, first- and last-shown dates, and — the valuable part — **audience targeting and reach broken down by region, age bracket, and gender**.

That demographic breakdown is richer than the comparable Meta Ad Library, which only exposes reach and spend data for political and social-issue ads (outside the EU, where the DSA forces broader disclosure). On TikTok's DSA library, the targeting tree is available for commercial ads broadly. If you are doing competitive ad intelligence or studying how a brand splits spend across age and gender in different EU markets, that tree is the whole point.

## Exporting Creative Center ads

I maintain a small free query builder, [TikTok Top Ads search](https://datatooly.xyz/tiktok-ad-library-search/), that assembles a Creative Center query (countries, time window and ranking) and shows real example rows. It is a **query builder and previewer**, not a live in-browser scraper.

To pull the ads, you can run that query on my Apify actor, [TikTok Ad Library Pro](https://apify.com/constructive_calm/tiktok-ad-library-pro?fpr=v77kxu). It returns the ad title, brand when TikTok shows one, CTR, likes and video, plus landing pages with detail turned on, across 81 countries. It is **pay-as-you-go** at $2.50 per 1,000 Creative Center ads, with no run-start fee. Its EU Ad Library mode is still listed, but it stops at TikTok's CAPTCHA and returns no ads, so use the Creative Center mode.

*Disclosure: I built both the free query builder and the Apify actor linked above.*

## The honest bottom line

The **TikTok ad library API** is an EU transparency tool, not a global ad-spying firehose, and since December 2026 it is closed to scripts. Three things to take away: the data is **EU/EEA + UK/CH/TR only (no US)**, the **official API is gated to non-commercial researchers**, and the public endpoint now returns a **CAPTCHA disguised as an empty 200**. If you need targeting data, search the library by hand or apply for research access. If you need to know which creatives perform, use Creative Center Top Ads.

## Related guides

- [Facebook Ad Library Scraper: API Limits and the Real Approach](https://datatooly.xyz/guides/facebook-ad-library-scraper/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
- [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/)
- [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/)
- [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/)
