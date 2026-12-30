# How to Extract Saudi Arabia Property Data from 4 Listing Portals

> A practical guide to collecting Saudi Arabia property data from the major portals, including the REGA license trick that dedupes listings across platforms.

- URL: https://datatooly.xyz/guides/saudi-arabia-property-data/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-06-30
- Updated: 2026-12-30
- Free tool: [Saudi real-estate listings — search & export](https://datatooly.xyz/saudi-real-estate-search/)
- Run this exact query on Apify: [Scrape Riyadh apartments for sale on Bayut.sa](https://apify.com/constructive_calm/saudi-real-estate-scraper/examples/ksa-re-bayut-riyadh-apartments-sale?fpr=v77kxu)
- Another example on Apify: [Scrape Bayut, Wasalt and PropertyFinder.sa in one run (Aqar.fm part returns nothing)](https://apify.com/constructive_calm/saudi-real-estate-scraper/examples/ksa-re-all-platforms-saudi-sweep?fpr=v77kxu)
- Tags: webscraping, datascience, api, realestate

Saudi Arabia property listings are spread over four main portals: Bayut.sa, Wasalt.sa, Aqar.fm and PropertyFinder.sa. Read each portal's listing data, map it to one schema, then deduplicate on the REGA advertisement license number. Saudi rules require that number on property ads, so the same property carries it on every portal that shows it.

*Last tested: December 30, 2026. The script below read 49 listings from PropertyFinder.sa and Wasalt, 47 of them with a licence number, and 8 licence numbers appeared on both portals; Bayut and Aqar blocked plain requests.*

I have spent a fair amount of time poking at these portals, so the goal here is to give you the honest, verified mechanics — not a fantasy where everything is a tidy public REST API.

| Portal | Language | REGA license number on listings | Plain HTTP request on 30 December 2026 |
|---|---|---|---|
| Bayut.sa | English and Arabic | Usually shown | HTTP 503, "Security check" page |
| PropertyFinder.sa | English first | Shown on 25 of 25 listings tested | HTTP 200, full listing data with the default `requests` User-Agent; HTTP 202 and an empty body with a browser one |
| Wasalt.sa | English and Arabic | Shown on 22 of 24 listings tested | HTTP 200, full listing data with a browser User-Agent; HTTP 403 with the default `requests` one |
| Aqar.fm (`sa.aqar.fm`) | Arabic only | Varies; keep a fuzzy-match fallback | HTTP 403, Cloudflare challenge |

So two of the four, PropertyFinder.sa and Wasalt, can be read with a plain script today. Bayut and Aqar check visitors before they serve a page.

## The four portals that matter

For practical coverage of the Kingdom, four sites carry the bulk of supply:

- **Bayut.sa** — the dubizzle/Bayut group's Saudi portal, English + Arabic.
- **Wasalt.sa** — owned by the Public Investment Fund (PIF), strong on sale and off-plan inventory.
- **Aqar.fm** (`sa.aqar.fm`) — one of the highest-traffic portals in the Kingdom, Arabic-only, very deep on local supply.
- **PropertyFinder.sa** — the Saudi arm of Property Finder, English-first, strong agent coverage.

Each one carries the same core fields per listing: **price, area (m²), location, bedrooms/bathrooms, property type, listing purpose (sale / rent / off-plan), and the listing agent or brokerage.** That overlap is exactly what makes cross-portal joins both necessary and possible.

## How the listings are actually delivered

Here is the first thing worth internalizing: these are modern JavaScript front-ends, but **where a portal lets you in, you usually do not need to parse its HTML layout.**

Several of these portals are built as Next.js-style applications. When a Next.js page renders on the server, the framework [serializes the props](https://nextjs.org/docs/messages/large-page-data) used for rendering into an embedded JSON blob — the `__NEXT_DATA__` script tag — so React can hydrate on the client. The Next.js docs note that props passed to a server-rendered page [can be viewed on the client as part of the initial HTML](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-server-side-props). So when a listing page gets its data this way, that data is in the initial HTML response as structured JSON.

On PropertyFinder.sa and Wasalt, that means one plain HTTP GET and one JSON parse give you structured listings: price, area, beds, baths, city, district and licence number. The two sites treat the User-Agent header in opposite ways, as the table shows, so test each site on its own. Bayut and Aqar returned a block page from my home connection, so I can't show working code for them here.

## The REGA join key — the part most people miss

Saudi Arabia regulates real-estate advertising through the **Real Estate General Authority (REGA)**. Under the brokerage regulations, you cannot legally advertise a property without a **real-estate advertisement license**, and the license number plus its expiry must be displayed on the advertisement. REGA even runs a public [Advertisement License Inquiry](https://rega.gov.sa/en/) service so anyone can check a license number's status — active, expired, or cancelled.

The downstream consequence is the useful part. Because the *property* (via its brokerage contract) gets a REGA advertisement license, and that number must be shown on the ad, **the same property advertised on Bayut.sa and PropertyFinder.sa carries the same REGA license number on both.** That makes the REGA advertisement number an excellent **cross-portal join key** for deduplication — far more reliable than fuzzy-matching on price-and-address, which breaks the moment one agent rounds the price or writes "Al Malqa" instead of "Al-Malqa".

A few honest caveats:

- Not every portal exposes the number with equal prominence. Bayut, PropertyFinder and Wasalt tend to surface it cleanly (on Wasalt it is `propertyOwner.regaAdvLicNo`; on PropertyFinder it is `rera`, a misleading name); Aqar.fm is more variable, so treat REGA-on-Aqar as best-effort and keep a fuzzy fallback.
- A single brokerage contract with a "marketing" scope can cover an advertisement, so in rare cases one license maps to a small bundle rather than exactly one unit. Use it as a strong signal, not an infallible primary key.

## Runnable Python: listings and licence numbers from two portals

This script reads one search page from PropertyFinder.sa and one from Wasalt, maps both to the same columns and writes one CSV. It needs `requests`. Both portals keep their results under `props.pageProps.searchResult`: PropertyFinder in `listings`, Wasalt in `properties`. On both, `?page=2` returns the next page.

```python
import csv
import json
import re
import requests

# Wasalt answered 403 to requests' default User-Agent and 200 to a browser one.
# PropertyFinder.sa did the opposite, so send it no User-Agent of your own.
WASALT_HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                                "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"}

def search_page(url, page=1, headers=None):
    r = requests.get(url, params={"page": page}, headers=headers, timeout=60)
    r.raise_for_status()
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', r.text, re.S)
    if not m:
        raise RuntimeError(f"HTTP {r.status_code} without __NEXT_DATA__: blocked or the layout changed")
    return json.loads(m[1])["props"]["pageProps"]["searchResult"]

def propertyfinder(page=1):
    result = search_page("https://www.propertyfinder.sa/en/buy/properties-for-sale.html", page)
    rows = []
    for item in result["listings"]:
        if item.get("listing_type") != "property":
            continue
        p = item["property"]
        place = {x["type"]: x["name"] for x in p.get("location_tree") or []}
        rows.append({
            "portal": "propertyfinder",
            "source_id": p["id"],
            "rega_ad_license": p.get("rera"),  # named "rera", but it holds the REGA number
            "type": p.get("property_type"),
            "price_sar": (p.get("price") or {}).get("value"),
            "area_sqm": (p.get("size") or {}).get("value"),
            "beds": p.get("bedrooms"),
            "baths": p.get("bathrooms"),
            "city": place.get("CITY"),
            "district": place.get("DISTRICT"),
            "published": p.get("listed_date"),
        })
    return result["meta"]["total_count"], rows

def wasalt(page=1):
    result = search_page("https://wasalt.sa/en/sale/search", page, WASALT_HEADERS)
    rows = []
    for p in result["properties"]:
        # The list mixes listings (objects) with nested lists of project cards.
        if not isinstance(p, dict) or "propertyInfo" not in p:
            continue
        info = p["propertyInfo"]
        attrs = {a["key"]: a["value"] for a in p.get("attributes") or []}
        rows.append({
            "portal": "wasalt",
            "source_id": p["id"],
            "rega_ad_license": (p.get("propertyOwner") or {}).get("regaAdvLicNo"),
            "type": info.get("propertySubType"),
            "price_sar": info.get("salePrice"),
            "area_sqm": attrs.get("builtUpArea") or attrs.get("carpetArea"),
            "beds": attrs.get("noOfBedrooms"),
            "baths": attrs.get("noOfBathrooms"),
            "city": info.get("city"),
            "district": info.get("district") or info.get("zone"),
            "published": p.get("publishedAt"),
        })
    return result["count"], rows

if __name__ == "__main__":
    all_rows = []
    for portal in (propertyfinder, wasalt):
        total, rows = portal()
        licensed = sum(bool(r["rega_ad_license"]) for r in rows)
        print(f"{portal.__name__}: {total} listings in the search, {len(rows)} rows read, {licensed} with a REGA licence number")
        all_rows += rows
    with open("saudi_listings.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=all_rows[0].keys())
        w.writeheader()
        w.writerows(all_rows)
    print(len(all_rows), "rows -> saudi_listings.csv")

    seen_on = {}
    for r in all_rows:
        if r["rega_ad_license"]:
            seen_on.setdefault(r["rega_ad_license"], set()).add(r["portal"])
    print(sum(len(portals) > 1 for portals in seen_on.values()), "licence numbers appear on both portals")
```

Output on 30 December 2026:

```text
propertyfinder: 3208 listings in the search, 25 rows read, 25 with a REGA licence number
wasalt: 119285 listings in the search, 24 rows read, 22 with a REGA licence number
49 rows -> saudi_listings.csv
8 licence numbers appear on both portals
```

Those 8 matches show why the number is worth using. In every pair the price, area, bedrooms and bathrooms were identical, but the text wasn't always. For example:

| Licence number | Portal | Type | Price (SAR) | Area (m²) | District as written |
|---|---|---|---|---|---|
| 7201320511 | PropertyFinder.sa | Apartment | 733,000 | 160 | East Naseem |
| 7201320511 | Wasalt | Apartment | 733,000 | 160 | East An-Naseem |
| 7201320181 | PropertyFinder.sa | Full Floor | 990,000 | 196 | Al Munisiyah |
| 7201320181 | Wasalt | Floor | 990,000 | 196 | Al-Muanisiyah |

That is one page from each site, both of recent ads, so don't read 8 out of 49 as the overlap for the whole market.

Some rows are thin: one Wasalt farm listing had no price, area or licence number. The JSON also carries agent names and contact details. The script leaves them out, and you should too unless you have a lawful reason to process them.

## Merging portals on the licence number

Once you have rows from more than one source, whether scraped, exported or licensed, the merge step is short. Give every row the same three keys first (`portal`, `rega` and `price`; the CSV above calls the last two `rega_ad_license` and `price_sar`). This example runs in Node.js as it is:

```js
// Dedupe across portals using the REGA advertisement number.
function dedupeByRega(rows) {
  const byRega = new Map();
  const noKey = [];
  for (const r of rows) {
    if (!r.rega) {
      noKey.push(r); // fall back to fuzzy matching downstream
      continue;
    }
    const seen = byRega.get(r.rega);
    if (!seen) {
      byRega.set(r.rega, { ...r, seenOn: [r.portal] });
    } else {
      seen.seenOn.push(r.portal);
      // Keep the richest record; here we prefer a non-null price.
      if (seen.price == null && r.price != null) seen.price = r.price;
    }
  }
  return { merged: [...byRega.values()], unmatched: noKey };
}

// Made-up rows, to show the behaviour.
const { merged, unmatched } = dedupeByRega([
  { portal: "wasalt", rega: "7200000001", price: 590000 },
  { portal: "bayut", rega: "7200000001", price: null },
  { portal: "aqar", rega: "", price: 575000 },
]);
console.log(merged, `unmatched=${unmatched.length}`);
```

The first two rows merge into one with `seenOn: ["wasalt", "bayut"]`, and the row without a number goes to `unmatched` for fuzzy matching.

## Practical notes from the trenches

- **Be polite.** Throttle, and respect each site's terms. These portals will rate-limit aggressive clients, and Aqar.fm in particular reacts to bursty traffic.
- **Proxies matter for scale.** A home connection was enough for the script above. I didn't test it from a datacenter IP or at volume.
- **Normalize early.** Arabic district names have multiple romanizations — store the original Arabic string and a slugified key, and never join on the display name.
- **Treat REGA as a strong signal, not gospel.** Join on it first, then fuzzy-match the remainder on `(city, district, price-bucket, beds, areaSqm)`.

## If you'd rather not build the plumbing

I build data tools, so two honest plugs. To sketch a query — pick the platform, the listing type, and preview the output field shape before you write any code — I made a free query-builder at **[datatooly.xyz/saudi-real-estate-search](https://datatooly.xyz/saudi-real-estate-search/)**. It's a builder, not a live in-browser scraper, so it won't return listings itself.

When you want the data flowing, the **[Saudi Real Estate Scraper](https://apify.com/constructive_calm/saudi-real-estate-scraper?fpr=v77kxu)** on Apify handles the multi-portal fetch and the embedded-JSON parsing for you, and returns the REGA license number as its own field so you can run the dedup above — pay-as-you-go.

*Disclosure: I built both the query-builder and the Apify actor linked above.*

The takeaway, tool or no tool: in Saudi Arabia, the regulator handed you a free primary key. Use the REGA advertisement license number and your cross-portal dataset gets dramatically cleaner.

## Related guides

- [Price per sqm by Compound in New Cairo: Compute It with Python](https://datatooly.xyz/guides/new-cairo-price-per-sqm-by-compound-python/)
- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/)
- [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/)
- [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/)
- [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/)
