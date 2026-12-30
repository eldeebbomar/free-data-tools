# Fake Black Friday Deals: Check the Real Discount

> Are Black Friday deals real? Compare the sale price with your own 30-day median and 90-day low, not the was price. Research findings and a Python checker.

- URL: https://datatooly.xyz/guides/spot-fake-black-friday-discounts/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-10-20
- Updated: 2026-12-30
- Free tool: [E-commerce price tracker — scrape product prices, stock and variants](https://datatooly.xyz/ecommerce-price-tracker/)
- Tags: ecommerce, python, datascience, shopping

To spot a fake Black Friday deal, ignore the "was" price and compare the sale price with what the item actually cost before the sale: the median of your own daily price checks over the last 30 days, and the lowest price in the last 90. If the sale price isn't below both, the discount is mostly marketing. That needs price history, so start recording at least 30 days before the sale.

*Last tested: December 30, 2026. The checker reproduced the sample output below, two live products were re-read and compared with their October prices, and the Which?, Amazon and 16 CFR 233.1 quotes were checked at the source.*

This guide shows what research has found about Black Friday "was" prices, defines the three numbers to compare, and gives a Python script that turns daily price snapshots into a verdict per product.

## What the research found

The most detailed public studies come from Which?, the UK consumer group. The newest one, published on 24 November 2026, used more than 250,000 daily prices on 756 home, tech and health products at eight retailers and covered the four weeks around Black Friday 2025 (14 November to 12 December), plus six months either side. It found:

- **22%** of offers hit their lowest price during those four weeks.
- **44%** only matched a price that was already available at another time.
- The share at their lowest price ranged from 6% (Richer Sounds) to 33% (Very); Amazon was at 27%.

([Which?: Only one in five deals on Black Friday at lowest price of the year](https://www.which.co.uk/policy-and-insight/article/only-one-in-five-deals-on-black-friday-at-lowest-price-of-the-year-which-finds-aap579s1D2Je).)

An earlier Which? press release, of 26 November 2024, analysed 227 deals on popular products from eight big home and tech retailers during the Black Friday fortnight of 2023 (20 November to 1 December), using price histories from an independent pricing provider. It found:

- **92%** of the deals were the same price or cheaper at other times of the year.
- For six in 10 deals, the higher "was" price had been in place less than half of the time.
- **14 "deals"** used a higher price that hadn't been charged once at that retailer in the previous 12 months.

([Which?: Nine in 10 Black Friday deals cheaper or same price at other times of the year](https://www.which.co.uk/policy-and-insight/article/nine-in-10-black-friday-deals-cheaper-or-same-price-at-other-times-of-the-year-which-finds-a4Z2J3u5lTI2).)

These are UK retailers and UK rules, and each study measured one season. I haven't found a US study with the same method, so treat it as a warning about how "was" prices work rather than a US statistic.

## What a "was" price actually is

There's no single definition, so check whose number you're looking at:

| Source | What the higher price means |
|---|---|
| Amazon "Typical" / "Was" price | "The median price paid on Amazon in the last 90 days", excluding prices paid during limited-time deals ([Amazon](https://www.aboutamazon.com/news/retail/how-amazon-offers-genuine-deals-to-customers)) |
| Amazon "List Price" | "A validated price customers can find on Amazon and at other retailers", also known as the MSRP (same page) |
| Other retailers | Their own reference price, often a list price or MSRP. Read the small print on the product page |
| The actor's `originalPrice` | The was-price the page shows, kept only when it's higher than `price`. It records the retailer's claim, not a verified history |

In the US, the FTC's Guides Against Deceptive Pricing (16 CFR 233.1) say a former price used in a comparison should be the "actual, bona fide price at which the article was offered to the public on a regular basis" for "a reasonably substantial period of time" ([16 CFR 233.1](https://www.law.cornell.edu/cfr/text/16/233.1)). That's background, not legal advice. As a shopper, the useful point is that you can run the same test yourself.

### A real example

On 2026-10-18 the actor's Google Shopping mode returned a Best Buy offer for the Sony WH-1000XM5 at $254.99, with a was-price of $398 and a "35% OFF" badge. The same row carried Google's own price insight for that product: "Typically $199–$300". In the same run, Sony's own listing showed a was-price of $400. On 2026-10-20 the same Best Buy listing was $269.99, still against $398, now "32% OFF".

The $398 is close to Sony's own $400 was-price, not to the range Google gave as typical. That's the gap this guide measures. The [Google Shopping comparison guide](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/) shows how to get those rows.

### Two was-prices, ten weeks apart

On December 30, 2026 I re-read two products I had recorded on October 20 (one from the store's product JSON, one from its page) and compared the was-price each one shows with the price I had written down myself:

| Product | October 20, 2026 | December 30, 2026 | What the record says |
|---|---|---|---|
| Skullcandy Crusher 540 Active, Coal | $209.99, no was-price | $99.99, was $209.99 | The was-price matches the October price, so the 52% cut is real against that reading |
| LEGO Botanicals Daisies 11508 at Walmart | $9.89, was $14.99 | $9.89, was $14.99 | Same price and same was-price ten weeks later, so the 34% "discount" is just the current price |

Two readings are not a full history, and the price may have moved in between. But one dated reading was already enough to tell these two apart, and the was-price alone was not.

## Three numbers to compare

For each product, on the sale day:

| Number | How to compute it | What it tells you |
|---|---|---|
| **Claimed discount** | (was price − sale price) ÷ was price | What the retailer says |
| **Real discount** | (30-day median − sale price) ÷ 30-day median | How much below its normal recent price |
| **90-day low** | The lowest daily price in the 90 days before | Whether it's been this cheap, or cheaper, recently |

Use the median rather than the mean, because one short flash sale would drag a mean down. Use the 90-day low as a second check, because a median can be gamed: if a price is raised three weeks before Black Friday, the 30-day median rises with it, and a "discount" back to the old price looks real. Which?'s finding that "was" prices were often in place less than half the time is this pattern.

## Collect the history

You need one price per product per day from at least 30 days before the sale. For Black Friday on November 26, 2027, that means starting by October 27. The [Black Friday price tracker guide](https://datatooly.xyz/guides/black-friday-price-tracker/) sets up a daily scheduled run and exports every run to `price_history.csv` with these columns:

```text
scrapedAt,site,url,name,price,originalPrice,currency,inStock,seller,changeType,previousPrice
```

If you ran with `onlyChanges`, the file only has rows for days when something changed. That's fine: a missing day means "same as last time", and the script carries the last price forward.

## The checker

```python
import csv
import sys
from collections import defaultdict
from datetime import date, datetime, timedelta
from statistics import median

HISTORY, SALE_DAY = sys.argv[1], date.fromisoformat(sys.argv[2])

def num(x):
    return float(x) if x not in ("", None) else None

# Group snapshot rows by product URL, oldest first.
rows = defaultdict(list)
for r in csv.DictReader(open(HISTORY, encoding="utf-8")):
    r["day"] = datetime.fromisoformat(r["scrapedAt"].replace("Z", "+00:00")).date()
    rows[r["url"]].append(r)

def daily_prices(snaps, start, end):
    """One price per day. With onlyChanges, a missing day means 'unchanged',
    so carry the last known price forward."""
    snaps = sorted(snaps, key=lambda r: r["scrapedAt"])
    out, last, i, d = {}, None, 0, start
    while d <= end:
        while i < len(snaps) and snaps[i]["day"] <= d:
            last = num(snaps[i]["price"]) or last
            i += 1
        if last is not None:
            out[d] = last
        d += timedelta(days=1)
    return out

print(f"{'product':<16}{'sale':>8}{'was':>8}{'claimed':>9}{'30d med':>9}{'90d min':>9}{'real':>7}  verdict")
for url, snaps in rows.items():
    first = min(r["day"] for r in snaps)
    series = daily_prices(snaps, first, SALE_DAY)
    sale = series.get(SALE_DAY)
    if sale is None:
        continue
    before = {d: p for d, p in series.items() if d < SALE_DAY}
    last30 = [p for d, p in before.items() if d >= SALE_DAY - timedelta(days=30)]
    last90 = [p for d, p in before.items() if d >= SALE_DAY - timedelta(days=90)]
    if len(last30) < 21:
        print(f"{snaps[0]['name'][:15]:<16} not enough history ({len(last30)} days)")
        continue
    was = next((num(r["originalPrice"]) for r in reversed(snaps) if r["day"] <= SALE_DAY and num(r["originalPrice"])), None)
    claimed = (was - sale) / was * 100 if was else 0.0
    med30, min90 = median(last30), min(last90)
    real = (med30 - sale) / med30 * 100
    if sale > min90:
        verdict = f"not the low: was {min90:.2f} within 90 days"
    elif claimed - real > 15:
        verdict = "inflated 'was' price"
    elif real >= 10:
        verdict = "real discount"
    else:
        verdict = "normal price"
    print(f"{snaps[0]['name'][:15]:<16}{sale:>8.2f}{(was or 0):>8.2f}{claimed:>8.0f}%{med30:>9.2f}{min90:>9.2f}{real:>6.0f}%  {verdict}")
```

Run it as `python real_discount.py price_history.csv 2026-11-27`, with your own sale day as the last argument. To show all three outcomes, here it is on a small made-up history (the products and prices are invented, the file format is the real export format):

```text
scrapedAt,site,url,name,price,originalPrice,currency,inStock,seller,changeType,previousPrice
2026-09-25T11:00:00Z,amazon-us,https://example.com/headphones-a,Headphones A,248.00,349.99,USD,True,,new,
2026-11-09T11:00:00Z,amazon-us,https://example.com/headphones-a,Headphones A,299.99,349.99,USD,True,,price-up,248.00
2026-11-27T11:00:00Z,amazon-us,https://example.com/headphones-a,Headphones A,249.99,349.99,USD,True,,price-down,299.99
2026-09-25T11:00:00Z,walmart-us,https://example.com/blender-b,Blender B,89.99,,USD,True,,new,
2026-11-27T11:00:00Z,walmart-us,https://example.com/blender-b,Blender B,59.99,89.99,USD,True,,price-down,89.99
2026-09-25T11:00:00Z,target,https://example.com/lego-c,Building Set C,129.00,199.00,USD,True,,new,
2026-10-20T11:00:00Z,target,https://example.com/lego-c,Building Set C,124.00,199.00,USD,True,,price-down,129.00
2026-11-27T11:00:00Z,target,https://example.com/lego-c,Building Set C,119.00,199.00,USD,True,,price-down,124.00
```

```text
product             sale     was  claimed  30d med  90d min   real  verdict
Headphones A      249.99  349.99      29%   299.99   248.00    17%  not the low: was 248.00 within 90 days
Blender B          59.99   89.99      33%    89.99    89.99    33%  real discount
Building Set C    119.00  199.00      40%   124.00   124.00     4%  inflated 'was' price
```

- **Headphones A** is the pre-sale hike. Against its 30-day median it looks 17% off, but it sold for $248 in October, less than the "deal". Only the 90-day low catches this.
- **Blender B** is a real deal: no was-price before the sale, and the sale price is a third below every recent price.
- **Building Set C** claims 40% off a $199 was-price it never sold at during the history. The real discount is 4%.

I also ran it on our real three-day test history with today's date as the sale day. It printed `not enough history (2 days)` for every product, which is what you'll see if you start tracking a week before Black Friday.

The thresholds (a 15-point gap between claimed and real, 10% for a real discount, 21 days of data out of 30) are starting points. Adjust them for your category.

## Where the numbers mislead

- **Coupons and checkout discounts.** `price` is the price on the page. Clip-on coupons, Subscribe & Save and cart discounts may not be in it. Google Shopping's Sellers mode has a separate `coupon` field for offers that show one.
- **A different seller.** On Amazon, the price can move because the featured offer moved to another seller. Keep the `seller` column and compare like with like.
- **Pack sizes and variants.** If a listing switches from a 2-pack to a 3-pack, compare `unitPrice`. If you care about one colour or size, track its entry in `variants[]` rather than the default price.
- **Out-of-stock days.** A price shown while `inStock` is false isn't a price anyone paid. Filter those rows out before the median if your category goes out of stock often.
- **Member-only prices.** The scraper sees what a signed-out visitor sees. A Prime-exclusive or Walmart+ price may be lower than the one recorded.

## When you don't have history

If you only start looking on the day, two quick checks help. On Amazon, the "Was" price is, by Amazon's definition, already a 90-day median of what customers paid, so it's a more meaningful anchor than a bare List Price. Amazon also says its shopping assistant, Alexa for Shopping, can show up to 365 days of price history on product pages ([Amazon, 2026](https://www.aboutamazon.com/news/retail/when-is-amazon-black-friday-faq)). On Google Shopping, the product page can show a typical price range, and the actor's Products and Sellers modes return it as `priceInsight`. Neither replaces your own history: they're someone else's summary of it.

For tracking Amazon prices over long periods, see [Amazon price history without Keepa](https://datatooly.xyz/guides/amazon-price-history-without-keepa/). For when prices usually fall across the season, see the [Thanksgiving to Cyber Monday price timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/), and for the full year of sales, the [holiday sales calendar](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/). The free [e-commerce price tracker](https://datatooly.xyz/ecommerce-price-tracker/) page builds the tracking input.

*Disclosure: I built the actor and this site. The checker works on any CSV with these columns, whatever collected it.*

Sources: [Which?, 24 Nov 2026](https://www.which.co.uk/policy-and-insight/article/only-one-in-five-deals-on-black-friday-at-lowest-price-of-the-year-which-finds-aap579s1D2Je), [Which?, 26 Nov 2024](https://www.which.co.uk/policy-and-insight/article/nine-in-10-black-friday-deals-cheaper-or-same-price-at-other-times-of-the-year-which-finds-a4Z2J3u5lTI2), [Amazon: How Amazon offers genuine deals to customers](https://www.aboutamazon.com/news/retail/how-amazon-offers-genuine-deals-to-customers), [16 CFR 233.1 (Cornell LII)](https://www.law.cornell.edu/cfr/text/16/233.1), [E-commerce Product Scraper Pro](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu).

## Quick answers

### Are Black Friday deals real?

Some are, many aren't as big as they look. Which? (UK) followed 756 products and found that only 22% of offers hit their lowest price of the year in the four weeks around Black Friday 2025. The only reliable test is the item's own recent price history.

### What does the was price on Amazon mean?

Amazon says its "Typical" or "Was" price is the median price paid on Amazon in the last 90 days, excluding prices paid during limited-time deals. Its List Price is a validated price, also known as the MSRP. Other retailers use their own definitions.

### How many days of price history do I need to judge a Black Friday deal?

At least 30 days for a median, and 90 days to catch a price that was raised a few weeks before the sale. For Black Friday on November 26, 2027, a 30-day baseline has to start by October 27.

### Is it illegal to show a fake was price in the US?

This isn't legal advice. The FTC's Guides Against Deceptive Pricing (16 CFR 233.1) say a former price used in a comparison should be the actual, bona fide price at which the item was offered to the public on a regular basis for a reasonably substantial period of time. Ask a lawyer about a specific case.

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
- [Apify E-commerce Scraping Tool Alternative: Same Input](https://datatooly.xyz/guides/switch-from-apify-ecommerce-scraping-tool/)
- [When Do Black Friday Prices Drop? The 2026 Timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/)
- [Walmart and Target Price Scraper: Search and Product Pages](https://datatooly.xyz/guides/walmart-target-price-scraper/)
- [Shopify products.json Pagination: 250 Limit and the 25,000 Cap](https://datatooly.xyz/guides/shopify-products-json-pagination/)
- [AI Share of Voice: Measure It in ChatGPT and Perplexity](https://datatooly.xyz/guides/ai-share-of-voice-chatgpt-perplexity/)
