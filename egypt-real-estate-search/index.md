# Egypt real-estate listings — search & export

> Egypt property listings data is structured real-estate information: price in EGP, area, location, bedrooms, agent contact and amenities. Today the backing Apify actor gets its rows from Property Finder Egypt. Dubizzle Egypt can be added but often refuses cloud requests, and Aqarmap is no longer supported. This free query builder prepares the run input and previews the output; you then run it on the actor and export JSON or CSV.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Real Estate](https://datatooly.xyz/category/real-estate/)
- URL: https://datatooly.xyz/egypt-real-estate-search/
- Backing Apify actor: [egypt-real-estate-scraper](https://apify.com/constructive_calm/egypt-real-estate-scraper?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape apartments for sale in Cairo (Property Finder, Dubizzle when it answers)](https://apify.com/constructive_calm/egypt-real-estate-scraper/examples/egy-re-all-platforms-cairo-sale?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Price per sqm by Compound in New Cairo: Compute It with Python](https://datatooly.xyz/guides/new-cairo-price-per-sqm-by-compound-python/)

As of 22 December 2026: Aqarmap is retired, because its site forbids automated access, and Dubizzle often refuses requests from cloud servers. Property Finder is the source that delivers.

Pick a listing type and an area, and preview the Egyptian property listings the actor exports from Property Finder Egypt (Dubizzle is optional): price in EGP, area, bedrooms and location.

## Key takeaways

- This page is a query builder: it assembles your search config (platforms, listing type, location, max listings) and shows a fixed example of the output shape — it does not fetch live listings in your browser.
- Run the built query on the backing Apify actor (egypt-real-estate-scraper) to get the real listings, exportable as JSON or CSV.
- Source status in December 2026: Property Finder Egypt delivers, for sale or rent. Dubizzle Egypt (formerly OLX) often refuses requests from cloud servers, and nothing is charged when it does. Aqarmap is retired.
- Each listing row includes priceEGP, pricePerSqm, areaSqm, bedrooms/bathrooms, city/district/compound, GPS, amenities and agent/agency contact.
- The query builder is free; the backing actor is pay-as-you-go (per run plus per listing). Apify's platform-level free credits cover light starting usage — there is no separate actor-specific free allowance.
- Use it for price-per-sqm benchmarking, lead lists, market dashboards and compound-level comparisons across New Cairo, Sheikh Zayed, 6th October and the North Coast.

## How to use it

1. **Pick your platforms and listing type** — Choose Property Finder Egypt, which delivers today, and add Dubizzle Egypt if you want to try it. Then set listingType to sale or rent. Aqarmap is retired and returns no rows.
2. **Set location and result cap** — Enter a location such as New Cairo, Sheikh Zayed or Alexandria, and set maxListingsPerPlatform (actor default 25) to control how many listings the run pulls per platform.
3. **Preview the output shape** — Review the fixed example row to confirm the fields you'll receive — priceEGP, pricePerSqm, areaSqm, location hierarchy, amenities and agent/agency contact — before spending anything.
4. **Copy the query and run it live** — Copy the generated query config and run it on the backing Apify actor (egypt-real-estate-scraper). The page only builds the query; the actor fetches the real listings.
5. **Export the dataset** — When the run finishes, download the Apify dataset as CSV, Excel or JSON, or pull it via the Apify API to feed a spreadsheet, database or dashboard.

## Example output

Real output captured on December 22, 2026 from the egypt-real-estate-scraper actor. Your results will differ.

| title | priceEGP | city | areaSqm | bedrooms |
| --- | --- | --- | --- | --- |
| Apartment Fully finished and furnished | 9500000 | Cairo | 148 | 2 |
| Apartment View water features lowest price | 9350000 | Cairo | 168 | 3 |
| Al Masyaf Resale Chalet Lagoon View 2 Beds | 6200000 | North Coast | 110 | 2 |
| garden apt. + 10yrs installment in luxury compound | 3550000 | Cairo | 109 | 2 |
| Apartment for Sale in Noor City, 131 sqm, Model E | 6325950 | Cairo | 131 | 3 |

## Free: run this yourself

Property Finder Egypt shows these listings without an account, and its pages carry the listing data as JSON. The link opens your search there; the script prints price, size, bedrooms and location.

- [Open these listings on Property Finder Egypt](https://www.propertyfinder.eg/en/buy/properties-for-sale.html)

Python (pip install requests):

```python
import json, re, time, requests

URL = "https://www.propertyfinder.eg/en/buy/properties-for-sale.html"
PAGES = 5   # about 20 listings a page

rows = []
for page in range(1, PAGES + 1):
    html = requests.get(URL, params={"page": page} if page > 1 else None, timeout=60).text
    found = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
    if not found:
        raise SystemExit("No listing data in the page: blocked, or the layout changed")
    result = json.loads(found[1])["props"]["pageProps"]["searchResult"]
    rows += [x["property"] for x in result["listings"] if x.get("listing_type") == "property"]
    time.sleep(2)

for p in rows:
    price, size = p.get("price") or {}, p.get("size") or {}
    print(price.get("value"), "EGP |", size.get("value"), "sqm |", p.get("bedrooms"), "bed |", (p.get("location") or {}).get("full_name"))
print(len(rows), "listings of", result["meta"]["total_count"])
```

What this does not do. It covers Property Finder only and reads up to 5 pages, about 20 listings each. The site sometimes answers scripts with a bot check, and then the script stops and says so. It does not compare runs or remove duplicates.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "platforms": [
    "propertyfinder"
  ],
  "listingType": "sale",
  "maxListingsPerPlatform": 100
}
```

## Key facts

- As of December 2026 the actor's rows come from Property Finder Egypt. Dubizzle Egypt can be selected but often refuses requests from cloud servers, and Aqarmap is retired and no longer requested. (Source: [Egyptian Real Estate Scraper on Apify](https://apify.com/constructive_calm/egypt-real-estate-scraper?fpr=v77kxu))
- Property Finder Egypt rows carry GPS coordinates, agent phone and description without an extra page visit. (Source: [Egyptian Real Estate Scraper on Apify](https://apify.com/constructive_calm/egypt-real-estate-scraper?fpr=v77kxu))
- The backing Apify actor is pay-as-you-go: $0.01 per GB of run memory at start ($0.02 at the default 2 GB), $0.005 per listing extracted, and a one-time $0.03 per run when the AI vision fallback delivers listings, so 100 listings total is about $0.52. (Source: [Egyptian Real Estate Scraper on Apify](https://apify.com/constructive_calm/egypt-real-estate-scraper?fpr=v77kxu))

## FAQ

### What is Egypt property listings data?

Egypt property listings data is the structured record behind each for-sale or for-rent advert on portals like Property Finder Egypt and Dubizzle Egypt. A single row typically holds the price in EGP, area in square metres, derived price per sqm, bedrooms and bathrooms, the city/district/compound location, GPS coordinates, amenities, and the agent or agency contact. Collected at scale it powers price benchmarking, lead generation and market analysis.

### Does this tool return live Egypt property listings in my browser?

No. This page is a query builder. It assembles your search configuration — platforms, listing type, location and max listings per platform — and shows a fixed example of the output shape so you know what fields to expect. The Egyptian portals are anti-bot protected and not open to in-browser fetching, so you copy the built query and run it on the backing Apify actor, which returns the actual live listings.

### Which platforms and data sources does it cover?

Property Finder Egypt is the source that delivers today, with GPS coordinates, agent phone and description on its rows. Dubizzle Egypt, formerly OLX, can be selected, but it often refuses requests from cloud servers; when that happens the run says so and charges nothing for it. Aqarmap is retired: its site tells automated visitors that data collection breaks its terms, so the actor no longer requests it.

### What fields are in each listing row?

Each row includes sourcePlatform, title, priceEGP, pricePerSqm, areaSqm, bedrooms, bathrooms, city, district, compound, latitude, longitude, amenities, sellerName, agencyName, brokerLicense, downPayment, installmentYears, isVerified, listingDate and an extractionConfidence quality flag. Turning on full-detail enrichment can add the agent phone number (Property Finder phones are included without enrichment). The exact fields present per row depend on what each portal exposes for that listing.

### How do I export the data to CSV or Excel?

Build your query here to confirm the platforms, listing type and location, then run it on the Apify actor. The actor writes results to an Apify dataset, which you can download as JSON, CSV, Excel (XLSX), XML or HTML, or pull programmatically through the Apify API. CSV and Excel are the common choices for spreadsheet analysis; JSON is best for feeding a database or dashboard.

### Is this tool free?

The query builder on this page is free to use. The backing Apify actor is pay-as-you-go: $0.01 per GB of run memory at start ($0.02 at the default 2 GB), $0.005 per listing extracted, and a one-time $0.03 per run only when the AI vision fallback delivers listings. There is no separate actor-specific free tier, but Apify's platform-level free credits cover light starting usage. As a rough guide, 100 listings total is about $0.52 at the default memory. Check the actor's Store page for current pricing before a large run.

### Is scraping Egyptian real-estate listings legal?

Collecting publicly visible listing data is generally permitted in most jurisdictions, but you remain responsible for compliance. Respect each portal's terms of service and robots.txt, avoid bypassing logins or paywalls, and treat agent contact details as personal data under privacy rules such as GDPR — use them lawfully and only for legitimate purposes. This page is informational, not legal advice; consult counsel for your specific use case.

### What can I use Egypt property listings data for?

Common uses are price-per-sqm benchmarking across compounds and districts, building broker or developer lead lists, tracking new supply and price changes over time, populating a property portal or CRM, and market-research dashboards. Because rows carry GPS and compound names, you can compare like-for-like across New Cairo's Fifth Settlement, Sheikh Zayed, 6th October, the New Administrative Capital and North Coast resorts.

### How fresh and accurate is the data?

The actor pulls listings live from each portal at the moment you run it, so freshness matches what is publicly posted that day. Each row carries an extractionConfidence flag and an isVerified field reflecting the platform's own verification status. Prices and availability change frequently in the Egyptian market — re-run the query to refresh, and treat any single listing's price as the advertised ask, not a transacted value.

### How many listings can I pull in one run?

You set maxListingsPerPlatform in the query — the actor defaults to 25 as a quick sample that keeps runs under about five minutes. The backing actor supports much larger pulls (up to 5,000 per platform), so you can start small to preview the shape and confirm fields, then raise the cap for a full market export. Larger runs cost more under the pay-as-you-go model, so size the cap to your actual need.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Saudi real-estate data](https://datatooly.xyz/saudi-real-estate-search/)
- [Gulf used-car listings](https://datatooly.xyz/gulf-used-car-search/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
