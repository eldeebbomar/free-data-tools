# Search & export Cointelegraph crypto news

> A Cointelegraph scraper extracts structured crypto-news articles, titles, full text, authors, categories, dates, and view counts, from Cointelegraph's GraphQL backend instead of copy-pasting pages. This free tool is a query builder: set a keyword, language, and article count, preview the output shape, then run the configured query on the backing Apify actor (which uses pay-as-you-go pricing on Apify, where new accounts get free platform credits to start).

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [News & Crypto](https://datatooly.xyz/category/news-crypto/)
- URL: https://datatooly.xyz/crypto-news-search/
- Backing Apify actor: [crypto-news-scraper](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Get the latest crypto news from Cointelegraph](https://apify.com/constructive_calm/crypto-news-scraper/examples/ct-latest-crypto-news-feed?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Cointelegraph API: Get Crypto News as JSON Without a Key](https://datatooly.xyz/guides/cointelegraph-api-crypto-news-json/)

Live token and pool charts: [Defined](https://www.defined.fi/tokens?ref=CUKLU) (referral link — the site earns a share of trading fees if you sign up; not financial advice).

Search Cointelegraph by keyword and language edition and preview the article records the actor exports: URL, title, publish date and view count.

## Key takeaways

- This page is a query builder, not a live fetcher: it produces a ready-to-run config and shows a fixed example of the output shape, then you run it on the actor.
- The backing crypto-news-scraper actor pulls from Cointelegraph's GraphQL API across 15 language codes (en, tr, de, es, fr, it, jp, kr, br, cn, ar, my, in, tw, ru); Malay (my) is currently unavailable, and the actor stops a Malay run with a clear message.
- Four inputs drive a query: search_query (keyword, empty = latest), language, article_count (5-100,000), and fetch_full_text.
- Each article returns title, summary (leadText), optional full body, author, category, ISO + human dates, cover image, badges, and optional view count.
- The backing actor charges $6 per 1,000 articles saved plus a small start fee ($0.01 at the default 1 GB memory), and failed requests are not charged. Apify's free plan includes $5 of usage a month.
- Use scraped articles for internal research, sentiment analysis, and monitoring, not republishing, articles are copyrighted; review Cointelegraph's Terms first.

## How to use it

1. **Enter a search query** — Type a keyword into search_query, for example bitcoin, ETF, or a project name. Leave it empty to pull the latest Cointelegraph articles instead of a keyword search.
2. **Pick a language edition** — Set the language field to one of the codes the actor accepts (default en). Malay (my) is currently unavailable: the actor stops a Malay run with a clear message instead of returning an empty dataset. Each run targets a single Cointelegraph language edition, such as ar for Arabic or jp for Japanese.
3. **Set how many articles and whether to include full text** — Choose article_count (5 to 100,000) and toggle fetch_full_text. Full text returns complete article bodies (for up to 10,000 articles per run); turn it off for lighter, faster metadata-only runs.
4. **Preview the output shape** — Review the fixed example output the builder shows, post ID, title, leadText, author, category, dates, cover image, badges, and view count, so you know exactly what schema to expect.
5. **Run the query live on the actor** — Send the generated config to the backing Apify actor (pay-as-you-go, billed per article saved; new Apify accounts start with free platform credits) to perform the real GraphQL fetch and export results as JSON or CSV.

## Example output

Real output captured on December 22, 2026 from the crypto-news-scraper actor. Your results will differ.

| post_url | postTranslate | views |
| --- | --- | --- |
| https://cointelegraph.com/news/vaneck-tokenized-money-market-fund-stablecoin-genius-act | VanEck joins race for stablecoin reserves ahead of GENIUS Act rollout | 74 |
| https://cointelegraph.com/news/circle-300-million-variational-arc-derivatives-deal | USDC issuer Circle commits $300M to Arc derivatives deal with Variational | 350 |
| https://cointelegraph.com/news/stacks-quantum-resistant-bitcoin-transactions-q1-2027 | Stacks moves up post-quantum upgrade target to Q1 2027 | 324 |
| https://cointelegraph.com/news/south-korea-bitmax-sell-551-5-btc | South Korea’s top Bitcoin treasury firm plans to sell all its Bitcoin | 798 |
| https://cointelegraph.com/news/eclipse-wind-down-two-years-mainnet-launch | Eclipse announces wind-down 2 years after mainnet launch | 523 |

## Free: run this yourself

The RSS feed gives you the latest articles in any feed reader. The script searches Cointelegraph by keyword, through the same endpoint its own website uses, and needs no key.

Example values: bitcoin etf. The form on the page fills in your own.

- [Latest articles as an RSS feed (en)](https://cointelegraph.com/rss)

Python (pip install requests):

```python
import requests

SEARCH, LANG, LIMIT = "bitcoin etf", "en", 50
QUERY = """query($lang: String!, $term: String!, $offset: Int!) {
  locale(short: $lang) { postsSearch(offset: $offset, length: 20, query: $term) {
    hasMorePosts data { url views postTranslate { title published } } } } }"""

rows, offset = [], 0
while len(rows) < LIMIT:
    r = requests.post("https://conpletus.cointelegraph.com/v1/", timeout=30, json={
        "query": QUERY, "variables": {"lang": LANG, "term": SEARCH, "offset": offset}})
    r.raise_for_status()
    page = r.json()["data"]["locale"]["postsSearch"]
    rows += [p for p in page["data"] if p.get("postTranslate")]
    if not page["data"] or not page["hasMorePosts"]:
        break
    offset += 20

for p in rows[:LIMIT]:
    print(p["postTranslate"]["published"][:10], p["views"], p["postTranslate"]["title"], "https://cointelegraph.com" + p["url"])
print(len(rows[:LIMIT]), "articles")
```

What this does not do. The RSS feed holds 30 items and cannot be searched. The search endpoint is undocumented, so it can change without notice, and it does not accept calls from other websites, which is why the script runs on your computer and not on this page. The script returns titles and links, not the article text.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "language": "en",
  "article_count": 50,
  "fetch_full_text": true
}
```

## Key facts

- The backing actor scrapes Cointelegraph across 15 language codes (en, tr, de, es, fr, it, jp, kr, br, cn, ar, my, in, tw, ru); Malay (my) is currently unavailable, and the actor stops a Malay run with a clear message. (Source: [Crypto News Scraper on Apify](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu))
- article_count is configurable from a minimum of 5 to a maximum of 100,000, with a default of 10. (Source: [Crypto News Scraper on Apify](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu))
- Pricing is $6.00 per 1,000 articles saved, plus a start fee of $0.01 per GB of run memory ($0.01 at the default 1 GB). Failed requests are not charged. (Source: [Crypto News Scraper on Apify](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu))
- Each article can return title, summary (leadText), optional full body, author, category, ISO + human-readable dates, cover image, badges, and optional view count. (Source: [Crypto News Scraper on Apify](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu))
- The actor queries Cointelegraph's GraphQL API directly rather than rendering pages in a browser. (Source: [Crypto News Scraper on Apify](https://apify.com/constructive_calm/crypto-news-scraper?fpr=v77kxu))

## FAQ

### Does this tool fetch live Cointelegraph articles in my browser?

No. This page is a query builder. You configure a keyword, language, and article count, and it shows you a fixed example of the output shape so you know exactly what fields to expect. To get real articles you run the generated query on the backing Apify actor, which performs the actual GraphQL fetch on its servers. The builder itself does not return live results.

### Is the Cointelegraph scraper free?

The query builder on this page is free to use. The backing Apify actor charges $6 per 1,000 articles saved plus a start fee of $0.01 per GB of run memory ($0.01 at the default 1 GB). Failed requests are not charged. Apify does not bundle a tool-specific free article allowance, but new Apify accounts receive platform-wide free credits you can put toward small test runs before scaling up to thousands of articles.

### What languages does the Cointelegraph scraper support?

The backing actor covers 15 Cointelegraph language editions: English (en), Turkish (tr), German (de), Spanish (es), French (fr), Italian (it), Japanese (jp), Korean (kr), Portuguese/Brazil (br), Chinese (cn), Arabic (ar), Malay (my), Hindi (in), Taiwan Chinese (tw), and Russian (ru). Malay (my) is currently unavailable: Cointelegraph returns no Malay articles, so the actor stops a Malay run with a clear message. Set the language field in the query builder to target one edition per run.

### What fields does each article return?

Each article includes the post ID and URL, title, summary (leadText), optional full body text, author IDs/names/profile URLs, category IDs/titles/URLs, an ISO timestamp plus a human-readable date, a cover image URL, content badges (such as News or Opinion), and an optional view count. Some fields can be null because Cointelegraph's API does not always populate every value.

### How do I search Cointelegraph by keyword?

Put a term in the search_query field, for example bitcoin, ethereum, or a project name, and the actor returns matching articles in your chosen language. Leave search_query empty to fetch the latest articles instead of running a keyword search. Set article_count to control how many results you collect, from 5 up to 100,000.

### Is scraping Cointelegraph legal?

Scraping public pages for internal research, analysis, or monitoring generally has stronger footing than republishing. News articles are copyrighted, so you should not republish full text or build a competing news feed from scraped content. Review Cointelegraph's Terms of Service before scraping at scale, and prefer aggregate analysis (sentiment, trends, metadata) over wholesale content reuse.

### What can I use scraped Cointelegraph data for?

Common uses include crypto-news sentiment analysis, market-research datasets, trend and narrative monitoring, training internal classifiers, and feeding dashboards or alerts. Because the actor returns clean fields like title, full text, category, date, and view count, the data is well suited to NLP pipelines and time-series analysis. Keep usage to internal analysis rather than redistributing full articles.

### How is this different from other Cointelegraph scrapers on Apify?

Several Cointelegraph actors exist on the Apify Store. This one (constructive_calm/crypto-news-scraper) queries the GraphQL backend across 15 language editions, returns rich fields including optional full text and view counts, and uses transparent pay-per-event pricing billed per article saved. This builder adds a free, no-account way to design and preview your query before you run it on the actor.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [SEC EDGAR API tool](https://datatooly.xyz/sec-edgar-search/)
- [MEV pair scanner](https://datatooly.xyz/mev-pair-scanner-tool/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
