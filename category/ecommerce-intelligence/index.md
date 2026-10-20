# E-commerce intelligence tools

> This category has one live tool and one query builder. The Shopify tool reads a store's public /products.json endpoint live in your browser, so the titles, variants, prices and stock you see are the store's real current catalog; stores behind a web application firewall return an error instead of fake results. The price tracker is a query builder for products on Amazon, Walmart, Target, John Lewis and any Shopify store: it builds a ready-to-run input and shows a fixed example of the output. Run daily on its Apify actor, it records price, stock and variant changes, so you can check whether a Black Friday or Cyber Monday price is really below the usual one.

- URL: https://datatooly.xyz/category/ecommerce-intelligence/
- Tools: 2 (1 live, 1 query builder)
- Updated: 2026-10-20

## Tools

- [See any Shopify store's products — live, free, no app](https://datatooly.xyz/shopify-store-products/) (live tool): Free live tool: enter a Shopify domain and read its public /products.json in your browser — real titles, vendors, variants, prices, stock. No app, no key.
- [E-commerce price tracker — scrape product prices, stock and variants](https://datatooly.xyz/ecommerce-price-tracker/) (query builder): Free price tracker builder: paste Amazon, Walmart, Target or Shopify product URLs, preview price, was-price, stock and variants, then track drops daily on Apify.

## Guides

- [Amazon Price History Without Keepa: Build Your Own](https://datatooly.xyz/guides/amazon-price-history-without-keepa/): See Amazon price history with Keepa or camelcamelcamel, or build your own: scheduled scrapes appended to SQLite, daily min and median, and a chart. Tested code.
- [Amazon Price Scraper: Prices by ASIN on Any Marketplace](https://datatooly.xyz/guides/amazon-price-scraper-asin/): Scrape Amazon prices by ASIN on amazon.com, .co.uk and .de: the URL pattern, the fields you get, residential cost math and the 'cannot be dispatched' trap.
- [Back in Stock Alert Scraper: Products, Sizes, Colours](https://datatooly.xyz/guides/back-in-stock-alert-scraper/): Build back in stock alerts with a scraper: the stock fields to read, size and colour restocks from variants, null vs out of stock, check cadence, and cost.
- [Back to School Price Tracker: Tax Holidays & Laptops](https://datatooly.xyz/guides/back-to-school-price-tracker/): Track back-to-school prices on Target, Walmart, Amazon and UK retailers from July, and time purchases around state sales-tax holidays (2026 dates listed).
- [Compare Black Friday Prices Across Stores (Google Shopping)](https://datatooly.xyz/guides/black-friday-google-shopping-price-comparison/): Compare Black Friday prices across stores with Google Shopping: every seller's offer for one product, condition and shipping, automated per keyword.
- [Black Friday Price Tracker: Watch 2026 Prices Daily](https://datatooly.xyz/guides/black-friday-price-tracker/): Build a Black Friday 2026 price tracker for Amazon, Walmart and Target: a product watchlist, an October baseline, a schedule to Cyber Monday, and export.
- [Boxing Day Sales Tracker UK 2026: Prices in GBP](https://datatooly.xyz/guides/boxing-day-sales-price-tracker-uk/): Track UK Boxing Day and January sales in GBP: which retailers can be scraped, when to start, and how to compare an item's Black Friday and Boxing Day price.
- [Christmas Price Tracker: When to Buy Gifts Cheapest](https://datatooly.xyz/guides/christmas-price-tracker/): Track Christmas gift prices from November, compare each price with its own season low, and buy before the 2026 shipping cut-offs. Scripts and schedule included.
- [Competitor Price Monitoring: Scraper Setup and Cost](https://datatooly.xyz/guides/competitor-price-monitoring-scraper/): Set up competitor price monitoring with a scraper: a URL watchlist, a daily schedule, change-only rows, GTIN matching across stores, and cost per 1,000 checks.
- [Cyber Monday Price Tracker: Hourly Checks for Nov 30](https://datatooly.xyz/guides/cyber-monday-deal-tracker/): Track Cyber Monday 2026 prices hour by hour from Sunday evening, compare each item with its Black Friday price, and see what hourly checks cost per run.
- [Grocery Price Tracker: Build a Basket Index in Python](https://datatooly.xyz/guides/grocery-price-tracker-scraper/): Build a grocery price tracker: a fixed basket of Waitrose, Aldi or Walmart products, scraped on a schedule, with unit prices per litre and a basket index.
- [Retail Sales Calendar 2026-2027: When to Track Prices](https://datatooly.xyz/guides/holiday-sales-calendar-price-tracking/): Every major sale from 11.11 to Prime Big Deal Days, Nov 2026 to Oct 2027, for the US, UK and Gulf, with when to start a price baseline and how often to check.
- [MAP Monitoring: Find Minimum Advertised Price Violations](https://datatooly.xyz/guides/map-price-monitoring/): How to monitor MAP: list every seller of your products from Google Shopping and retailer pages, flag advertised prices below MAP, and keep timestamped evidence.
- [Price Drop Alerts to Slack or Email with a Scraper](https://datatooly.xyz/guides/price-drop-alerts-email-slack/): Get price drop alerts in Slack or email: a scheduled change-only scrape, Apify's Slack and Gmail integrations, and a tested webhook handler with a threshold.
- [Prime Day Price Tracker: ASINs, Big Deal Days, 2027](https://datatooly.xyz/guides/prime-day-price-tracker/): Track Amazon prices around Prime Day and Prime Big Deal Days: past dates, how 2027 dates get announced, multi-country ASINs and what a scraper can see.
- [Ramadan Sale Price Tracker 2027: Noon & Amazon UAE](https://datatooly.xyz/guides/ramadan-eid-sales-price-tracking/): Track Ramadan and Eid sale prices on noon and Amazon UAE / Saudi: approximate 2027 dates, why sales start weeks before Ramadan, a schedule and a script.
- [Scrape Product Prices with Python from JSON-LD](https://datatooly.xyz/guides/scrape-product-prices-json-ld-python/): Scrape product prices with Python from schema.org JSON-LD: Offer, offer lists, AggregateOffer, @graph and variants, tested on live stores, and where it breaks.
- [Scrape Product Reviews from Walmart, Target and Amazon](https://datatooly.xyz/guides/scrape-product-reviews-walmart-target-amazon/): Scrape product reviews from Walmart, Target, Amazon and Shopify stores: inputs, sort order, real review fields, site limits and a Python complaint summary.
- [Scrape Product Variants: Sizes, Colors and Price per SKU](https://datatooly.xyz/guides/scrape-product-variants-sizes-colors/): How to scrape product variants (size, color, pack) with each variant's SKU, price and stock: the Shopify .js endpoint, a Python API run, and the traps.
- [Shopify products.json Pagination: 250 Limit and the 25,000 Cap](https://datatooly.xyz/guides/shopify-products-json-pagination/): Paginate any Shopify store's public /products.json: limit=250, page numbers, the empty-page stop signal, and the HTTP 400 you hit at 25,000 products.
- [Fake Black Friday Deals: Check the Real Discount](https://datatooly.xyz/guides/spot-fake-black-friday-discounts/): Are Black Friday deals real? Compare the sale price with your own 30-day median and 90-day low, not the was price. Research findings and a Python checker.
- [Apify E-commerce Scraping Tool Alternative: Same Input](https://datatooly.xyz/guides/switch-from-apify-ecommerce-scraping-tool/): An alternative to Apify's E-commerce Scraping Tool that takes the same input JSON: what stays, what's added, how sites and pricing differ, and a checklist.
- [When Do Black Friday Prices Drop? The 2026 Timeline](https://datatooly.xyz/guides/thanksgiving-black-friday-price-drop-timeline/): When do Black Friday prices drop? 2025's timeline from mid-November events to Cyber Monday, the 2026 calendar, and a script to find each item's low day.
- [Walmart and Target Price Scraper: Search and Product Pages](https://datatooly.xyz/guides/walmart-target-price-scraper/): Scrape Walmart and Target prices from search, category and product pages: real output, GTIN matching between the two, the was-price, stock, cost and caveats.
- [White Friday & 11.11 Tracker: Noon and Amazon UAE Prices](https://datatooly.xyz/guides/white-friday-11-11-noon-amazon-uae-prices/): Track 11.11, White Friday and Yellow Friday prices on Noon and Amazon UAE and Saudi Arabia in AED and SAR: 2025 sale windows, what works, real output and costs.

## Other categories

- [Hiring & Sales Signals](https://datatooly.xyz/category/hiring-sales-signals/)
- [Patents & IP](https://datatooly.xyz/category/patents-ip/)
- [Social & Community](https://datatooly.xyz/category/social-community/)
- [Dev & Community](https://datatooly.xyz/category/dev-community/)
- [App Intelligence](https://datatooly.xyz/category/app-intelligence/)
- [Health & Pharma](https://datatooly.xyz/category/health-pharma/)
- [News & Crypto](https://datatooly.xyz/category/news-crypto/)
- [Real Estate](https://datatooly.xyz/category/real-estate/)
- [Ads Intelligence](https://datatooly.xyz/category/ads-intelligence/)
- [Sports Analytics](https://datatooly.xyz/category/sports-analytics/)
- [Automotive](https://datatooly.xyz/category/automotive/)
- [Lead Generation](https://datatooly.xyz/category/lead-generation/)
- [AI & SEO](https://datatooly.xyz/category/ai-seo/)
- [Crypto & DeFi](https://datatooly.xyz/category/crypto-defi/)
- [SaaS & SEO](https://datatooly.xyz/category/saas-seo/)
- [Finance & Filings](https://datatooly.xyz/category/finance-filings/)
- [Jobs & Visas](https://datatooly.xyz/category/jobs-visas/)
