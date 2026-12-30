# Search Google Patents by company, inventor, or keyword — the structured way

> Google Patents search lets you query 100+ patent offices (USPTO, EPO, WIPO, JPO, CNIPA) by keyword, assignee/company, inventor, CPC classification, or date. The free site is ideal for reading single patents but caps its CSV download at the first 1,000 results per query. For bulk, repeatable landscape work, use a structured query builder plus a server-side export pipeline.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Patents & IP](https://datatooly.xyz/category/patents-ip/)
- URL: https://datatooly.xyz/google-patents-search-builder/
- Backing Apify actor: [google-patents-intelligence](https://apify.com/constructive_calm/google-patents-intelligence?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Search AI patents by keyword across US and EU offices](https://apify.com/constructive_calm/google-patents-intelligence/examples/gpat-ai-patents-keyword-search-us-ep?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [How to Export Google Patents to CSV (Honest Guide to Every Real Path)](https://datatooly.xyz/guides/export-google-patents-to-csv/)

Compose a precise patent query — by keyword, assignee (company), or inventor — and see an example of the clean, structured records the actor returns: titles, assignees, filing/grant dates, citation counts, and legal status across USPTO, EPO, WIPO and 100+ offices.

## Key takeaways

- Google Patents indexes 120+ million patent publications from 100+ offices worldwide, including USPTO, EPO, WIPO, JPO and CNIPA, with machine-translated full text.
- Google's built-in Download (CSV) button is documented to return only the top 1,000 results of any single query, and fewer may be returned.
- For bulk access, Google publishes the Google Patents Public Datasets on BigQuery, which need SQL and a Google Cloud project. We found no documented search API for patents.google.com itself.
- Search by company uses the assignee: operator, search by inventor uses inventor:, and both can be stacked with keyword, CPC, country and before:/after: date filters.
- Because Google Patents does not send a permissive CORS header, browsers block other sites from reading its results — so this free tool is an honest query builder + sample-data preview, not a live scraper.
- Google Patents' native CSV omits abstracts, full claims, citations and legal status. Those omitted fields are exactly what IP analysts need, so enriched server-side extraction is usually required.
- BigQuery on-demand queries are free for the first 1 TiB per month, then $6.25 per TiB, but you must write SQL to use the patent data.

## How it works

### 1. Compose the right query

Patent search is fiddly — keyword vs. assignee vs. inventor each behave differently. This builder produces a clean, valid run configuration you can copy and run instantly.

### 2. See what you'll get

The sample shows the actual fields the actor returns per patent: title, abstract, assignee, filing/publication/priority dates, legal status, claims count, and backward/forward citation counts — not just a link.

### 3. Run it across 100+ patent offices

Google Patents Intelligence covers USPTO, EPO, WIPO, JPO, CNIPA, KIPO and more in one query, with deep enrichment and a monitor mode for new filings by a competitor or in a CPC class.

## How to use it

1. **Pick your search dimension** — Choose how to search Google Patents: by keyword, company/assignee, inventor, CPC classification, or a combination. Enter the exact terms (e.g. assignee:"Acme Corp", inventor:"Jane Doe", a keyword phrase, or a CPC code).
2. **Add filters to scope the query** — Narrow the result set with country/office filters (US, EP, WO, JP, CN), a priority- or publication-date range via before:/after:, and patent status. Tight scoping keeps each query under the 1,000-row native cap and produces cleaner landscapes.
3. **Build the structured query and preview fields** — The free builder assembles a valid run configuration and previews the structured output fields (title, assignee, inventor, dates, IDs, and enriched fields) using sample data, since Google Patents' lack of CORS prevents a live in-browser fetch.
4. **Review the sample-data preview** — Inspect the previewed rows to confirm the fields and shape match what your analysis needs before committing to a real run. Adjust operators or filters and rebuild until the structure is right.
5. **Run live and export** — Hand the same config to the Google Patents Intelligence actor to run live across 100+ offices, deep-enrich each record with citations, legal status and claims, paginate past the 1,000 cap, and export to CSV, JSON, Excel, or API.

## Example output

Real output captured on December 22, 2026 from the google-patents-intelligence actor. Your results will differ.

| title | assigneeCurrent | patentId | filingDate | grantDate |
| --- | --- | --- | --- | --- |
| Intelligent automated assistant | Apple Inc | US12165635B2 | 2022-04-28 | 2024-12-10 |
| Artificial intelligence based channel state information framework | Apple Inc | US12088380B2 | 2021-11-19 | 2024-09-10 |
| Generating a customized machine-learning model to perform tasks using artificial intelligence | Apple Inc | EP3791338B1 | 2019-05-07 | 2023-12-27 |
| Artificial intelligence controller that procedurally tailors itself to an application | Apple Inc | US20240135251A1 | 2023-12-20 |  |
| Channel estimation using artificial intelligence | Apple Inc | US12452109B2 | 2021-06-07 | 2025-10-21 |

## Free: run this yourself

Google Patents is free and needs no account. This link opens your search there, with the same keywords, companies and inventors, and the results page has a Download (CSV) link next to the results.

Example values: "solid state battery". The form on the page fills in your own.

- [Open this search on Google Patents](https://patents.google.com/?q=%28%22solid%20state%20battery%22%29&num=100)

What this does not do. It opens in your browser, one search at a time. To read the claims, citations or legal status you open each patent page.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "search",
  "maxResults": 50,
  "enrichmentDepth": "deep"
}
```

## Key facts

- Google Patents includes over 120 million patent publications from more than 100 patent offices around the world. (Source: [Google Patents Help: coverage](https://support.google.com/faqs/answer/7049585))
- Google Patents' built-in Download (CSV) feature returns only the top 1,000 results of a query, and Google notes fewer than 1,000 may be returned. (Source: [Google Patents Help: downloading results](https://support.google.com/faqs/answer/7049588))
- Google publishes its patent data in bulk as the Google Patents Public Datasets on BigQuery, which you query with SQL. (Source: [google/patents-public-data on GitHub](https://github.com/google/patents-public-data))
- BigQuery on-demand queries are free for the first 1 TiB per month, then cost $6.25 per TiB. (Source: [Google Cloud: BigQuery pricing](https://cloud.google.com/bigquery/pricing))
- Google Patents supports AND, OR and a minus sign to exclude terms. Its proximity operators (NEAR, ADJ, WITH, SAME) affect how results are ranked, not which results match. (Source: [Google Patents Help: search syntax](https://support.google.com/faqs/answer/7049475))

## FAQ

### Does Google Patents have an API?

We found no documented public API for searching patents.google.com. For bulk access, Google publishes the Google Patents Public Datasets on BigQuery, which need SQL and a Google Cloud project (free for the first 1 TiB of queries per month, then $6.25 per TiB). For search and export without SQL, people use a scraping actor or a third-party API that returns structured JSON or CSV per query.

### How do I export Google Patents results to CSV?

On a Google Patents results page there is a Download (CSV) button, but Google documents it as returning only the top 1,000 results, and it includes limited columns (title, assignee, inventor, dates, IDs) without claims, citations, or legal status. For larger or enriched exports, split queries under 1,000 rows or run a dedicated pipeline that paginates and structures every field.

### How do I search Google Patents by company or assignee?

Use the assignee: operator, e.g. assignee:"Apple Inc", or the Assignee field in advanced search (it autocompletes). Assignee names are not normalized, so one company can appear under several spellings, subsidiaries, and acquisitions. Robust patent search by assignee means searching multiple name variants and deduplicating by patent family before exporting.

### How do I search Google Patents by inventor?

Use inventor:"First Last" in the search box or the Inventor field in advanced search. Combine it with assignee, keyword and date filters, e.g. inventor:"Jane Doe" assignee:"Acme" after:priority:20200101. Inventor names have spelling variants and homonyms, so verify hits against assignee and CPC classification before treating an inventor portfolio as complete.

### Why can't a website search Google Patents live in my browser?

Google Patents' query endpoint does not send a permissive Access-Control-Allow-Origin header for third-party origins, so the browser blocks JavaScript on another site from reading the response. This free tool is honest about it: it builds a valid query config and previews the structured fields with sample data, while the actual live fetch runs server-side in the paid actor.

### What is the best Google Patents API alternative for bulk download?

If you need more than 1,000 rows, multiple offices, or fields Google's CSV omits (claims, forward/backward citations, legal status), the practical alternatives are the BigQuery public dataset (SQL-based) or a server-side extraction actor that runs the search, paginates, enriches each record, and exports CSV/JSON/Excel/API. The actor route avoids SQL and returns analysis-ready rows.

### How many results can you download from Google Patents at once?

Google's built-in CSV download returns only the top 1,000 results of any single query, and Google notes fewer may be returned. The web UI itself also caps pagination at roughly 100 pages of 10 results. To capture more, narrow the query into sub-1,000 slices (by year, country, or CPC) and merge them, or use a pipeline that paginates beyond the cap into one deduplicated export.

### Does Google Patents cover non-US patents like EPO, WIPO, and CNIPA?

Yes. Google Patents indexes 100+ patent-issuing authorities, including the USPTO (US), EPO (European), WIPO (PCT/WO), JPO (Japan) and CNIPA (China), with machine-translated full text for many. For cross-office competitive intelligence, search by patent family rather than single publications so the same invention filed in several offices is counted once.

### Is scraping Google Patents allowed?

Google Patents is a public-facing site and the underlying patents are government-published. Many teams extract it for research and competitive intelligence, but you should review Google's Terms of Service, rate-limit requests, and avoid overloading the service. A managed actor with proxy rotation and polite pacing reduces the operational and compliance burden versus ad-hoc scripts.

### What fields does Google Patents' CSV miss that analysts need?

The native CSV gives title, assignee, inventor, key dates and patent numbers, but typically omits the abstract, full claims, forward/backward citations, current legal status (granted/expired/lapsed), CPC detail, and family members. Those omitted fields are exactly what IP analysts use to judge patent strength, freedom-to-operate, and white space, so enriched extraction is usually required for real analysis.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Clinical trials search](https://datatooly.xyz/clinical-trials-search/)
- [Peptide market intel](https://datatooly.xyz/peptide-market-intel-tool/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
