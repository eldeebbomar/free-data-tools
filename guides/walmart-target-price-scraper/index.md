# Walmart and Target Price Scraper: Search and Product Pages

> Scrape Walmart and Target prices from search, category and product pages: real output, GTIN matching between the two, the was-price, stock, cost and caveats.

- URL: https://datatooly.xyz/guides/walmart-target-price-scraper/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-10-20
- Updated: 2026-12-30
- Free tool: [E-commerce price tracker — scrape product prices, stock and variants](https://datatooly.xyz/ecommerce-price-tracker/)
- Tags: ecommerce, python, webscraping, datascience

A Walmart or Target price scraper reads the price, was-price, stock and GTIN from product pages, or from every product on a search or category page. Both retailers can be read without a browser, but only Walmart puts the price in the HTML a plain request gets. Match the same item across the two by GTIN, not by name: Walmart printed UPCs with 12 digits and Target with 13 (a leading zero) in our runs, so strip leading zeros first.

*Last tested: December 30, 2026. A plain Python request returned a price on 2 of 2 Walmart product pages and 0 of 1 Target product page; the actor script ran on apify-client 3.6.1 against saved sample rows.*

This guide uses an Apify actor that supports both retailers and shows real output from 2026-10-20, a Python script that matches the same products on both stores, and the caveats that matter for price data.

## What works on each retailer

From the [E-commerce Product Scraper Pro](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu) supported-sites table (both listed as **supported**):

| | Walmart (`walmart.com`) | Target (`target.com`) |
|---|---|---|
| Product pages | yes | yes |
| Category and search pages | yes, with pagination | yes, with pagination |
| Keyword search | yes | yes |
| Reviews | all pages | all pages |
| Sellers | marketplace seller profiles | store contact only |
| How pages are reached | Datacenter | Datacenter, with a crawler user agent |

Walmart Mexico (`walmart.com.mx`) is supported too, with prices in MXN: product pages, category and search pages and keyword search over datacenter connections, and reviews best-effort (from the page's data). `walmart.ca` and Bodega Aurrera (`bodegaaurrera.com.mx`) are best-effort. In the actor's AUTO mode, each page starts on the cheapest route that works for the site and moves to a residential proxy or a browser only when it's blocked. For Target that first route is a crawler-style request. In our October test runs, all 70 Target product rows came that way. Walmart rows came over datacenter connections 288 times out of 340 and over residential 52 times. A residential page adds a traffic fee, billed only for items that delivered.

Don't switch the scrape mode to `BROWSER` for these two. In the actor's cloud tests, Walmart answered the browser with a PerimeterX challenge, and Target rendered its pages without a price.

## What a plain request gets

I requested both stores' pages without any scraping service on December 30, 2026 (Python `requests`, a browser User-Agent, one home connection outside the US):

| Page | Status | Price in the response? |
|---|---|---|
| Walmart, LEGO Daisies 11508 | 200 | Yes: $9.89, was $14.99, UPC 673419422000, in stock |
| Walmart, LEGO Minifigures 71053 | 200 | Yes: $5.17, no was-price ($4.97 on October 20) |
| Walmart, search for "lego" | 200 | Yes, with an ad flag on each result |
| Target, LEGO Daisies 11508 | 200 | No. The barcode is there, the price isn't |
| Target, search for "lego" | 200 | No |

Walmart's product page carries its data as JSON in a `__NEXT_DATA__` script tag. This reads it for a handful of URLs:

```python
import json
import re
import sys

import requests

UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/141.0 Safari/537.36", "Accept-Language": "en-US,en;q=0.9"}

for url in sys.argv[1:]:
    html = requests.get(url, headers=UA, timeout=30).text
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
    if not m:
        print("no page data (blocked or changed):", url)
        continue
    p = json.loads(m[1])["props"]["pageProps"]["initialData"]["data"]["product"]
    now, was = p["priceInfo"].get("currentPrice") or {}, p["priceInfo"].get("wasPrice") or {}
    print(f"{p['usItemId']}  {now.get('price')} {now.get('currencyUnit')}  was={was.get('price')}  upc={p.get('upc')}  "
          f"{p.get('availabilityStatus')}  seller={p.get('sellerDisplayName')}")
```

```text
17091312501  9.89 USD  was=14.99  upc=673419422000  IN_STOCK  seller=Walmart.com
18839271940  5.17 USD  was=None  upc=673419424301  IN_STOCK  seller=Walmart.com
```

That's fine for a few products at a low rate. It depends on Walmart's internal page structure, which can change without notice, and Walmart does challenge automated traffic, so keep the "no page data" branch and check the site's terms. For Target, or for long lists, you need something that handles the other cases.

## A search page from each store

This input reads the first ten results of a "lego" search on each store, with monitor mode on so the next run flags price changes:

```json
{
  "listingUrls": [
    { "url": "https://www.target.com/s?searchTerm=lego" },
    { "url": "https://www.walmart.com/search?q=lego" }
  ],
  "maxItemsPerStartUrl": 10,
  "maxProductResults": 20,
  "monitorMode": true
}
```

All five rows from a smaller run of the same input on 2026-10-20 (`maxItemsPerStartUrl: 3`, `maxProductResults: 5`; run `F0TqL6QA5Rd6wTf9w`), names shortened:

| Store | `position` | `sponsored` | Product | `price` | `originalPrice` | `gtin` |
|---|---|---|---|---|---|---|
| Target | 1 | null | LEGO Minifigures Shrek Series Mystery Box 71053 | 4.99 | null | 0673419424301 |
| Target | 2 | null | LEGO Marvel Spider-Man vs. Anti-Venom Heist 30725 | 4.99 | null | 0673419421164 |
| Target | 3 | null | LEGO Speed Champions The Fast and The Furious Toyota Supra MK4 77260 | 27.99 | 29.99 | 0673419424769 |
| Walmart | 1 | false | LEGO Harry Potter Hogwarts Castle and Grounds 76419 | 136.99 | 169.99 | 673419375863 |
| Walmart | 2 | false | LEGO Creator 3 in 1 Cute Hamster with a Flower - 31376 | 9.97 | 20.39 | 673419419291 |

`position` is the product's rank on that search input. On Walmart it's the organic rank, 1 to n in the order Walmart lists the results. Walmart's ads are kept but flagged: `sponsored: true`, a separate `adPosition`, and `position: null`. They never take one of the organic slots your `maxItemsPerStartUrl` cap allows, and color or size swatches of the same item don't come back as separate products. On Target, `sponsored` is null because the actor can't tell Target's ads apart; treat it as unknown. To keep only organic results, drop the rows where `sponsored` is `true`.

`originalPrice` is the was-price the page shows, and it appears only when it's higher than `price`. Walmart's hamster set shows $20.39 against $9.97. A was-price is a retailer's claim, not proof of a discount, and stores don't agree on them: the GTIN script below finds the LEGO Daisies set at $9.89 on both stores, with a was-price only on Walmart. See [spotting fake Black Friday discounts](https://datatooly.xyz/guides/spot-fake-black-friday-discounts/).

You can also skip the URLs and search by keyword: `"keyword": "usb c cable"` with `"marketplaces": ["www.walmart.com", "www.target.com"]` runs the same search on both stores, and each row carries the keyword. For Walmart Mexico, add `"www.walmart.com.mx"`. A Walmart search with no results returns a status row with `outcome: "not-found"` ("Walmart's search lists no results for this keyword") and isn't billed beyond the run's start fee.

## Python: match the same products on Walmart and Target

```python
import os
from collections import defaultdict
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("constructive_calm/ecommerce-product-scraper-pro").call(run_input={
    "detailsUrls": [
        {"url": "https://www.walmart.com/ip/LEGO-Botanicals-11508/17091312501"},
        {"url": "https://www.target.com/p/lego-botanicals-daisies-building-toy-for-kids-11508/-/A-94756752"},
        {"url": "https://www.walmart.com/ip/LEGO-Minifigures-71053/18839271940"},
        {"url": "https://www.target.com/p/lego-minifigures-shrek-series-mystery-box-71053/-/A-95046345"},
    ],
    "maxProductResults": 4,
})

def gtin_key(g):
    """Walmart prints UPCs as 12 digits, Target as 13 with a leading 0: compare without leading zeros."""
    return g.lstrip("0") if g else None

by_gtin = defaultdict(dict)
for p in client.dataset(run.default_dataset_id).iterate_items():
    print(f"{p['site']:<11} gtin={p['gtin']:<14} {p['price']:>6} {p['currency']} was={p['originalPrice']} "
          f"inStock={p['inStock']} seller={p['seller']} via={p['tierUsed']}  {p['name'][:40]}")
    if gtin_key(p["gtin"]):
        by_gtin[gtin_key(p["gtin"])][p["site"]] = p["price"]

for gtin, prices in by_gtin.items():
    if len(prices) > 1:
        low = min(prices.values())
        winners = [site for site, price in prices.items() if price == low]
        print(f"GTIN {gtin}: {prices} -> lowest: {' = '.join(winners)}")
```

Output on 2026-10-20 (`pip install -U apify-client`, version 3 or later on Python 3.11+, `APIFY_TOKEN` set to your Apify API token):

```text
target      gtin=0673419424301    4.99 USD was=None inStock=True seller=None via=crawler-ua  LEGO Minifigures Shrek Series Mystery Bo
target      gtin=0673419422000    9.89 USD was=None inStock=True seller=None via=crawler-ua  LEGO Botanicals Daisies Building Toy for
walmart-us  gtin=673419422000     9.89 USD was=14.99 inStock=True seller=Walmart.com via=datacenter  LEGO Botanicals Daisies Building Toy - B
walmart-us  gtin=673419424301     4.97 USD was=None inStock=True seller=Walmart.com via=datacenter  LEGO Minifigures Shrek Series 1-Pack - M
GTIN 673419424301: {'target': 4.99, 'walmart-us': 4.97} -> lowest: walmart-us
GTIN 673419422000: {'target': 9.89, 'walmart-us': 9.89} -> lowest: target = walmart-us
```

To match whole search pages instead of hand-picked URLs, run the listing input above and feed its rows to the same `gtin_key` grouping. Products that only one store carries simply won't pair.

## Fields that differ between the two

| Field | Walmart | Target |
|---|---|---|
| `sku` | Walmart item id (`17091312501`) | Target's TCIN (`94756752`) |
| `gtin` | 12-digit UPC | 13 digits, leading zero |
| `seller` | `"Walmart.com"` or the marketplace seller's name | null in our runs |
| `additionalProperties` | `specifications`, `highlights`, `sellerId`, `fulfillmentType` | site extras when present |
| `unitPrice` | when the page shows one, e.g. 0.027 per `fl oz` on a gallon of milk | when the page shows one |
| `variants[]` | pack sizes, colors and lengths with their own prices | colors and sizes, on products that have them |

Both barcode lengths are standard: a UPC is a [12-digit GTIN and an EAN a 13-digit one](https://support.google.com/merchants/answer/6324461).

On Walmart, check `seller` before you compare prices. A third-party marketplace offer can be the one shown, and its price, shipping and returns aren't Walmart's. Seller profiles go in the `sellerUrls` input and return the seller's name, address, rating and published contact details.

## Caveats for price data

- **Store and ZIP prices.** The actor has no store or ZIP code input. Rows contain the price each page serves to a visitor who hasn't chosen a store. Don't treat it as the shelf price in a particular store.
- **Out-of-stock items.** In our test runs, some out-of-stock Walmart products came back with `inStock: false` and no price. Store `null` as "unknown", not zero.
- **Was-prices differ by store.** As the Daisies example shows, one store may show a was-price and the other not, for the same product at the same price.
- **Listings move.** `position` reflects the search at that moment, and the order can change from run to run. On Walmart, ads are flagged (`sponsored: true`) and kept out of `position`; on Target they aren't identified.

## What it costs

Pay per event, from the actor's pricing table. Both stores are usually reached without residential traffic, so the main events are:

| Event | FREE | GOLD |
|---|---|---|
| Actor start (per run, 1 GB) | $0.005 | $0.005 |
| Product scraped | $0.0048 | $0.0008 |
| Listing page scraped | $0.0004 | $0.00021 |

The README's example, a 20-page category with 1,000 products: 20 × $0.00021 + 1,000 × $0.0008 + $0.005 = **$0.809** on GOLD. On FREE: 20 × $0.0004 + 1,000 × $0.0048 + $0.005 = **$4.813**. Pages that escalate to residential add $0.018 (FREE) to $0.014 (GOLD) per MB for items that delivered. Apify's free plan includes $5 of usage every month, with no credit card required. There's no free trial inside the actor.

## Holiday season: one GTIN list, both stores, every day

Black Friday is November 26 in 2027, and Cyber Monday is November 29. If you buy or sell toys, electronics or anything both retailers stock, build one input with the Walmart and Target URLs of the same GTINs and schedule it daily from mid-October with `monitorMode: true`. Each run then shows which store moved first and by how much (`previousPrice`, `priceChange`), and the GTIN script above shows which store is lower that day. To compare more stores than these two, see [comparing Black Friday prices across stores](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/). For dates and lead times, see the [holiday sales calendar](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/).

## Related guides

- [Scrape product reviews from Walmart, Target and Amazon](https://datatooly.xyz/guides/scrape-product-reviews-walmart-target-amazon/).
- [Amazon price scraper by ASIN](https://datatooly.xyz/guides/amazon-price-scraper-asin/).

## Do it without code

The free [e-commerce price tracker builder](https://datatooly.xyz/ecommerce-price-tracker/) has a "Walmart only", "Target only" and "US: Amazon + Walmart + Target" keyword option. It produces a ready-to-run input for the actor and shows a fixed example of the output, not live prices.

*Disclosure: I built the actor and this site.*

Sources: plain requests on 2026-12-30, actor runs on 2026-10-20 (search table: run `F0TqL6QA5Rd6wTf9w`, build 0.1.16; GTIN script; milk unit price), our October 2026 cloud test runs (tier counts, out-of-stock rows, and a zero-result Walmart search on build 0.1.16), and the actor's README (supported-sites table, browser-mode note, pricing).

## Quick answers

### How do I compare the same product on Walmart and Target?

Match on the GTIN (UPC/EAN barcode), not the name. Walmart printed the UPC as 12 digits and Target as 13 with a leading zero in our runs, so strip leading zeros before comparing. Then compare the prices of matched pairs.

### Can I scrape Walmart search results?

Yes. Pass a Walmart search URL such as `https://www.walmart.com/search?q=lego` as a listing URL, or a keyword with `www.walmart.com` as the marketplace. Each product row then carries its organic rank on that search as `position`; Walmart's ads are kept but flagged `sponsored: true`, with their own `adPosition`.

### Does the scraped Target price depend on my store or ZIP code?

This actor has no store or ZIP input. Rows contain the price the page serves to a visitor who hasn't chosen a store. If you need prices for a specific store, check them on the retailer's site with that store selected.

### Why doesn't browser mode work better on Walmart and Target?

In our cloud tests, Walmart answered a headless browser with a PerimeterX challenge, and Target rendered its pages without a price. Plain HTTP requests worked better on both, so leave the scrape mode on AUTO.

## Related guides

- [Retail Sales Calendar 2026-2027: When to Track Prices](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
- [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/)
- [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/)
- [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/)
- [Black Friday Price Tracker: Watch 2026 Prices Daily](https://datatooly.xyz/guides/black-friday-price-tracker/)
- [Boxing Day Sales Tracker UK 2026: Prices in GBP](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/)
- [Christmas Price Tracker: When to Buy Gifts Cheapest](https://datatooly.xyz/guides/christmas-price-tracker/)
- [Competitor Price Monitoring: Scraper Setup and Cost](https://datatooly.xyz/guides/competitor-price-monitoring-scraper/)
- [Cyber Monday Price Tracker: Hourly Checks for Nov 30](https://datatooly.xyz/guides/cyber-monday-deal-tracker/)
- [Grocery Price Tracker: Build a Basket Index in Python](https://datatooly.xyz/guides/grocery-price-tracker-scraper/)
- [MAP Monitoring: Find Minimum Advertised Price Violations](https://datatooly.xyz/guides/map-price-monitoring/)
- [Price Drop Alerts to Slack or Email with a Scraper](https://datatooly.xyz/guides/price-drop-alerts-email-slack/)
- [Scrape Product Prices with Python from JSON-LD](https://datatooly.xyz/guides/scrape-product-prices-json-ld-python/)
- [Scrape Product Reviews from Walmart, Target and Amazon](https://datatooly.xyz/guides/scrape-product-reviews-walmart-target-amazon/)
- [Scrape Product Variants: Sizes, Colors and Price per SKU](https://datatooly.xyz/guides/scrape-product-variants-sizes-colors/)
- [Fake Black Friday Deals: Check the Real Discount](https://datatooly.xyz/guides/spot-fake-black-friday-discounts/)
- [Apify E-commerce Scraping Tool Alternative: Same Input](https://datatooly.xyz/guides/switch-from-apify-ecommerce-scraping-tool/)
- [When Do Black Friday Prices Drop? The 2026 Timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/)
- [Shopify products.json Pagination: 250 Limit and the 25,000 Cap](https://datatooly.xyz/guides/shopify-products-json-pagination/)
- [AI Share of Voice: Measure It in ChatGPT and Perplexity](https://datatooly.xyz/guides/ai-share-of-voice-chatgpt-perplexity/)
