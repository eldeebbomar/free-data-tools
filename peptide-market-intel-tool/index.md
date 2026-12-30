# Peptide & GLP-1 market intelligence

> Peptide market research data is consumer-demand signal pulled from public communities about compounds like semaglutide, tirzepatide and BPC-157. This free tool builds a ready-to-run query and previews the exact output shape (mentions, sentiment, intent, vendor leaderboard); you then run it live on the backing Apify actor, which is pay-as-you-go (Apify's platform-level free credits let you start without adding a card).

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Health & Pharma](https://datatooly.xyz/category/health-pharma/)
- URL: https://datatooly.xyz/peptide-market-intel-tool/
- Backing Apify actor: [peptide-market-intel](https://apify.com/constructive_calm/peptide-market-intel?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Track GLP-1 (semaglutide, tirzepatide) demand and sentiment](https://apify.com/constructive_calm/peptide-market-intel/examples/peptide-glp1-sentiment-reddit-youtube-amazon?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Track Peptide & GLP-1 Mentions on YouTube with Python (No API Key)](https://datatooly.xyz/guides/track-peptide-glp1-mentions-youtube-python/)

Pick sources and compound categories and preview the peptide and GLP-1 mentions the actor extracts from YouTube, Amazon and Reddit: compound, intent, sentiment and vendors.

## Key takeaways

- This is a query builder: it generates a ready-to-run config and shows a fixed example of the output shape; it does not fetch live results in the browser.
- Run the configured query on the backing Apify actor (constructive_calm/peptide-market-intel) on a pay-as-you-go basis, using Apify's platform-level free credits to get started.
- Default sources are YouTube and Amazon; Reddit is an opt-in extra. The tool tracks 30+ compounds including semaglutide, tirzepatide, BPC-157 and TB-500 plus brand aliases (Ozempic, Wegovy, Mounjaro).
- Each mention row carries sentiment (positive/neutral/negative + 0-1 score), intent (vendor-question, experience-report, dosage-question, side-effect, price-inquiry), and extracted vendor/brand mentions.
- Optional aggregate reports include TOP_COMPOUNDS, VENDOR_LEADERBOARD, SENTIMENT_BY_COMPOUND and TRENDING_COMPOUNDS_7D for week-over-week tracking.
- Useful for DTC supplement brands, market researchers and brand-risk teams monitoring unregulated peptide and GLP-1 demand signals.
- Set maxItemsPerSource low (e.g. 30) to keep a preview run cheap: mention rows cost $0.012 each, and with aggregates on (the default) up to 4 aggregate reports at $0.025 each are charged after them.

## How to use it

1. **Choose your sources and compounds** — Select which platforms to scan. YouTube and Amazon are enabled by default; Reddit is an opt-in extra. A source that is blocked is reported as blocked, never as zero results. Optionally narrow to compound categories like GLP-1, healing, cosmetic or longevity, and add any custom vocabulary terms you want matched.
2. **Set the item limit** — Set maxItemsPerSource. Use a small number such as 30 for a low-cost preview run; raise it for fuller weekly scans once you've confirmed the output shape. Note that mention rows are charged first and aggregate reports are charged after mentions.
3. **Enable aggregates and trend tracking** — includeAggregates is on by default, generating the TOP_COMPOUNDS, VENDOR_LEADERBOARD and SENTIMENT_BY_COMPOUND reports. Schedule the actor and TRENDING_COMPOUNDS_7D reports week-over-week deltas across runs; the history lives in a named key-value store in your account (trendingStoreName).
4. **Copy the generated query and preview the shape** — The builder outputs a ready-to-run JSON config and a fixed example of the output rows (mention text, compounds, sentiment, intent, vendor/brand mentions) so you know exactly what fields to expect before spending anything.
5. **Run it live on the Apify actor** — Paste the config into the backing actor (constructive_calm/peptide-market-intel) on Apify and run it. The actor performs the live collection and Gemini enrichment and returns your real dataset on a pay-as-you-go basis.

## Example output

Real output captured on December 22, 2026 from the peptide-market-intel actor. Your results will differ.

| compounds | source | intent | sentiment | vendorMentions |
| --- | --- | --- | --- | --- |
| semaglutide | youtube | experience-report | positive |  |
| semaglutide | youtube | side-effect | neutral |  |
| BPC-157, TB-500 | youtube | experience-report | neutral | Marek Health |
| semaglutide | amazon | other | neutral |  |
| semaglutide | amazon | other | neutral |  |

## Free: run this yourself

YouTube search pages are public. The links open a search for each compound, and the script lists the title, view count and link of every video on the first results page.

Example values: semaglutide, tirzepatide, BPC-157. The form on the page fills in your own.

- [YouTube videos about semaglutide](https://www.youtube.com/results?search_query=semaglutide)
- [YouTube videos about tirzepatide](https://www.youtube.com/results?search_query=tirzepatide)
- [YouTube videos about BPC-157](https://www.youtube.com/results?search_query=BPC-157)

Python (pip install requests):

```python
import json, re, time, requests

def videos(x):
    if isinstance(x, list):
        for y in x:
            yield from videos(y)
    elif isinstance(x, dict):
        if "videoRenderer" in x:
            yield x["videoRenderer"]
        for y in x.values():
            yield from videos(y)

total = 0
for term in ["semaglutide", "tirzepatide", "BPC-157"]:
    html = requests.get("https://www.youtube.com/results", params={"search_query": term},
                        headers={"Accept-Language": "en"}, timeout=30).text
    data = json.loads(re.search(r"ytInitialData = (\{.*?\});</script>", html, re.S)[1])
    found = {v["videoId"]: v for v in videos(data)}
    for vid, v in found.items():
        title = "".join(r["text"] for r in v["title"]["runs"])
        print(term, "|", title, "|", v.get("viewCountText", {}).get("simpleText"), "|", "https://www.youtube.com/watch?v=" + vid)
    total += len(found)
    time.sleep(2)
print(total, "videos")
```

What this does not do. It covers YouTube only, the first page of results per compound, about 20 videos. It does not read Amazon or Reddit. YouTube's robots.txt asks crawlers to stay off search pages, so keep it to occasional personal use.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "sources": [
    "youtube",
    "amazon"
  ],
  "maxItemsPerSource": 50,
  "includeAggregates": true
}
```

## Key facts

- Grand View Research valued the global GLP-1 receptor agonist market at USD 66.4 billion in 2025 and forecasts 12.4% annual growth from 2026 to 2033. (Source: [Grand View Research](https://www.grandviewresearch.com/industry-analysis/glp-1-receptor-agonist-market))
- Semaglutide held 52.83% of GLP-1 receptor agonist market revenue in 2025, according to the same report. (Source: [Grand View Research](https://www.grandviewresearch.com/industry-analysis/glp-1-receptor-agonist-market))
- The actor tracks 30+ peptide compounds and their aliases across YouTube, Amazon and optional Reddit, with an experimental TikTok source disabled by default. (Source: [Peptide Market Intel on Apify](https://apify.com/constructive_calm/peptide-market-intel?fpr=v77kxu))
- The backing actor charges $0.012 per mention row and $0.025 per aggregate report, plus a start fee of $0.01 per GB of run memory ($0.01 at the default 1 GB). (Source: [Peptide Market Intel on Apify](https://apify.com/constructive_calm/peptide-market-intel?fpr=v77kxu))

## FAQ

### What is peptide market research data?

Peptide market research data is structured signal about consumer demand, sentiment and vendor reputation for peptide compounds such as semaglutide, tirzepatide, BPC-157 and GHK-Cu. Because much of the demand sits in unregulated gray-market and community channels, a large share comes from public discussion on platforms like YouTube, Amazon and Reddit rather than from clinical or regulatory databases alone.

### Does this tool return live peptide data in my browser?

No. It is a query builder. You pick sources, compound categories and item limits, and it produces a ready-to-run configuration plus a fixed example of the output shape so you know exactly what fields you'll get. You then run that query live on the backing Apify actor, which performs the actual collection and enrichment and returns the real dataset.

### How much does it cost to run the query?

Building and previewing the query here is free. The backing Apify actor is pay-as-you-go, and Apify's platform-level free credits let you start without adding a card. The actor charges $0.012 per mention row and $0.025 per aggregate report, plus a $0.01 start fee at the default 1 GB memory. Mention rows are charged first and the aggregate reports after them; always confirm current pricing on the actor's Apify page.

### Which peptide compounds and sources are covered?

The actor tracks 30+ compounds across categories like GLP-1, healing, GH-GHRP, cosmetic, sexual, nootropic and longevity, including semaglutide, tirzepatide, BPC-157 and TB-500 plus brand aliases such as Ozempic, Wegovy and Mounjaro. Default sources are YouTube and Amazon; Reddit is available as an opt-in extra, and there is an experimental TikTok option that is off by default.

### What sentiment and intent does each mention include?

Each mention row includes a sentiment object with a label (positive, neutral or negative) and a 0-1 confidence score, plus an intent classification: vendor-question, experience-report, dosage-question, side-effect, price-inquiry or other. Rows also carry resolved canonical compounds, raw aliases, and extracted vendor and brand mentions, so you can separate purchase intent from anecdotal experience reports.

### Can I track peptide demand trends week over week?

Yes. Schedule recurring runs with the same inputs and the actor produces a TRENDING_COMPOUNDS_7D aggregate (its history is kept in a named key-value store in your account) showing week-over-week mention-count deltas per compound. Other aggregates include TOP_COMPOUNDS (mention counts), VENDOR_LEADERBOARD (retailers with sentiment breakdown) and SENTIMENT_BY_COMPOUND for brand-risk monitoring. includeAggregates is on by default, so these reports are generated unless you turn it off.

### Who uses peptide market intelligence like this?

Typical users are DTC supplement and peptide brands, market-intelligence and competitive-intelligence teams, and brand-risk or pharmacovigilance analysts. They use community signal to gauge demand for emerging compounds (for example retatrutide), benchmark vendor reputation, and spot patient-reported side effects before they surface in formal channels.

### Is scraping Reddit and Amazon for this allowed?

The actor collects publicly visible posts, video metadata and product listings, not private or login-gated content. As with any web data collection, you are responsible for complying with each platform's terms and applicable law, and for using the output for legitimate market-research purposes. The tool does not provide medical advice and should not be used to make clinical or dosing decisions.

### How is the sentiment and compound matching generated?

When enrichmentMode is set to full, the actor uses Gemini 3.5 Flash-Lite to disambiguate compounds (collapsing slang like 'sema' and 'tirz' to canonical names), classify sentiment with a confidence score, extract intent, and identify vendor and brand names. Setting enrichmentMode to raw skips AI enrichment and returns matched mentions without the sentiment and intent layers.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Google Patents search](https://datatooly.xyz/google-patents-search-builder/)
- [Clinical trials search](https://datatooly.xyz/clinical-trials-search/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
