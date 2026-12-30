# Track SaaS pricing & plan changes

> To track competitor SaaS pricing, point a pricing-page scraper at your rivals' URLs and capture plan names, monthly/annual prices, features, and limits as structured data, then re-run on a schedule to detect changes. This free tool builds the ready-to-run query and previews the exact output shape; you run it live on the backing Apify actor ($0.09 per company plus a $0.04 start fee per run).

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [SaaS & SEO](https://datatooly.xyz/category/saas-seo/)
- URL: https://datatooly.xyz/saas-pricing-tracker-tool/
- Backing Apify actor: [saas-pricing-tracker](https://apify.com/constructive_calm/saas-pricing-tracker?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape a competitor's SaaS pricing page](https://apify.com/constructive_calm/saas-pricing-tracker/examples/saas-pricing-track-competitor-pricing-pages?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Scrape Monthly vs Annual SaaS Prices From Pricing-Page JSON-LD](https://datatooly.xyz/guides/scrape-saas-pricing-monthly-annual-json-ld/)

Paste competitors' homepage or pricing URLs and preview the structured pricing data the actor extracts: plans, prices, free-tier and enterprise flags, ready to re-run for change alerts.

## Key takeaways

- This page is a query builder: you configure the run and preview a fixed example of the JSON output shape, then execute it live on the backing Apify actor (new Apify accounts get platform free credits to start, then it is pay-as-you-go).
- Enter competitor homepage or pricing URLs; with discoverPricingPage enabled the actor finds the /pricing page automatically so you do not have to hunt for it.
- Output is structured JSON per company: companyName, pricingPageUrl, hasFreeTier, totalPlansFound, an extractionConfidence rating, and a plans array with planName, priceMonthly, priceAnnualPerMonth, currency, features, featureLimits, isFree, isEnterprise, and trialDays.
- With detectChanges on, scheduled re-runs compare against prior results and flag added/removed plans, price moves, and feature shifts via a hasChanges flag and a changes array.
- Pricing pages change without notice, so scheduled checks catch moves that a one-off snapshot misses.
- Public pricing pages are generally legal to scrape, but you should respect each site's terms of service and robots.txt and avoid overloading servers.

## How to use it

1. **Add competitor URLs** — Enter your competitors' homepage or pricing-page URLs into startUrls. Add as many rivals as you want to compare in a single run; you can mix homepages and direct /pricing links.
2. **Enable pricing-page discovery** — Keep discoverPricingPage on so the actor automatically finds each company's /pricing page from its homepage. Turn it off only if you are passing exact pricing URLs and want to skip discovery.
3. **Turn on change detection** — Leave detectChanges enabled and persist results to a named dataset. Each re-run then compares against the prior snapshot and flags added or removed plans, price moves, and feature shifts.
4. **Preview the output shape and copy the query** — Review the example JSON on this page, the plans array with planName, priceMonthly, priceAnnualPerMonth, currency, features, featureLimits, and flags, so you know exactly what you will receive, then copy the generated config.
5. **Run it live on Apify** — Paste the query into the backing saas-pricing-tracker actor on Apify and run it. New Apify accounts include platform free credits to get started, after which it is pay-as-you-go (a per-run-start fee plus a per-company fee). Add a schedule and a webhook URL to get recurring runs and pricing-change alerts.

## Example output

Real output captured on December 22, 2026 from the saas-pricing-tracker actor. Your results will differ.

| companyName | totalPlansFound | hasFreeTier | hasEnterprisePlan | defaultCurrency |
| --- | --- | --- | --- | --- |
| Slack | 4 | true | true | USD |
| Notion | 4 | true | true | USD |

## Free: run this yourself

Some SaaS companies publish their plans in the page as schema.org markup. This script reads it, saves the prices to a file, and prints what changed the next time you run it.

Example values: monday.com and calendly.com. The form on the page fills in your own.

Python (pip install requests):

```python
import json, os, re, requests

URLS = ["https://monday.com/pricing", "https://calendly.com/pricing"]

def nodes(x):
    if isinstance(x, list):
        for y in x:
            yield from nodes(y)
    elif isinstance(x, dict):
        yield x
        for y in x.values():
            yield from nodes(y)

def offers(html):   # (product name, offer) pairs from the page's schema.org markup
    for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S):
        try:
            data = json.loads(block)
        except ValueError:
            continue
        for product in nodes(data):
            for o in nodes(product.get("offers") or []):
                if o.get("@type") == "Offer":
                    yield product.get("name"), o

now = {}
for url in URLS:
    html = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=30).text
    rows = []
    for product, o in offers(html):
        specs = o.get("priceSpecification") or []
        for s in [o] + (specs if isinstance(specs, list) else [specs]):
            if s.get("price") is not None:
                rows.append([str(product), str(o.get("name")), str(s["price"]), str(s.get("priceCurrency")), str(s.get("unitCode") or s.get("billingDuration") or "")])
    now[url] = sorted(rows)
    print(url, len(rows), "prices", rows)

# run it again another day: anything that changed since the last run is printed
old = json.load(open("pricing.json")) if os.path.exists("pricing.json") else {}
for url, rows in now.items():
    if url in old and old[url] != rows:
        print("CHANGED", url, "gone:", [r for r in old[url] if r not in rows], "new:", [r for r in rows if r not in old[url]])
json.dump(now, open("pricing.json", "w"))
print(sum(len(r) for r in now.values()), "prices saved to pricing.json")
```

What this does not do. Many pricing pages have no such markup. When tested, monday.com and calendly.com worked, while Slack, Notion, Ahrefs and HubSpot listed no offers. Those need a person or a tool that reads the visible page.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "useAI": true,
  "discoverPricingPage": true,
  "detectChanges": true
}
```

## Key facts

- The backing actor charges $0.09 per company row plus a start fee of $0.01 per GB of run memory ($0.04 at the default 4 GB), so tracking 10 competitors costs $0.94 per run. (Source: [SaaS Pricing Tracker on Apify](https://apify.com/constructive_calm/saas-pricing-tracker?fpr=v77kxu))

## FAQ

### How do I track competitor SaaS pricing automatically?

List your competitors' homepage or pricing URLs, enable auto-discovery of the pricing page, and run a pricing-page scraper that returns plan names, prices, billing options, and features as structured JSON. Schedule recurring runs and turn on change detection so each run compares against the last and flags price moves, new tiers, or feature shifts. This tool builds that query and previews the output shape; you run it live on the Apify actor.

### Is this tool free?

The query builder on this page is free to use: you configure the run, preview the example output shape, and copy a ready-to-run config. Actually executing the scrape happens on the backing Apify actor. New Apify accounts include platform free usage credits to get started, after which it is pay-as-you-go. The actor charges $0.09 per company row plus a start fee of $0.04 per run at the default 4 GB memory, so 10 competitors cost $0.94 per run.

### Does this page return live competitor pricing in my browser?

No. This is a query builder. It assembles a ready-to-run configuration and shows a fixed example of the JSON output shape so you know exactly what fields you will get. Live pricing pages are not CORS-open and often need browser rendering, so the actual extraction runs on the backing Apify actor. You take the generated query, run it there, and receive the structured dataset.

### What data does the SaaS pricing tracker return?

For each company it returns structured JSON: companyName, companyUrl, pricingPageUrl, hasFreeTier, hasEnterprisePlan, totalPlansFound, and a plans array. Each plan includes planName, priceMonthly, priceAnnualPerMonth, priceAnnualTotal, pricingModel, currency (ISO 4217), billingPeriods, a features list, featureLimits, ctaText/ctaUrl, priceSource (JSON-LD, card, table, promo or AI), promo fields (hasPromo, promoPrice, promoText), and the flags isFree, isEnterprise, isPopular, and trialDays. There is also an optional featureComparison matrix, an extractionMethod and extractionConfidence rating (high, medium, or low), and an errors array. When change detection is on you also get a hasChanges boolean, a changes array, and previousScrapedAt. The fixed example shown on this page is a representative subset of these fields.

### How does change detection work?

Enable detectChanges and persist results to a named dataset. On each scheduled re-run, the actor compares the current extraction against the prior stored snapshot and flags differences: added or removed plans, price increases or decreases, billing changes, and features that moved between tiers. It sets hasChanges to true and lists specifics in a changes array, and can post a webhook alert so your team sees the update without manual checking.

### How often do SaaS companies change their pricing?

There is no single answer, and we have no reliable industry-wide figure to quote. Some companies leave a pricing page untouched for a year, others adjust plans and packaging often, and changes are rarely announced. A weekly or monthly scheduled run with change detection shows you how often your own competitors actually do it.

### Is it legal to scrape competitor pricing pages?

Pricing pages are public, but whether you may collect them automatically depends on the site's terms and your local law. Some basics apply everywhere: respect each site's terms of service and robots.txt, do not bypass logins or technical barriers, avoid scraping personal data, and do not overload servers. This tool targets public pricing pages only. For your specific situation and jurisdiction, confirm with your own legal counsel.

### Can it send alerts to Slack or a webhook when prices change?

Yes. The backing actor accepts a webhook URL and posts a notification whenever a run detects changes, including what changed. You can route that webhook into Slack, email, or your own automation so sales and product teams get pricing alerts in real time with context, instead of manually re-checking competitor sites. Pair this with a recurring schedule to build an ongoing change log.

### What can I do with the structured pricing data?

Common uses include benchmarking your own plans against rivals, building feature-versus-price comparison matrices, populating sales battlecards with current competitor tiers, feeding a pricing model, and maintaining a historical change log that reveals strategy over time. Because the output is clean JSON, you can pipe it into BI tools, Google Sheets, or a database, and reuse the same query on a schedule to keep everything current.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Hacker News search](https://datatooly.xyz/hacker-news-search/)
- [App Store top charts](https://datatooly.xyz/app-store-top-charts/)
- [Shopify product scraper](https://datatooly.xyz/shopify-store-products/)
