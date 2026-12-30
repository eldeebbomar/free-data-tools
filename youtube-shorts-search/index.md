# YouTube Shorts Scraper — find viral Shorts by channel or keyword

> YouTube Shorts Scraper Pro is an Apify actor that scrapes Shorts by channel handle, keyword, hashtag or Short URL, auto-detecting each input line. It reads YouTube's own internal data API with no login, API key or daily quota and returns view, like and comment counts plus two computed metrics: viralScore (views divided by channel subscribers; above 1 means the Short beat the channel's audience) and engagementRate ((likes + comments) divided by views).

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Social & Community](https://datatooly.xyz/category/social-community/)
- URL: https://datatooly.xyz/youtube-shorts-search/
- Backing Apify actor: [youtube-shorts-scraper-pro](https://apify.com/constructive_calm/youtube-shorts-scraper-pro?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scrape YouTube Shorts by keyword search](https://apify.com/constructive_calm/youtube-shorts-scraper-pro/examples/yt-shorts-by-keyword?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [Scrape YouTube Shorts Data: Exact Views, Likes & Comments](https://datatooly.xyz/guides/scrape-youtube-shorts-data/)

Enter channels, keywords, hashtags or Short URLs and preview the YouTube Shorts records the actor returns: views, likes, comments, viralScore and engagementRate.

## Key takeaways

- Accepts four input types on one list — channel handle (@MrBeast), keyword ("cooking tips"), hashtag (#asmr), or a direct Short URL — and auto-detects each line, so no mode switching is needed.
- Reads YouTube's internal data API, the same one the website uses. In our sample rows, large comment counts are round numbers such as 20,000, so treat those as approximate.
- Requires no API key, no OAuth, and no login, and is not subject to the official API's daily quota.
- Adds two computed metrics calculated by the actor, not supplied by YouTube: viralScore (views ÷ channel subscribers) and engagementRate ((likes + comments) ÷ views).
- An optional flag pulls comments (maxComments default 20). Video downloads are not possible at the moment: since December 2026 YouTube asks for a sign-in or bot check before it hands over the file.
- Public data only, fetched through residential proxies; $2.50 per 1,000 Shorts with no start fee.

## How to use it

1. **Add your inputs** — Put one or more lines in the required startUrls list — any mix of channel handles (@MrBeast), keywords ("cooking tips"), hashtags (#asmr), or direct Short URLs. Each line is auto-detected.
2. **Set scope and recency** — Choose maxResults per input (default 10), optionally set publishedAfter to a date (YYYY-MM-DD) or a relative window like "7 days", and pick sortOrder: newest, popular, or oldest.
3. **Enable optional extras** — Turn on includeComments (with maxComments, default 20) to pull comments. Leave downloadVideos off: YouTube currently blocks video downloads.
4. **Run the actor** — Start the run on Apify. It queries YouTube's internal data API through residential proxies — no API key, login, or quota is needed.
5. **Collect the output** — Read the dataset: each Short returns videoId, url, title, description, hashtags, view, like and comment counts, durationSeconds, publishedAt, thumbnail, channel details, plus computed viralScore and engagementRate.

## Example output

Real output captured on December 22, 2026 from the youtube-shorts-scraper-pro actor. Your results will differ.

| title | channelName | viewCount | viralScore | engagementRate |
| --- | --- | --- | --- | --- |
| Guess The Flag | MrBeast | 214823937 | 0.4038 | 0.01511 |
| Beast Games: Season 3 | MrBeast | 3045374 | 0.0057 | 0.04475 |
| Can You Cut It Perfectly in Half? | MrBeast | 56094473 |  | 0.01445 |
| Angry Birds in Real Life | MrBeast | 25735296 | 0.0484 | 0.01793 |
| Can Arnold Schwarzenegger Guess the Weight? | MrBeast | 98795322 | 0.1857 | 0.02171 |

## Free: run this yourself

YouTube shows Shorts by channel, keyword or hashtag without an account. For a channel, the script reads YouTube's own feed, which gives exact view counts for its latest Shorts.

- [Open the Shorts tab of @MrBeast](https://www.youtube.com/@MrBeast/shorts)

Python (pip install requests):

```python
import re, requests
import xml.etree.ElementTree as ET

NS = {"a": "http://www.w3.org/2005/Atom", "m": "http://search.yahoo.com/mrss/"}
total = 0
for handle in ["MrBeast"]:
    page = requests.get(f"https://www.youtube.com/@{handle}/shorts", timeout=30).text
    channel_id = re.search(r'"externalId":"(UC[\w-]{22})"', page)[1]
    # UUSH + the channel ID without its UC prefix is the playlist of that channel's Shorts
    feed = requests.get("https://www.youtube.com/feeds/videos.xml", params={"playlist_id": "UUSH" + channel_id[2:]}, timeout=30)
    feed.raise_for_status()
    shorts = ET.fromstring(feed.content).findall("a:entry", NS)
    for s in shorts:
        print(s.find("a:published", NS).text[:10], s.find(".//m:statistics", NS).get("views"), "views |", s.find("a:title", NS).text, "|", s.find("a:link", NS).get("href"))
    total += len(shorts)
print(total, "Shorts")
```

What this does not do. The feed holds the newest 15 Shorts of a channel and has no equivalent for keywords or hashtags. It carries no comment counts. YouTube's robots.txt asks crawlers to stay off the feed address, so keep it to occasional personal use.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "startUrls": [
    "@MrBeast"
  ],
  "maxResults": 10,
  "sortOrder": "newest"
}
```

## Key facts

- The YouTube Data API v3 has a default quota of 10,000 units per day for most endpoints. Searches (search.list) have their own limit. (Source: [YouTube Data API: quota costs](https://developers.google.com/youtube/v3/determine_quota_cost))
- By default the YouTube Data API v3 allows 100 search.list calls per day. (Source: [YouTube Data API: quota costs](https://developers.google.com/youtube/v3/determine_quota_cost))
- The YouTube Data API v3 requires an API key or OAuth 2.0 credentials to make requests. (Source: [YouTube Data API: getting started](https://developers.google.com/youtube/v3/getting-started))
- YouTube Shorts can be up to 3 minutes long. (Source: [YouTube Help: three-minute Shorts](https://support.google.com/youtube/answer/15424877))
- viralScore (views ÷ channel subscribers) and engagementRate ((likes + comments) ÷ views) are computed by the actor itself and are not fields returned by YouTube. (Source: [YouTube Shorts Scraper Pro on Apify](https://apify.com/constructive_calm/youtube-shorts-scraper-pro?fpr=v77kxu))

## FAQ

### How is this different from the official YouTube Data API v3?

The official API needs an API key or OAuth, and by default allows 100 searches a day plus 10,000 quota units a day for other calls. This actor reads YouTube's internal data API instead, so it needs no key, has no daily quota, and returns only Shorts.

### Do I need a YouTube or Google API key?

No. The actor authenticates nothing on YouTube's side — no API key, no OAuth, and no login. You only need an Apify account to run it.

### What inputs can I give it?

A startUrls list is the only required field. Each line can be a channel handle like @MrBeast, a keyword like "cooking tips", a hashtag like #asmr, or a direct Short URL. The actor auto-detects the type of each line, so you can mix them freely.

### Are the view and like counts exact or estimated?

The actor returns the numbers from the same internal data source youtube.com uses. View and like counts come back as full integers. Large comment counts can be rounded: our sample rows include values such as 20,000 and 8,000, so treat those as approximate.

### What are viralScore and engagementRate?

They are the actor's own computed metrics, not values from YouTube. viralScore is views divided by the channel's subscriber count (above 1 means the Short outperformed the channel's audience; above 5 is a breakout), and engagementRate is (likes + comments) divided by views. They are provided as convenience analytics on top of the raw fields.

### Can it download the actual Short video?

Not at the moment. Since December 2026 YouTube asks for a sign-in or bot check before it hands over the video file, and the actor does not get around that. The downloadVideos option still exists so saved inputs keep working, but it returns no file and you are not charged for one.

### How do I control how many results and how recent they are?

Set maxResults per input (default 10), publishedAfter as either a date (YYYY-MM-DD) or a relative window like "7 days", and sortOrder as newest, popular, or oldest.

### What does it cost to run?

$2.50 per 1,000 Shorts and $0.40 per 1,000 comments, with no start fee. The actor collects public data only.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [LinkedIn profile scraper](https://datatooly.xyz/linkedin-profile-lookup/)
- [Threads profile scraper](https://datatooly.xyz/threads-profile-search/)
- [Threads keyword monitor](https://datatooly.xyz/threads-keyword-monitor/)
- [Reddit search tool](https://datatooly.xyz/reddit-search-builder/)
