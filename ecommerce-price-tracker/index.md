# E-commerce price tracker — scrape product prices, stock and variants

> To track e-commerce prices, list the product pages you care about, re-scrape them on a schedule and compare each run with the last. This free builder creates that input for E-commerce Product Scraper Pro, an Apify actor that returns price, was-price, currency, stock and variants from Amazon, Walmart, Target, John Lewis and any Shopify store, and flags price drops, price rises and back-in-stock in monitor mode.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [E-commerce Intelligence](https://datatooly.xyz/category/ecommerce-intelligence/)
- URL: https://datatooly.xyz/ecommerce-price-tracker/
- Backing Apify actor: [ecommerce-product-scraper-pro](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Updated: 2026-12-30
- Full guide: [Retail Sales Calendar 2026-2027: When to Track Prices](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/)
- More guides: [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
- More guides: [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/)
- More guides: [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/)
- More guides: [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/)
- More guides: [Black Friday Price Tracker: Watch 2026 Prices Daily](https://datatooly.xyz/guides/black-friday-price-tracker/)
- More guides: [Boxing Day Sales Tracker UK 2026: Prices in GBP](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/)
- More guides: [Christmas Price Tracker: When to Buy Gifts Cheapest](https://datatooly.xyz/guides/christmas-price-tracker/)
- More guides: [Competitor Price Monitoring: Scraper Setup and Cost](https://datatooly.xyz/guides/competitor-price-monitoring-scraper/)
- More guides: [Cyber Monday Price Tracker: Hourly Checks for Nov 30](https://datatooly.xyz/guides/cyber-monday-deal-tracker/)
- More guides: [Grocery Price Tracker: Build a Basket Index in Python](https://datatooly.xyz/guides/grocery-price-tracker-scraper/)
- More guides: [MAP Monitoring: Find Minimum Advertised Price Violations](https://datatooly.xyz/guides/map-price-monitoring/)
- More guides: [Price Drop Alerts to Slack or Email with a Scraper](https://datatooly.xyz/guides/price-drop-alerts-email-slack/)
- More guides: [Scrape Product Prices with Python from JSON-LD](https://datatooly.xyz/guides/scrape-product-prices-json-ld-python/)
- More guides: [Scrape Product Reviews from Walmart, Target and Amazon](https://datatooly.xyz/guides/scrape-product-reviews-walmart-target-amazon/)
- More guides: [Scrape Product Variants: Sizes, Colors and Price per SKU](https://datatooly.xyz/guides/scrape-product-variants-sizes-colors/)
- More guides: [Fake Black Friday Deals: Check the Real Discount](https://datatooly.xyz/guides/spot-fake-black-friday-discounts/)
- More guides: [Apify E-commerce Scraping Tool Alternative: Same Input](https://datatooly.xyz/guides/switch-from-apify-ecommerce-scraping-tool/)
- More guides: [When Do Black Friday Prices Drop? The 2026 Timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/)
- More guides: [Walmart and Target Price Scraper: Search and Product Pages](https://datatooly.xyz/guides/walmart-target-price-scraper/)

Paste product URLs from Amazon, Walmart, Target, John Lewis or any Shopify store (or a keyword plus marketplaces) and build a ready-to-run product price tracker: every run returns the price, the was-price, the currency, stock and variants, and monitor mode flags price drops, price rises and back-in-stock against the previous run. Starting a daily baseline before Black Friday (Friday, November 27, 2026) lets you check whether a holiday "deal" is really below the recent price.

## Key takeaways

- This page is a query builder: it assembles a ready-to-run input and shows a fixed sample of real output rows, not live prices for the URLs you type.
- Each product row has the price as a number with an ISO currency code, the was-price (originalPrice) when the page shows a higher one, inStock, a stock count when the page states it, variants[] and the source URL.
- Monitor mode compares every product with the previous run of the same URL list and sets changeType to new, price-down, price-up, back-in-stock, out-of-stock, changed or unchanged, with previousPrice and priceChangePct.
- Supported sites include any Shopify or WooCommerce store, Amazon US, Amazon Germany, Walmart, Target, John Lewis, M&S, Zalando Germany and Aldi UK. eBay, Best Buy, Home Depot, Lowe's, Costco, Etsy, Allegro and Newegg are not supported.
- Pricing is pay per event: $0.005 per run start plus $0.0008 to $0.0048 per product depending on your Apify plan. Sites reached over datacenter connections, such as Shopify stores, Amazon US, Walmart and Target, pay no traffic fee.
- For Black Friday (November 27, 2026) and Cyber Monday (November 30, 2026), start a daily baseline a few weeks ahead so you can compare the sale price with the recent price, not only with the was-price the retailer shows.

## How it works

### 1. Product URLs, categories or a keyword

Put product pages in detailsUrls, category or search pages in listingUrls, or a keyword plus marketplaces such as Amazon US, Walmart and Target. A URL in the wrong field is moved automatically. Shopify and WooCommerce stores, Amazon US, Walmart, Target, John Lewis and Zalando are reached over datacenter connections; some sites, such as IKEA, Amazon UK or Noon, need residential traffic or a browser, which is billed per MB or per render.

### 2. Monitor mode turns runs into a price history

With monitorMode on, every product is compared with the previous run of the same URL list and gets a changeType: new, price-down, price-up, back-in-stock, out-of-stock, changed or unchanged, plus previousPrice, priceChange and priceChangePct. With onlyChanges, only new or changed products are written and unchanged ones are billed at the lower product-checked price. Editing the URL list starts a fresh baseline.

### 3. Holiday season: start the baseline early

Black Friday 2026 is Friday, November 27 and Cyber Monday is November 30. Schedule the same input daily on Apify a few weeks before, and you can see whether a holiday price is below the recent price or only below the was-price. The originalPrice field is the was-price the page shows, which is the retailer's own claim, not a verified price history.

## How to use it

1. **Add the products to track** — Paste product page URLs from supported stores (Amazon US, Walmart, Target, John Lewis, any Shopify store and so on), or a category page, or a keyword plus marketplaces.
2. **Choose monitor and output options** — Keep monitor mode on to get changeType, previousPrice and priceChangePct. Choose every product per run for a full price history, or only new or changed products for alerts.
3. **Copy the input** — Press the build button, then copy the JSON. The example output below the builder is a fixed sample of real rows, not live prices for your URLs.
4. **Run and schedule it on Apify** — Open E-commerce Product Scraper Pro on Apify, paste the input and start the run. Then create a daily schedule with the same input; changing the URL list starts a new baseline.
5. **Read the results and the status rows** — Products appear in the run's dataset with price, currency, originalPrice, inStock and variants. The Status dataset has one row per input explaining anything blocked, unsupported or skipped.

## Example output

Real output captured on December 22, 2026 from the ecommerce-product-scraper-pro actor. Your results will differ.

| name | site | price | currency | originalPrice | inStock |
| --- | --- | --- | --- | --- | --- |
| Crusher® 540 Active | skullcandy.com | 209.99 | USD |  | true |
| Men's Dasher NZ - Natural Black (Blizzard Sole) | allbirds.com | 98 | USD | 140 | true |
| Men's Dasher NZ - Blizzard (Blizzard Sole) | allbirds.com | 112 | USD | 140 | true |
| Men's Dasher NZ - Natural Black (Natural Black Sole) | allbirds.com | 98 | USD | 140 | true |
| Men's Dasher NZ - Dark Eucalyptus (Dark Eucalyptus Sole) | allbirds.com | 112 | USD | 140 | true |

## Free: run this yourself

Many shops publish the price in the page itself as schema.org markup. This script reads that markup from the product URLs you enter and prints the SKU, price, currency and stock status.

Python (pip install requests):

```python
import json, re, requests

URLS = [
    "https://www.skullcandy.com/products/crusher-540-active",
    "https://www.amazon.com/dp/B088NRLMPV",
    "https://www.walmart.com/ip/Anker-322-Braided-USB-C-to-USB-C-Cable-6ft-A81F6H11-1-Black/2387232905",
]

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

total = 0
for url in URLS:
    r = requests.get(url, headers={"User-Agent": "Mozilla/5.0"}, timeout=30)
    found = [(name, o) for name, o in offers(r.text) if o.get("price")]
    print(url, "HTTP", r.status_code, "offers:", len(found) or "none in the page (blocked, or no price markup)")
    for name, o in found:
        print("  ", name, "|", o.get("sku") or "", "|", o["price"], o.get("priceCurrency"), str(o.get("availability") or "").split("/")[-1])
    total += len(found)
print(total, "offers")
```

What this does not do. It only works where the shop puts the price in its markup and answers a plain script. When tested it worked on Shopify stores and IKEA, while Amazon and Walmart returned no price. It ignores category pages and keyword searches, and it keeps no history.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "detailsUrls": [
    {
      "url": "https://www.skullcandy.com/products/crusher-540-active"
    },
    {
      "url": "https://www.amazon.com/dp/B088NRLMPV"
    },
    {
      "url": "https://www.walmart.com/ip/Anker-322-Braided-USB-C-to-USB-C-Cable-6ft-A81F6H11-1-Black/2387232905"
    }
  ],
  "maxProductResults": 50,
  "monitorMode": true,
  "onlyChanges": false,
  "includeVariants": true
}
```

## Key facts

- Shopify and WooCommerce stores, Amazon US, Walmart, Target, Zalando, John Lewis, Marks & Spencer and Aldi UK were reached over datacenter connections, so products from them carry no residential traffic fee. (Source: [E-commerce Product Scraper Pro on Apify](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu))
- 100 Amazon US products cost $0.085 on Apify's GOLD tier: 100 × $0.0008 per product plus the $0.005 run start. (Source: [E-commerce Product Scraper Pro on Apify](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu))
- In the latest cloud tests, Amazon Germany delivered 84% and Amazon UK 95% of deliverable products; Amazon occasionally serves empty pages or captchas, so yields vary from run to run. (Source: [E-commerce Product Scraper Pro on Apify](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu))
- U.S. Thanksgiving 2026 falls on Thursday, November 26, so Black Friday is November 27 and Cyber Monday is November 30. (Source: [U.S. Office of Personnel Management: federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/))

## FAQ

### How do I track a product's price over time?

Put the product page URLs in the actor's detailsUrls field, switch monitorMode on and schedule the same input daily (or hourly) on Apify. The first run is the baseline. Every later run returns each product's current price and a changeType such as price-down or back-in-stock, with previousPrice and priceChangePct, so the dataset of each run becomes your price history. You can export it as JSON, CSV or Excel, or send it to Google Sheets through Apify's integrations.

### Does this page show live prices for my URLs?

No. Retailer product pages cannot be read from a visitor's browser, so this page is a query builder. It turns your URLs and options into a ready-to-run input and shows a fixed example of the output: real product rows trimmed from one of the actor's own cloud runs on 22 December 2026. To get live prices, paste the input into the actor on Apify and start the run.

### Which stores and marketplaces does the price tracker support?

Verified as supported in the actor's October 2026 cloud tests: any Shopify or WooCommerce store, Amazon US and Amazon Germany, Walmart, Target, John Lewis, M&S, Waitrose, Aldi UK, Zalando Germany, Bol and Craigslist. Best-effort (works with a known gap): the other Amazon storefronts, IKEA, Noon, Wayfair, Mercado Libre, Sephora and several UK grocers. Not supported: eBay, Best Buy, Home Depot, Lowe's, Costco, Etsy, Allegro, Newegg, Temu and the other sites marked unsupported in the actor's matrix. Unsupported inputs get a status row and are never billed beyond the run's start fee.

### How much does it cost to track prices with this actor?

It is pay per event, priced by your Apify plan: $0.005 per run start, and $0.0048 (FREE plan) down to $0.0008 (GOLD) per product delivered. For example, 100 Amazon US products cost 100 × $0.0008 + $0.005 = $0.085 on GOLD, or 100 × $0.0048 + $0.005 = $0.485 on the FREE plan. Sites that need residential proxies or a browser add a per-MB or per-render fee. There is no free trial inside the actor; Apify's free plan gives $5 of usage every month, no credit card required.

### Can I get only the products whose price changed?

Yes. Turn on onlyChanges (it also switches monitor mode on). The run then writes only new or changed products, and each unchanged product is billed at the lower product-checked rate ($0.0002 to $0.0012 by plan) instead of the product rate. Connect the run to an Apify integration or webhook to send those rows to Slack, email (through Make or Zapier) or Google Sheets.

### When should I start tracking prices for Black Friday 2026?

Black Friday 2026 is Friday, November 27, the day after U.S. Thanksgiving (Thursday, November 26), and Cyber Monday is November 30. Start the daily schedule a few weeks before, so you have a record of each product's normal price to compare against when the sale price appears. A tracker started on the day of the sale only knows the sale price and the was-price the retailer chooses to show.

### What is originalPrice, and is it proof of a real discount?

originalPrice is the was-price or list price the product page shows, and the actor only fills it when it is higher than the current price. It is the retailer's own claim, not a verified price history. To judge a discount, compare the sale price with your own baseline, for example the median of the last 30 days of daily runs.

### Does it track prices of sizes and colors (variants)?

Yes, when the page states them. With includeVariants on (the default), each product row carries a variants[] array in which every variant has its own sku, price, currency, inStock flag, options (such as Color or Size) and URL. In monitor mode a change to a variant marks the product as changed.

### Why are some prices in the wrong currency?

When a page needs a residential proxy, the price can follow the proxy's country. By default the actor uses each marketplace's own country, and Amazon storefronts are pinned to their own currency automatically. Set proxyCountry to the market you care about (for example GB or DE) to see the prices and stock shown to shoppers there.

### Can I switch from Apify's E-commerce Scraping Tool?

Yes for the input: E-commerce Product Scraper Pro accepts the same input field names and options, so you can paste your existing input JSON. Rows keep the main output field names that tool documents (url, name, offers, brand and so on) plus flat fields such as price, currency and inStock; check your integration against a sample run first.

## Related tools

- [Shopify store products (live, free)](https://datatooly.xyz/shopify-store-products/)
- [SaaS pricing tracker](https://datatooly.xyz/saas-pricing-tracker-tool/)
- [Browse all free data tools](https://datatooly.xyz/)
