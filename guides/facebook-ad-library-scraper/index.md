# Facebook Ad Library Scraper: API Limits and the Real Approach

> Meta's Ad Library API returns commercial ads only if they reached the EU. How the API works, and how to get other commercial ads from the public library.

- URL: https://datatooly.xyz/guides/facebook-ad-library-scraper/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-06-13
- Updated: 2026-12-30
- Free tool: [Facebook Ad Library Scraper — search & export competitor ads](https://datatooly.xyz/facebook-ad-library-search/)
- Run this exact query on Apify: [Scrape Facebook Ad Library ads by keyword](https://apify.com/constructive_calm/facebook-ad-library-pro/examples/facebook-ads-by-keyword?fpr=v77kxu)
- Another example on Apify: [Get all active ads from one Facebook Page](https://apify.com/constructive_calm/facebook-ad-library-pro/examples/facebook-page-active-ads?fpr=v77kxu)
- Tags: webdev, api, marketing, datascience

There are two ways to get Facebook Ad Library data. Meta's official Ad Library API (`graph.facebook.com/v25.0/ads_archive`) needs a verified identity and an access token, and outside the EU it returns only ads about social issues, elections or politics. For commercial ads elsewhere, you have to read the public library at `facebook.com/ads/library`.

*Last tested: December 30, 2026. The public library loaded search results in a logged-out browser, a plain HTTP request got a 403 challenge page, and the API endpoint rejected a dummy token; the API script needs your own token and was not run.*

This post walks through what's real: where the data lives, exactly what the official API will and won't give you, what the data shape looks like, and what it actually takes to extract commercial ads at scale.

| | Public Ad Library website | Official Ad Library API |
|---|---|---|
| Where | `https://www.facebook.com/ads/library/` | `https://graph.facebook.com/v25.0/ads_archive` |
| Access | Open, no login for commercial ads | Identity verification, a developer app and an access token |
| Commercial ads | Yes, with "All ads" selected | Only ads that reached a location in the EU |
| Political and issue ads | Yes | Yes (`ad_type=POLITICAL_AND_ISSUE_ADS`) |
| Spend and impression ranges | Political and issue ads only | Political and issue ads only |

Checked on 22 December 2026: Meta's [`ads_archive` reference](https://developers.facebook.com/docs/graph-api/reference/ads_archive/) says "Ads that did not reach any location in the EU will only return if they are about social issues, elections or politics."

## Two different things: the Library vs. the API

The **Meta/Facebook Ad Library** is a public, browser-accessible database of ads. You can open `https://www.facebook.com/ads/library/`, pick a country from the dropdown, choose **"All ads"** for general commercial advertising, type in an advertiser name or keyword, and results load immediately. No login, no account required for commercial ads. For each ad you can see the creative (image, video, or carousel), the primary text and headline, the call-to-action, the advertiser's Page name, which platforms it runs on (Facebook, Instagram, Messenger, Audience Network), its start date, and active/inactive status — including the multiple variations a brand is split-testing at once. It's a genuinely rich competitive-intelligence surface.

The **Meta Ad Library API** is a separate, gated product — and this is where expectations break.

## Outside the EU, the API returns only political and issue ads

Here's the fact that isn't obvious until you've already spent an afternoon on it: what the official Ad Library API returns depends on where the ad was delivered. If an ad reached any location in the EU, the API returns it whatever its topic, commercial ads included. If it did not, the API returns it only when it is about **social issues, elections or politics**. A commercial ad shown only in the US is visible on the public website but not returned by the API.

On top of the scope limit, getting access is a process:

1. **Identity verification.** You confirm your identity and location at `facebook.com/ID`, uploading a government ID (passport, national ID, or driver's license) and confirming your country of residence. Approval typically takes one to three business days.
2. **A Meta for Developers app.** Once verified, you create an app and add the "Ad Library API" product.
3. **Tokens and permissions.** You issue an access token with the appropriate scopes (`ads_read`, and for the archive, `ads_archive`).

Worth noting for anyone targeting Europe: as of October 6, 2025, Meta [no longer permits political, electoral, or social-issue ads in the EU](https://about.fb.com/news/2025/07/ending-political-electoral-and-social-issue-advertising-in-the-eu/) at all. That affects political ads only: for the EU, the API should have no new political ads after that date, while commercial ads that reached the EU are still covered.

So if your verified token *does* clear all those hoops and you're researching, say, election spending, a call looks like this:

```python
import requests

# Official Meta Ad Library API. A US query returns political and issue ads only.
# For commercial ads, use an EU country in ad_reached_countries and ad_type "ALL".
TOKEN = "YOUR_VERIFIED_ACCESS_TOKEN"

params = {
    "access_token": TOKEN,
    "search_terms": "climate",
    "ad_reached_countries": "['US']",
    "ad_type": "POLITICAL_AND_ISSUE_ADS",  # the default is "ALL"
    "ad_active_status": "ALL",
    "fields": ",".join([
        "id", "page_name", "ad_creative_bodies",
        "ad_delivery_start_time", "publisher_platforms",
        "impressions", "spend",
    ]),
    "limit": 50,
}

resp = requests.get(
    "https://graph.facebook.com/v25.0/ads_archive",  # use the current Graph API version
    params=params,
    timeout=30,
)
resp.raise_for_status()
for ad in resp.json().get("data", []):
    print(ad["id"], ad.get("page_name"), ad.get("ad_delivery_start_time"))
```

That's the entire official path — and it's a fine path for political-transparency research. But if you're doing competitor analysis, e-commerce product research, or creative inspiration, most of those ads are not political, so for ads that never reached the EU the API returns nothing useful to you. If the brand also advertises in the EU, try the API first, with `ad_type` set to `ALL` and an EU country in `ad_reached_countries`.

## The commercial use case = scraping the public Library

When people search for a "facebook ad library scraper," they almost always mean the commercial case: *"show me every active ad this brand is running, with the creatives and copy."* For ads that did not reach the EU, the API doesn't serve that, so the route is extracting it from the public Library website. And the public Library is built to resist exactly that.

What you run into, in roughly the order you'll hit it:

- **It's a JavaScript application.** The ads aren't in the initial HTML. On 30 December 2026 a plain HTTP request got HTTP 403 with a 481-byte challenge page instead of results. You either drive a real browser engine (Playwright/Puppeteer) that executes JS and lets the results render, or replay the page's own internal data requests from an HTTP client, which is what my actor does.
- **Fingerprint and handshake checks.** Meta inspects the TLS handshake, the HTTP/2 settings frame, and the browser fingerprint *before* serving content. A default headless Chromium can get flagged on the very first navigation, and an HTTP client gets an anti-bot challenge page instead of results. A browser-grade TLS client such as `got-scraping` gets through once it solves that challenge and carries the resulting cookies.
- **IP reputation and rate limiting.** Requests from datacenter IPs or repetitive patterns get throttled or blocked quickly. Rotate IPs, and keep residential proxies as a fallback for requests that get challenged.
- **Shifting selectors.** Meta restructures the layout and renames element classes regularly, so brittle CSS selectors break without warning. Extraction logic has to be defensive.

None of this is impossible — it's just real engineering with ongoing maintenance, not a weekend script. Build it yourself and you're signing up to babysit a headless-browser fleet or a challenge solver, a proxy budget, and a parser that breaks every time Meta ships a redesign.

## What the extracted data actually looks like

Whether you build it or buy it, here's a realistic shape for one commercial ad pulled from the public Library. Designing your downstream code against this shape early saves a lot of rework:

```json
{
  "ad_archive_id": "1234567890123456",
  "page_name": "Acme Outdoor Co.",
  "page_id": "100064123456789",
  "ad_creative": {
    "title": "Built for the Trail",
    "body": "Our lightest pack yet. Free shipping this week only.",
    "cta_text": "Shop Now",
    "link_url": "https://acmeoutdoor.example/packs",
    "images": ["https://scontent.example/ad_img_01.jpg"],
    "videos": []
  },
  "publisher_platforms": ["FACEBOOK", "INSTAGRAM"],
  "ad_delivery_start_time": "2026-05-28",
  "ad_delivery_stop_time": null,
  "is_active": true,
  "ad_snapshot_url": "https://www.facebook.com/ads/library/?id=1234567890123456",
  "country": "US"
}
```

Note what's present here — the creative assets, CTA, and destination URL — and what's absent: there are no `impressions` or `spend` ranges. Those metrics are only published for political/issue ads. For commercial ads, you get creative and delivery metadata, not spend. The exception is the EU: under the Digital Services Act the Library shows estimated reach with an age, gender and country breakdown for ads delivered there. My actor requests it as `demographicReach` when ad-detail scraping is on, though Meta returns it empty for many commercial ads, and it is reach, not spend. Knowing that boundary keeps you from promising a stakeholder numbers that don't exist.

## A faster path: query builder + a hosted scraper

If you'd rather not hand-roll the browser-and-proxy stack, two tools shorten the loop. I work on these, so treat this as a disclosure, not a neutral review.

To get the request right before you write any code, the free **[Facebook Ad Library search builder](https://datatooly.xyz/facebook-ad-library-search/)** lets you assemble a search config — keyword, advertiser, country, filters — and preview the output shape you'll get back. It's a **query builder**: it constructs the configuration and shows you the structure, not a live in-browser scrape (Meta isn't CORS-open, so no browser-side tool can fetch results directly). It's a quick way to nail down your parameters and field expectations up front.

When you're ready to actually pull data, **[Facebook Ad Library Pro](https://apify.com/constructive_calm/facebook-ad-library-pro?fpr=v77kxu)** runs the extraction on the Apify platform — search by keyword, advertiser, or country, and get ad creatives, text, platforms, and dates, plus deeper ad-detail scraping, with Meta's anti-bot challenge, proxy rotation, and parser maintenance handled for you. It's pay-per-event with no free events of its own. Apify's free plan includes $5 of usage a month, which you can use to test it against a real competitor.

## The takeaway

For a **facebook ad library scraper**, draw the line clearly: the official Meta Ad Library API needs ID-verified access and covers all ads that reached the EU, but only political and issue ads everywhere else. Competitor research outside the EU lives in the public Library, which means JavaScript rendering or request replay, fingerprinting, proxies, and shifting selectors. Decide which side of that line your project sits on *before* you write code, design against the actual data shape (creatives yes, commercial spend no), and you'll skip the most common multi-day detour in this whole space.

## Related guides

- [TikTok Ad Library API: Who Gets Access and What Still Works](https://datatooly.xyz/guides/tiktok-ad-library-api/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
- [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/)
- [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/)
- [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/)
