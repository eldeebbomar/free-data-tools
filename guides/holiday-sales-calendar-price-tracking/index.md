# Retail Sales Calendar 2026-2027: When to Track Prices

> Every major sale from 11.11 to Prime Big Deal Days, Nov 2026 to Oct 2027, for the US, UK and Gulf, with when to start a price baseline and how often to check.

- URL: https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-10-20
- Updated: 2026-12-30
- Free tool: [E-commerce price tracker — scrape product prices, stock and variants](https://datatooly.xyz/ecommerce-price-tracker/)
- Tags: ecommerce, python, webscraping, datascience

The next big sales are Ramadan (expected to start around 8 February 2027, with sales from mid-January), Presidents' Day (15 February), Memorial Day (31 May), Prime Day (2027 date not announced), Labor Day (6 September), Prime Big Deal Days in October, 11.11, Black Friday (26 November 2027) and Cyber Monday (29 November). To judge a sale price, start recording prices 4-6 weeks before each event and check hourly to daily during it.

*Last tested: December 30, 2026. Both scripts were run and produced the output below, and the retailer, postal, bank-holiday and tax-holiday dates were re-read at the linked sources.*

This page is the reference table for the sales guides on this site. Each event below has its date (exact when a calendar rule fixes it, otherwise "typically" plus how it gets announced), how early to start a baseline, how often to check during the event, and a link to the guide or the section of this page that covers it in detail. The November and December 2026 events are over, so their rows show what actually happened; the 2027 dates are computed in the script at the end.

## Why a calendar matters for price tracking

A sale price means nothing without the price before the sale. If a retailer raises a product from 49.99 to 59.99 in October and "cuts" it to 49.99 on Black Friday, the banner says 17% off and the real change is zero. The only defence is your own record of what the product cost in the weeks before: a **baseline**. The calendar tells you when each baseline has to start, and when to switch from weekly to hourly checks.

Three rules apply to every event:

1. **Baseline: at least four data points before the event.** Weekly is enough. A 30-day median of those prices is a robust reference (one odd day doesn't move it).
2. **Event window: check more often, but only while it matters.** Hourly during short, deal-drop events (Prime Day, Cyber Monday). Daily during long ones (Ramadan, the January sales).
3. **Keep going one week after.** Post-sale rebounds tell you whether the "deal" was a real cut or a dip in a rising price.

## The calendar: November 2026 to October 2027

Dates marked **rule** follow a fixed calendar rule. Dates marked **typically** are set by retailers each year; the column says how and when they are usually announced. "Baseline" is when to start weekly price records.

### November and December 2026

| Event | Region | Date | Date status | Baseline from | During the event | Guide |
|---|---|---|---|---|---|---|
| 11.11 / Singles' Day | China-origin; big in the Gulf | Wed 11 Nov 2026 | rule (11/11). In 2026, Noon's 11.11 sale ran 5-13 Nov and Amazon UAE's 5-12 Nov | mid-Oct | every 6 h, 5-13 Nov | [White Friday and 11.11 (Gulf)](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#11-11-white-friday-and-yellow-friday-in-the-gulf) |
| Thanksgiving | US | Thu 26 Nov 2026 | rule: 4th Thursday of November | — | hourly from here | [Price-drop timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/) |
| Black Friday | US, UK, global | Fri 27 Nov 2026 | rule: day after Thanksgiving. Retailers start earlier: in 2026 Walmart on 12 Nov, Amazon US and UK on 19 Nov, Target on 22 Nov | mid-Oct | hourly, 19-30 Nov | [Black Friday price tracker](https://datatooly.xyz/guides/black-friday-price-tracker/) |
| White Friday / Yellow Friday | UAE, Saudi Arabia | 19-30 Nov 2026 | typically: the Gulf's name for the Black Friday period. Noon's Yellow Friday and Amazon UAE's White Friday both ran 19-30 Nov in 2026; Noon's ran 20-30 Nov in 2025 | mid-Oct | every 6 h, 19-30 Nov | [White Friday (Gulf)](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#11-11-white-friday-and-yellow-friday-in-the-gulf) |
| Small Business Saturday | US | Sat 28 Nov 2026 | rule: Saturday after Thanksgiving | — | daily | — |
| Cyber Monday | US, UK | Mon 30 Nov 2026 | rule: Monday after Thanksgiving | — | hourly | [Cyber Monday tracker](https://datatooly.xyz/guides/cyber-monday-deal-tracker/) |
| Dubai Shopping Festival | UAE | 4 Dec 2026 - 17 Jan 2027 | announced 14 Oct 2026 (32nd edition) | mid-Nov | daily | [Gulf guide](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#11-11-white-friday-and-yellow-friday-in-the-gulf) |
| Green Monday | US | Mon 14 Dec 2026 | rule: last Monday with at least 10 days before Christmas (comScore's definition of a term coined at eBay's Shopping.com) | — | daily | [Christmas price tracker](https://datatooly.xyz/guides/christmas-price-tracker/) |
| USPS last recommended send-by dates | US | Ground Advantage Thu 17 Dec, Priority Mail Fri 18 Dec, Priority Mail Express Sat 19 Dec | published by USPS for 2026 (contiguous US) | — | — | [Christmas price tracker](https://datatooly.xyz/guides/christmas-price-tracker/) |
| Super Saturday | US | Sat 19 Dec 2026 | rule: last Saturday before Christmas | — | daily | [Christmas price tracker](https://datatooly.xyz/guides/christmas-price-tracker/) |
| Christmas Day | US, UK | Fri 25 Dec 2026 | rule | Nov 1 | daily in December | [Christmas price tracker](https://datatooly.xyz/guides/christmas-price-tracker/) |
| Boxing Day | UK | Sat 26 Dec 2026 (bank holiday moves to Mon 28 Dec) | rule; substitute day per GOV.UK | Black Friday week | daily from ~20 Dec | [Boxing Day tracker (UK)](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/) |
| After-Christmas / January sales | US, UK | 24 Dec 2026 to 31 Jan 2027 at John Lewis | typically; each retailer sets its own dates. John Lewis opened its winter sale online at 8am on 24 Dec | Black Friday week | daily | [Boxing Day tracker (UK)](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/) |

### November and December 2027

These are the fixed-rule dates only. No retailer has announced its 2027 event windows.

| Event | Date |
|---|---|
| 11.11 / Singles' Day | Thu 11 Nov 2027 |
| Thanksgiving | Thu 25 Nov 2027 |
| Black Friday | Fri 26 Nov 2027 |
| Small Business Saturday | Sat 27 Nov 2027 |
| Cyber Monday | Mon 29 Nov 2027 |
| Green Monday | Mon 13 Dec 2027 |
| Super Saturday | Sat 18 Dec 2027 |
| Christmas Day | Sat 25 Dec 2027 (UK substitute bank holiday Mon 27 Dec) |
| Boxing Day | Sun 26 Dec 2027 (UK substitute bank holiday Tue 28 Dec) |

### January to October 2027

| Event | Region | Date | Date status | Baseline from | During the event | Guide |
|---|---|---|---|---|---|---|
| Ramadan | Gulf, MENA | starts about Mon 8 Feb 2027 | **approximate**: astronomical estimate (UAE Astronomy Centre, Umm al-Qura); confirmed by moon sighting the evening before. Retailer "Ramadan sales" start earlier: Amazon UAE's 2026 sale ran 27 Jan - 14 Feb, ending before Ramadan began (18-19 Feb 2026) | late Dec | daily from mid-Jan; twice daily in the last 10 nights | [Ramadan and Eid tracking](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#ramadan-and-eid) |
| Presidents' Day | US | Mon 15 Feb 2027 | rule: 3rd Monday of February | late Jan | daily for the weekend | — |
| Eid al-Fitr | Gulf, MENA | Tue 9 or Wed 10 Mar 2027 | **approximate**: 9 Mar if Ramadan has 29 days, 10 Mar if 30 | (Ramadan baseline) | daily | [Ramadan and Eid tracking](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#ramadan-and-eid) |
| Memorial Day | US | Mon 31 May 2027 | rule: last Monday of May | early May | daily for the weekend | — |
| Prime Day | Amazon (26 countries in 2026, most of them in June, incl. US, UK, DE, UAE, Saudi Arabia) | not announced | typically mid-year: 8-11 Jul in 2025, moved to 23-26 Jun in 2026. Amazon first announced the 2026 event on 29 Apr | 4 weeks before the announced date | hourly | [Prime Day price tracker](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#prime-day-and-prime-big-deal-days) |
| Back-to-school | US, UK | July to September | typically. US state sales-tax holidays cluster in early August (2026: 10 Jul to 22 Aug; Texas has set 6-8 Aug 2027) | late June | weekly, daily around tax holidays | [Back-to-school tracker](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#back-to-school-and-sales-tax-holidays) |
| Labor Day | US | Mon 6 Sep 2027 | rule: 1st Monday of September | mid-Aug | daily for the weekend | [Back-to-school tracker](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#back-to-school-and-sales-tax-holidays) |
| Prime Big Deal Days | Amazon | typically early-to-mid October | 6-7 Oct in 2026, 7-8 Oct in 2025 | early Sep | hourly | [Prime Day price tracker](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/#prime-day-and-prime-big-deal-days) |

## How far ahead to start, event by event

The baseline lead in the table follows from two things: how many weekly data points you need (four is the minimum for a meaningful median), and how early retailers start moving prices.

- **Black Friday, White Friday, 11.11: 4-6 weeks.** "Early deals" start a week or more before the day: in 2026 Walmart's first Black Friday event opened on 12 November, 15 days ahead. For 2027, start by mid-October.
- **Christmas: from 1 November.** December prices compete with shipping deadlines, so the useful question is "is this low enough to buy before the cut-off?", which needs a November reference.
- **Boxing Day and January sales: from Black Friday week.** The most useful comparison for a UK Boxing Day price is the same item's Black Friday price.
- **Ramadan: 4-6 weeks before the pre-Ramadan sales, not before Ramadan itself.** In 2026, Amazon UAE's Ramadan Sale ran from 27 January to 14 February and ended before the month began. If 2027 follows that pattern, sales start around mid-January, so start the baseline in late December 2026 at the latest.
- **Prime Day: 4 weeks before the announced date.** Amazon has moved the event (July in 2025, June in 2026), so key the start off the announcement, not last year's date.
- **US long weekends (Presidents' Day, Memorial Day, Labor Day): 2-3 weeks.**

## Event notes: Gulf sales, Ramadan, Prime Day and back-to-school

Four events need more than a date. Each note covers the window, what to record and one thing that commonly goes wrong.

### 11.11, White Friday and Yellow Friday in the Gulf

The Gulf's November season has three names. 11.11 is Singles' Day: in 2026 noon's sale ran 5-13 November (in 2025 it opened on the evening of 7 November) and Amazon UAE's 5-12 November. Yellow Friday is noon's own late-November sale, named after its brand colour, and ran 19-30 November in 2026. White Friday is the regional name for Black Friday, used by Amazon UAE and others; Amazon UAE's also ran 19-30 November in 2026. Its anchor is the Friday after US Thanksgiving, which is 26 November in 2027.

Track noon UAE (`noon.com/uae-en/`), Amazon UAE and Amazon Saudi Arabia by product URL, in AED or SAR, every 6 hours during each sale (`0 2,8,14,20 * * *` in UTC). To compare the two countries, convert at the dollar pegs: [3.6725 AED](https://en.wikipedia.org/wiki/United_Arab_Emirates_dirham) and [3.75 SAR](https://en.wikipedia.org/wiki/Saudi_riyal) per US dollar.

**Tip:** track product URLs, not search pages. Two runs of the same noon UAE search, 2 hours apart on 17 October 2026, returned 30 products each and only 11 appeared in both. Most of the "changes" on a search page are products coming and going.

### Ramadan and Eid

Ramadan 2027 is expected to start around Monday 8 February, with Eid al-Fitr on 9 or 10 March. Each country confirms the dates by moon sighting the evening before, and the month starts about 10-12 days earlier each year.

The sales run ahead of the month. In 2026 Ramadan began on 18 February in the UAE, but Amazon UAE's Ramadan sale ran 27 January to 14 February and noon's ended on 2 February. If 2027 follows that pattern, sales start around mid-January, so begin weekly records in late December and check daily from mid-January through Eid. Daily at 04:00 UTC is 08:00 in the UAE; in the last ten nights add an evening check (`0 4,16 * * *`).

**Tip:** your baseline overlaps other promotions, because the Dubai Shopping Festival runs 4 December 2026 to 17 January 2027. Keep recording for three weeks after Eid and use those prices as a second reference. If the "Ramadan price" is still there in late March, it wasn't a sale price.

### Prime Day and Prime Big Deal Days

Prime Day ran 8-11 July in 2025 and 23-26 June in 2026. Prime Big Deal Days ran 7-8 October in 2025 and 6-7 October in 2026. The 2027 dates aren't announced, so start the baseline when Amazon names the month, not from last year's date.

During both 2026 events Amazon released new deals three times a day, at 12 a.m., 8 a.m. and 1 p.m. Pacific time. Checking five minutes after each drop is `5 7,15,20 * * *` in UTC while daylight saving time applies. Record the price, was-price, seller and stock for a fixed list of ASINs, and compare the lowest event price with two numbers: your 30-day median and your lowest pre-event price. A real deal beats both.

**Tip:** know what you can't see. A scraper that isn't signed in records the public buy-box price. Prices shown only to signed-in Prime members, and "apply coupon" checkboxes, aren't in it, so confirm those by hand on the day.

### Back-to-school and sales-tax holidays

US back-to-school shopping runs from July to early September, and most state sales-tax holidays fall in early August. In 2026 they ran from 10 July (Mississippi) to 22 August (Connecticut), with many on 7-9 August, including Texas, Ohio, Missouri and South Carolina. Some states use a fixed rule: Iowa takes the first Friday and Saturday of August, Oklahoma the first Friday to Sunday. Caps are per item and vary: computers were exempt up to $1,500 in Florida, Tennessee and Missouri, but $500 in West Virginia. Texas has already published its next one: 6-8 August 2027, for most clothing, footwear, school supplies and backpacks under $100 ([Texas Comptroller](https://comptroller.texas.gov/taxes/publications/98-490/)). Check your own state's revenue department for the rest.

Record prices weekly from late June, then daily around your state's holiday.

**Tip:** compare the price including tax, not the shelf price. At an 8.25% rate, a $44.99 backpack in July costs $48.70, less than the same backpack at $49.99 on a tax-free weekend.

## Plan the windows in code

This script turns event windows into a schedule: when to start the weekly baseline, which cron expression to use during the event, and when to stop. The 2027 windows for 11.11, Black Friday week and the January sales are assumptions based on the 2026 retailer dates; adjust them when the 2027 announcements land.

```python
from datetime import date, timedelta

# event, assumed sale window (first day, last day), baseline lead in days, cadence inside the window
EVENTS = [
    ("Ramadan + Eid 2027 (approx.)",      date(2027, 1, 17),  date(2027, 3, 10),  28, "daily"),
    ("11.11 (Noon / Amazon.ae)",          date(2027, 11, 5),  date(2027, 11, 13), 28, "every 6 h"),
    ("Black Friday week to Cyber Monday", date(2027, 11, 18), date(2027, 11, 29), 35, "hourly"),
    ("Christmas run-up",                  date(2027, 12, 1),  date(2027, 12, 18), 30, "daily"),
    ("Boxing Day + January sales (UK)",   date(2027, 12, 24), date(2028, 1, 31),  30, "daily"),
]
CRON = {"hourly": "0 * * * *", "every 6 h": "0 */6 * * *", "daily": "0 7 * * *"}

for name, start, end, lead, cadence in EVENTS:
    baseline = start - timedelta(days=lead)
    stop = end + timedelta(days=7)  # one more week catches post-sale rebounds
    print(f"{name:<34} baseline {baseline} (weekly), {cadence:<9} {CRON[cadence]:<12} "
          f"{start}..{end}, stop {stop}")
```

Output (run 2026-12-30):

```text
Ramadan + Eid 2027 (approx.)       baseline 2026-12-20 (weekly), daily     0 7 * * *    2027-01-17..2027-03-10, stop 2027-03-17
11.11 (Noon / Amazon.ae)           baseline 2027-10-08 (weekly), every 6 h 0 */6 * * *  2027-11-05..2027-11-13, stop 2027-11-20
Black Friday week to Cyber Monday  baseline 2027-10-14 (weekly), hourly    0 * * * *    2027-11-18..2027-11-29, stop 2027-12-06
Christmas run-up                   baseline 2027-11-01 (weekly), daily     0 7 * * *    2027-12-01..2027-12-18, stop 2027-12-25
Boxing Day + January sales (UK)    baseline 2027-11-24 (weekly), daily     0 7 * * *    2027-12-24..2028-01-31, stop 2028-02-07
```

The cron expressions work as-is in an Apify schedule, in GitHub Actions or in crontab. Cron runs in UTC unless your scheduler lets you set a timezone (Apify schedules do), so pick a time when the store's own day has started.

The rule-based dates in the tables above come from this check, which prints 2026 and 2027 side by side and works for any year:

```python
from datetime import date, timedelta

def nth_weekday(year, month, weekday, n):
    """n-th weekday (Mon=0) of a month; n=-1 means the last one."""
    if n > 0:
        d = date(year, month, 1)
        d += timedelta((weekday - d.weekday()) % 7)
        return d + timedelta(weeks=n - 1)
    d = date(year, month + 1, 1) - timedelta(1) if month < 12 else date(year, 12, 31)
    return d - timedelta((d.weekday() - weekday) % 7)

MON, THU, SAT = 0, 3, 5

def events(year):
    thanksgiving = nth_weekday(year, 11, THU, 4)
    xmas = date(year, 12, 25)
    dec15 = date(year, 12, 15)          # 10 days before Christmas
    return {
        "Presidents' Day": nth_weekday(year, 2, MON, 3),
        "Memorial Day": nth_weekday(year, 5, MON, -1),
        "Labor Day": nth_weekday(year, 9, MON, 1),
        "Singles' Day / 11.11": date(year, 11, 11),
        "Thanksgiving (US)": thanksgiving,
        "Black Friday": thanksgiving + timedelta(1),
        "Small Business Saturday": thanksgiving + timedelta(2),
        "Cyber Monday": thanksgiving + timedelta(4),
        "Green Monday": dec15 - timedelta(dec15.weekday()),
        "Super Saturday (last before Christmas)": xmas - timedelta((xmas.weekday() - SAT) % 7 or 7),
        "Christmas Day": xmas,
        "Boxing Day": date(year, 12, 26),
    }

for name, d in events(2026).items():
    print(f"{name:<40}{d:%a %Y-%m-%d}   {events(2027)[name]:%a %Y-%m-%d}")
```

```text
Presidents' Day                         Mon 2026-02-16   Mon 2027-02-15
Memorial Day                            Mon 2026-05-25   Mon 2027-05-31
Labor Day                               Mon 2026-09-07   Mon 2027-09-06
Singles' Day / 11.11                    Wed 2026-11-11   Thu 2027-11-11
Thanksgiving (US)                       Thu 2026-11-26   Thu 2027-11-25
Black Friday                            Fri 2026-11-27   Fri 2027-11-26
Small Business Saturday                 Sat 2026-11-28   Sat 2027-11-27
Cyber Monday                            Mon 2026-11-30   Mon 2027-11-29
Green Monday                            Mon 2026-12-14   Mon 2027-12-13
Super Saturday (last before Christmas)  Sat 2026-12-19   Sat 2027-12-18
Christmas Day                           Fri 2026-12-25   Sat 2027-12-25
Boxing Day                              Sat 2026-12-26   Sun 2027-12-26
```

## What to record at each check

Whatever tool you use, each snapshot should hold the same fields so you can compare runs:

| Field | Why it matters for a sale |
|---|---|
| Product URL or ID (ASIN, SKU) | The join key between snapshots. Search pages reshuffle; product URLs don't. |
| Price and currency | The number you compare. Keep the ISO currency code: an Amazon page fetched from the wrong country can show a different currency. |
| The store's was-price | What the retailer claims the item cost. Compare it with your own baseline, not instead of it. |
| In stock | A deal on an out-of-stock item is not a deal. Stock-outs also tell you which gifts to buy early. |
| Timestamp | Hourly checks are useless if you don't know which hour each price belongs to. |

## Doing this at scale

For a handful of products, a spreadsheet and a weekly check by hand works. Past that, schedule a scraper. The [E-commerce Product Scraper Pro](https://apify.com/constructive_calm/ecommerce-product-scraper-pro?fpr=v77kxu) actor on Apify returns exactly those fields (`price`, `currency`, `originalPrice`, `inStock`, `scrapedAt`) and has a monitor mode that compares each run with the previous one and labels every product `price-down`, `price-up`, `back-in-stock`, `out-of-stock` or `unchanged`. Coverage differs by market, and the actor's README lists it per site:

- **US:** Amazon, Walmart and Target are supported; Best Buy, Home Depot, Lowe's, Costco and eBay are not.
- **UK:** John Lewis, Marks & Spencer, Waitrose and Aldi are supported; `amazon.co.uk` and the other grocers are best-effort; Argos, Next, Boots and AO are not supported.
- **Gulf:** Noon UAE and Amazon UAE / Saudi Arabia are best-effort, and all three delivered in our tests on 2026-10-20 (`amazon.sa` in Arabic or English). Noon Saudi Arabia is unsupported: Akamai blocked it on every route, so its inputs get a status row and aren't fetched.
- **Anywhere:** any Shopify or WooCommerce store is supported.

Pricing is pay per event. On the FREE tier a product row is $0.0048, an unchanged product in monitor mode is $0.0012 and each run has a $0.005 start fee (GOLD: $0.0008, $0.0002, $0.005). Residential traffic and browser renders cost extra on the sites that need them; the README has the full table. Apify's free plan gives $5 of usage every month, no credit card required. The actor itself has no free trial.

Worked example: a weekly baseline of 100 Walmart products for 6 weeks on the FREE tier is 6 × (100 × $0.0048 + $0.005) = 6 × $0.485 = **$2.91**.

To build the input without code, use the free [e-commerce price tracker query builder](https://datatooly.xyz/ecommerce-price-tracker/). It builds a ready-to-run input and shows a fixed example of the output shape, not live prices.

## Related guides

- [Black Friday price tracker](https://datatooly.xyz/guides/black-friday-price-tracker/) and [how to spot fake Black Friday discounts](https://datatooly.xyz/guides/spot-fake-black-friday-discounts/).
- [Christmas price tracker](https://datatooly.xyz/guides/christmas-price-tracker/) and [Boxing Day sales tracker (UK)](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/).
- [Amazon price scraper by ASIN](https://datatooly.xyz/guides/amazon-price-scraper-asin/) and [Walmart and Target price scraper](https://datatooly.xyz/guides/walmart-target-price-scraper/).
- [Price drop alerts by email or Slack](https://datatooly.xyz/guides/price-drop-alerts-email-slack/).

*Disclosure: I built the Apify actor and this site. The calendar and the scripts above work without either.*

Sources: [Amazon: Prime Day 2026 announcement (26 countries)](https://www.aboutamazon.com/news/retail/amazon-prime-day-june-2026), [Walmart: 2026 holiday events](https://corporate.walmart.com/news/2026/10/walmart-unwraps-three-major-holiday-shopping-events), [Amazon US: Black Friday FAQ (2026)](https://www.aboutamazon.com/news/retail/when-is-amazon-black-friday-faq), [Target: Black Friday 2026](https://corporate.target.com/press/release/2026/11/target-announces-black-friday-deals-and-giveaways-to-help-families-save-big-on-gifts-they-ll-love-to), [Khaleej Times: 11.11 sales 2026](https://www.khaleejtimes.com/business/1111-sale-begins-in-uae-90-discount-deals-from-dh1-and-savings-of-up-to-dh3000), [Khaleej Times: Amazon.ae White Friday 2026](https://www.khaleejtimes.com/business-technology-review/black-friday-and-beyond-uae-shoppers-are-spending-more-carefully-not-necessarily-less), [Tbreak: White Friday and Yellow Friday 2026](https://tbreak.com/black-friday-uae-2026/), [John Lewis: guide to the winter sale](https://www.johnlewis.com/content/lifestyle/guide-to-winter-sale), [Amazon: Prime Day 2026 dates](https://www.aboutamazon.com/news/retail/amazon-prime-day-2026-date), [Amazon: Prime Day 2025 (8-11 July)](https://aboutamazon.com/news/retail/amazon-prime-day-2025-date), [NBC News: October Prime Day 2026 (6-7 October)](https://nbcnews.com/select/shopping/october-prime-day-dates-2026-rcna597737), [Amazon UK: Black Friday 2026 (19-30 Nov)](https://www.aboutamazon.co.uk/news/retail/black-friday-everything-you-need-to-know), [Khaleej Times: 11.11 sales 2025](https://www.khaleejtimes.com/uae/1111-sale-dh1-deals-90-discounts-gifts), [Khaleej Times: Black, White, Yellow and Green Friday explained (2025)](https://www.khaleejtimes.com/uae/black-white-yellow-green-friday-sales-explainer), [TradeArabia: Dubai Shopping Festival 2026-27](https://tradearabia.com/News/487977/Dubai-Shopping-Festival-returns-for-32nd-edition-from-December-4-to-January-17), [USPS: 2026 holiday shipping dates](https://www.usps.com/holiday/holiday-shipping-dates.htm), [GOV.UK bank holidays](https://www.gov.uk/bank-holidays), [The National: expected Ramadan 2027 and Eid al-Fitr dates](https://www.thenationalnews.com/news/uae/2026/10/06/ramadan-2027-uae-dates-eid-al-fitr-holiday/), [Gulf News: UAE Ramadan 2026 sales](https://gulfnews.com/uae/ramadan/uae-ramadan-2026-sales-where-to-shop-for-bargains-1.500405590), [Gulf News: countries that began Ramadan 2026 on 18 February](https://gulfnews.com/uae/ramadan/ramadan-2026-these-countries-sighted-the-crescent-moon-today-1.500446556), [Federation of Tax Administrators: 2026 sales tax holidays](https://taxadmin.org/sales-tax-holidays/), [Wikipedia: Green Monday](https://en.wikipedia.org/wiki/Green_Monday).

## Quick answers

### How far ahead should I start tracking prices before a sale?

Four to six weeks for the big events (Black Friday, 11.11, White Friday, Ramadan), so you have at least four weekly prices to form a baseline. Two to three weeks is enough for one-day US holiday sales such as Presidents' Day or Labor Day.

### Which sales matter in which region?

In the US and UK: Black Friday week through Cyber Monday, Christmas and the after-Christmas or January sales, plus Amazon's Prime Day and Prime Big Deal Days. In the Gulf: 11.11, the White Friday / Yellow Friday period in late November, the Dubai Shopping Festival, and the pre-Ramadan and Eid sales.

### When is Black Friday 2026?

It was Friday 27 November 2026, the day after US Thanksgiving, with Cyber Monday on 30 November. In 2027, Black Friday is 26 November and Cyber Monday 29 November. Many retailers start Black Friday deals a week or more earlier; Amazon US and Amazon UK both ran their 2026 events from 19 to 30 November.

### Are sale dates the same every year?

Only the ones fixed by a calendar rule, such as Thanksgiving (fourth Thursday of November) or Boxing Day (26 December). Retailer events such as Prime Day, Noon's Yellow Friday and Amazon's White Friday are set by the retailer each year and can move: Prime Day ran 8-11 July in 2025 but 23-26 June in 2026.

## Related guides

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
- [Walmart and Target Price Scraper: Search and Product Pages](https://datatooly.xyz/guides/walmart-target-price-scraper/)
- [Shopify products.json Pagination: 250 Limit and the 25,000 Cap](https://datatooly.xyz/guides/shopify-products-json-pagination/)
- [AI Share of Voice: Measure It in ChatGPT and Perplexity](https://datatooly.xyz/guides/ai-share-of-voice-chatgpt-perplexity/)
