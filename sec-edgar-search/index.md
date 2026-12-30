# Search SEC EDGAR filings, financials & insider trades

> The SEC EDGAR API is the SEC's free, no-key REST interface (data.sec.gov) for U.S. company filings, XBRL financials, and insider trades. This builder maps a ticker plus a mode (filings, financials, insider trades) into a ready-to-run query and previews the output shape. The SEC requires a custom User-Agent header browsers can't set, so it builds the config you run live on the backing actor.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Finance & Filings](https://datatooly.xyz/category/finance-filings/)
- URL: https://datatooly.xyz/sec-edgar-search/
- Backing Apify actor: [sec-edgar-scraper](https://apify.com/constructive_calm/sec-edgar-scraper?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Get all 10-K and 10-Q filings for a company](https://apify.com/constructive_calm/sec-edgar-scraper/examples/sec-company-filings-10k-10q?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [SEC EDGAR API in Python: User-Agent Format & Rate Limits](https://datatooly.xyz/guides/sec-edgar-api-python-guide/)
- More guides: [SEC Company Facts API: companyfacts, concept & frames](https://datatooly.xyz/guides/sec-edgar-companyfacts-xbrl-frames-api/)
- More guides: [EDGAR Full-Text Search API: efts.sec.gov Parameters](https://datatooly.xyz/guides/sec-edgar-full-text-search-api/)
- More guides: [SEC EDGAR Rate Limit and User-Agent: Fair Access Rules](https://datatooly.xyz/guides/sec-edgar-rate-limit-user-agent/)
- More guides: [SEC EDGAR API: Submissions JSON and Ticker to CIK](https://datatooly.xyz/guides/sec-edgar-submissions-api-ticker-to-cik/)

Enter tickers and a mode (filings, XBRL financials, full-text search or insider trades) and preview the SEC EDGAR records the actor returns.

## Key takeaways

- The SEC EDGAR API is free and needs no API key or login, but the SEC asks scripts to declare a User-Agent header naming your app and a contact email.
- This page is a query builder: pick a ticker, mode (filings / financials / insider trades) and forms, preview the output shape, then run it live on the backing Apify actor.
- Because the User-Agent header cannot be set from browser JavaScript, EDGAR is effectively blocked in-browser, so the builder produces a config instead of fetching live results here.
- Official endpoints live on data.sec.gov: submissions, XBRL companyfacts, and companyconcept; the CIK must be zero-padded to 10 digits (Apple = CIK0000320193).
- The SEC caps automated access at 10 requests per second per IP (since July 27, 2021); exceeding it triggers a temporary block.
- The backing actor (constructive_calm/sec-edgar-scraper) is pay-as-you-go, covering filings, XBRL facts, normalized statements, full-text search and Form 4 insider trades.

## How to use it

1. **Enter a ticker or company** — Type one or more stock tickers (for example AAPL, MSFT). The builder maps each ticker to the SEC CIK the EDGAR API expects, so you don't have to zero-pad a 10-digit CIK yourself.
2. **Choose a mode** — Select what you want: filings (raw documents), financials (XBRL numbers like revenue and net income), or insider trades (Form 4). The mode determines which EDGAR endpoint and output shape the query targets.
3. **Pick forms and a limit** — Set the form types you care about (10-K, 10-Q, 8-K, Form 4, 13F-HR, and more) and a maxItems cap to control how many records the run returns and what it costs.
4. **Preview the output shape** — Review the fixed example output so you know the exact fields you'll receive — type discriminator, cik, ticker, companyName, form, accessionNumber, filingDate, and mode-specific data. This confirms the schema before you spend anything.
5. **Run it live on the actor** — Copy the generated config into the backing Apify actor (constructive_calm/sec-edgar-scraper) and run it. The actor sets the required User-Agent header, respects the 10-requests-per-second limit, and returns live EDGAR data — pay-as-you-go.

## Example output

Real output captured on December 22, 2026 from the sec-edgar-scraper actor. Your results will differ.

| companyName | ticker | form | filingDate | accessionNumber |
| --- | --- | --- | --- | --- |
| Apple Inc. | AAPL | 10-K | 2026-11-03 | 0000320193-26-000026 |
| Apple Inc. | AAPL | 8-K | 2026-11-02 | 0000320193-26-000024 |
| Apple Inc. | AAPL | 10-Q | 2026-07-31 | 0000320193-26-000020 |
| Apple Inc. | AAPL | 8-K | 2026-07-30 | 0000320193-26-000018 |
| Apple Inc. | AAPL | 10-Q | 2026-05-01 | 0000320193-26-000013 |

## Free: run this yourself

The SEC's EDGAR data is free and needs no key. The script asks it directly for the mode and companies you picked. Put your own name and email in the User-Agent line first: the SEC asks for it and refuses requests without one.

Example values: AAPL. The form on the page fills in your own.

- [AAPL: 10-K filings on EDGAR](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=AAPL&type=10-K&owner=include&count=40)

Python (pip install requests):

```python
import requests

HEADERS = {"User-Agent": "Your Name you@example.com"}   # the SEC asks for your real name and email
companies = list(requests.get("https://www.sec.gov/files/company_tickers.json", headers=HEADERS, timeout=30).json().values())

def company(wanted):   # match a ticker first, then part of the company name
    return next((c for c in companies if c["ticker"] == wanted.upper()), None) or next((c for c in companies if wanted.lower() in c["title"].lower()), None)

FORMS = ["10-K"]
for wanted in ["AAPL"]:
    c = company(wanted)
    if not c:
        print(wanted, "not found")
        continue
    f = requests.get(f"https://data.sec.gov/submissions/CIK{c['cik_str']:010d}.json", headers=HEADERS, timeout=30).json()["filings"]["recent"]
    rows = [x for x in zip(f["form"], f["filingDate"], f["items"], f["accessionNumber"], f["primaryDocument"]) if x[0] in FORMS]
    for form, date, items, adsh, doc in rows[:25]:
        print(form, date, items, f"https://www.sec.gov/Archives/edgar/data/{c['cik_str']}/{adsh.replace('-', '')}/{doc}")
    print(len(rows), "filings for", c["title"])
```

What this does not do. It prints links and basic fields. It does not parse the trades inside a Form 4 or the holdings inside a 13F, and it covers the most recent filings of each company (EDGAR keeps older ones in separate files). Stay under the SEC's limit of 10 requests a second.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "filings",
  "forms": [
    "10-K"
  ],
  "maxItems": 25
}
```

## Key facts

- The data.sec.gov APIs do not require any authentication or API keys. (Source: [SEC: EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces))
- The SEC asks automated tools to declare a user agent in their request headers. (Source: [SEC: Accessing EDGAR data](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data))
- The SEC limits automated EDGAR access to no more than 10 requests per second per IP address, a policy that took effect July 27, 2021; exceeding it can cause a temporary IP block. (Source: [SEC: rate control limits announcement](https://www.sec.gov/filergroup/announcements-old/new-rate-control-limits))
- Official endpoints live on data.sec.gov, and the CIK must be zero-padded to 10 digits (e.g., Apple = CIK0000320193) for the submissions and XBRL companyfacts/companyconcept JSON endpoints. (Source: [SEC: EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces))
- A Form 4 must be filed before the end of the second business day after the insider transaction. (Source: [17 CFR 240.16a-3 (Cornell Legal Information Institute)](https://www.law.cornell.edu/cfr/text/17/240.16a-3))
- Companies generally have four business days to file a Form 8-K after a triggering event. (Source: [Investor.gov: Form 8-K](https://www.investor.gov/introduction-investing/investing-basics/glossary/form-8-k))
- The backing actor charges $0.40 per 1,000 filings, plus $0.01 per GB of run memory at start ($0.01 at the default 1 GB). (Source: [SEC EDGAR Scraper on Apify](https://apify.com/constructive_calm/sec-edgar-scraper?fpr=v77kxu))

## FAQ

### What User-Agent format does the SEC fair access policy require?

The SEC asks automated tools to declare a User-Agent that names you and gives a contact email. Its own example is "Sample Company Name AdminContact@<sample company domain>.com", so in practice: User-Agent: Acme Research admin@acme.com. The current maximum rate is 10 requests per second. On 2026-10-14 a request to data.sec.gov with curl's default User-Agent returned HTTP 403, and the same request with a declared User-Agent returned 200. Browsers can't set this header, which is why this page builds the query instead of fetching live.

### Is the SEC EDGAR API free and does it need an API key?

Yes. The SEC EDGAR API is free, public, and requires no API key, token, or login. The only requirement is a descriptive User-Agent header that names your application and a contact email (for example, "Sample Company AdminContact@example.com"). Requests without it return 403 Forbidden. The backing actor that runs your query is separate: it is pay-as-you-go per event.

### Why can't this tool fetch SEC EDGAR data live in my browser?

EDGAR rejects requests that lack a proper User-Agent header, and browser JavaScript cannot set that header for cross-origin fetches. EDGAR also does not send CORS headers. So a direct in-browser call is blocked. This page works around that by building a ready-to-run query and previewing the output shape; you then run it live on the backing actor, which sets the required header server-side.

### What's the difference between EDGAR filings, financials, and insider trades?

Filings are the documents companies submit (10-K annual, 10-Q quarterly, 8-K current reports). Financials come from XBRL data the SEC tags inside those filings, giving structured numbers like revenue, net income, and assets. Insider trades are Form 4 filings, which corporate insiders must file within two business days of a stock transaction. This builder lets you target each via its mode setting.

### How do I find a company's CIK from a ticker?

The CIK (Central Index Key) is the SEC's internal identifier for each filer. You can look it up on the SEC's CIK Lookup page by company name or ticker. In the official APIs the CIK must be zero-padded to 10 digits, so Apple's 320193 becomes CIK0000320193. This builder accepts plain tickers and maps them for you, so you usually don't need to enter the CIK manually.

### What are the official SEC EDGAR API endpoints?

They live on data.sec.gov. Company submissions: data.sec.gov/submissions/CIK{10-digit}.json. Company facts (all XBRL data): data.sec.gov/api/xbrl/companyfacts/CIK{10-digit}.json. A single concept: data.sec.gov/api/xbrl/companyconcept/CIK{10-digit}/us-gaap/{Tag}.json. Full-text search runs on a separate host, efts.sec.gov. All return JSON and require the User-Agent header.

### What is the SEC EDGAR API rate limit?

The SEC caps automated access at no more than 10 requests per second per IP address, a policy in force since July 27, 2021. The limit applies across all EDGAR endpoints regardless of how many machines you use. Exceeding it can trigger a temporary IP block (commonly reported as roughly 10 minutes). The backing actor paces requests to stay within this fair-access limit.

### What forms can I query — 10-K, 10-Q, 8-K, Form 4?

Common form types include the 10-K (audited annual report), 10-Q (unaudited quarterly report for the first three quarters), 8-K (current report for major events, due within four business days), and Form 4 (insider transactions, due within two business days). The backing actor also supports 13F-HR institutional holdings, SC 13D/G activist stakes, DEF 14A, and Form D. Set the forms field in this builder.

### Does this builder return live filing data on the page?

No. It builds the query and shows a fixed example of the output shape so you know the field structure (type discriminators, cik, ticker, companyName, form, accessionNumber, filingDate, and mode-specific data). To get live results, run the generated config on the backing Apify actor, which fetches from EDGAR server-side with the required User-Agent and rate-limit handling.

### How fresh is SEC EDGAR data?

EDGAR reflects filings as companies submit them, so new documents appear shortly after acceptance — an 8-K can post within days of a triggering event. Public reference guides do not publish a fixed refresh interval for the XBRL financial endpoints, so treat freshness as event-driven (tied to filing acceptance) rather than a guaranteed schedule. Always confirm filing dates in the returned data.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [MEV pair scanner](https://datatooly.xyz/mev-pair-scanner-tool/)
- [Crypto news scraper](https://datatooly.xyz/crypto-news-search/)
- [ClinicalTrials.gov API search (live, no key)](https://datatooly.xyz/clinical-trials-search/)
