# Understat xG Data Export: Site Offline, What Still Works

> Understat has been offline since November 2026. How to still export its xG data up to 2025/26, what covers 2026/27, and why the old scraping scripts fail.

- URL: https://datatooly.xyz/guides/understat-xg-data-export/
- Author: Omar Eldeeb (https://datatooly.xyz/about/)
- Published: 2026-06-30
- Updated: 2026-12-23
- Free tool: [Understat xG football analytics](https://datatooly.xyz/understat-football-stats/)
- Run this exact query on Apify: [Export Premier League 2024/25 player xG and xA (50 players)](https://apify.com/constructive_calm/understat-football-analytics/examples/understat-epl-player-xg-season?fpr=v77kxu)
- Another example on Apify: [Export EPL 2024/25 shots with xG and coordinates (first 500)](https://apify.com/constructive_calm/understat-football-analytics/examples/understat-epl-season-shots-heatmap?fpr=v77kxu)
- Tags: python, datascience, api, football

You can't export xG data from understat.com today: the site has been offline since 3 November 2026. Understat's own figures for 2014/15 to 2025/26 still exist in an archive. The Apify actor described below exports them. Understat never had an official public API, and the inline-JSON method in this guide is historical.

## Status of Understat, 22 December 2026

| Check | Result |
|---|---|
| Home page, `/league/EPL`, `/league/EPL/2023`, one player page, one match page | HTTP 200, all with the same "We will come back soon" page |
| `Last-Modified` header on that page | 3 November 2026 |
| `teamsData`, `playersData` or `datesData` in the HTML | Not present |
| Archived copy of `/league/EPL` from [5 December 2025](https://web.archive.org/web/20251205202937/https://understat.com/league/EPL) | All three variables present |
| Archived copy from [17 January 2026](https://web.archive.org/web/20260117171510/https://understat.com/league/EPL) | None of the three present |

So two separate things are broken. The site is offline, and the inline-JSON method had already stopped matching the pages by January 2026, months before the site went down. The R package ggfootball records the same change: its 0.3.0 [release notes](https://cran.r-project.org/web/packages/ggfootball/news/news.html) say it "Migrated Understat scraper from HTML parsing to AJAX API calls."

Because a notice page comes back with HTTP 200, a script that only checks the status code will not notice the outage. Check for the data itself.

This guide doesn't describe the newer AJAX route, because it can't be tested while the site is offline. I also don't know whether or when Understat will return.

## What the data covered

Understat ([understat.com](https://understat.com)) covered six leagues, the Premier League, La Liga, Bundesliga, Serie A, Ligue 1 and the Russian Premier League, from the 2014/15 season. It published expected goals (xG) and related numbers per team, player and shot:

| Page | Variable in the old HTML | What it held |
|---|---|---|
| `/league/<LEAGUE>/<SEASON>` | `datesData` | Every fixture with team-level xG |
| `/league/<LEAGUE>/<SEASON>` | `teamsData` | Season table with xG, xGA, npxG and PPDA |
| `/league/<LEAGUE>/<SEASON>` | `playersData` | Per-player xG, xA, shots and key passes |
| `/match/<MATCH_ID>` | `shotsData`, `rostersData` | Every shot with xG, coordinates, situation and result; line-ups |

`/player/<PLAYER_ID>` pages held one player's match-by-match and shot data.

## How the old inline-JSON method worked (historical)

Until late 2025, each page shipped a near-empty table and a `<script>` block that filled it:

```js
var teamsData = JSON.parse('\x7B\x221\x22\x3A\x7B\x22id\x22\x3A\x221\x22...');
```

The data was a JSON string with its characters escaped as `\xNN` byte sequences. Scrapers read it in four steps:

1. Find the `<script>` tag containing the variable.
2. Slice out the string between `('` and `')`.
3. Turn the `\x` escapes back into characters with `.encode("utf-8").decode("unicode_escape")`.
4. Parse the result with `json.loads()`.

`unicode_escape` decodes bytes as latin-1, so accented names came out garbled unless you re-encoded to latin-1 and decoded as UTF-8.

## The old Python script, for reference only

**This script does not work today.** Against the live site it stops with `playersData not found`, because the page no longer contains the variable. It is kept to document the format, and because the decoding step still applies to pages saved before the change: on 22 December 2026 I ran that step on the archived page from 5 December 2025 and it returned 458 Premier League player rows.

```python
import json
import re
import requests
from bs4 import BeautifulSoup
import pandas as pd

HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; xg-export/1.0)"}

def get_understat_var(url: str, var_name: str):
    """Pull one JSON variable (e.g. 'playersData') out of an Understat page."""
    resp = requests.get(url, headers=HEADERS, timeout=20)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    for script in soup.find_all("script"):
        text = script.string or ""
        if var_name in text:
            # Grab the string passed to JSON.parse('...')
            start = text.index("('") + 2
            end = text.index("')", start)
            raw = text[start:end]
            # Turn \x7B etc. back into real characters, then parse.
            # NOTE: unicode_escape decodes bytes as latin-1, which mangles
            # accented names (Ødegaard, Sané). Re-encode latin-1 -> decode utf-8 to fix it.
            decoded = raw.encode("utf-8").decode("unicode_escape").encode("latin-1").decode("utf-8")
            return json.loads(decoded)
    raise ValueError(f"{var_name} not found at {url}")

def league_players(league: str, season: int) -> pd.DataFrame:
    url = f"https://understat.com/league/{league}/{season}"
    data = get_understat_var(url, "playersData")
    return pd.DataFrame(data)

if __name__ == "__main__":
    df = league_players("EPL", 2023)
    # Columns most people wanted for an xG export
    cols = ["player_name", "team_title", "games", "time",
            "goals", "xG", "assists", "xA", "shots", "key_passes",
            "npg", "npxG"]
    df = df[cols]
    # Numeric fields arrive as strings — cast the xG ones
    for c in ["xG", "xA", "npxG"]:
        df[c] = pd.to_numeric(df[c])
    df.sort_values("xG", ascending=False, inplace=True)
    df.to_csv("epl_2023_xg.csv", index=False)
    print(df.head(10).to_string(index=False))
```

Two details matter if you have saved pages to decode:

- The numeric fields (`xG`, `xA`, `shots`) are **strings**. Cast them before you do math.
- In Node, `JSON.parse` rejects `\x` escapes, so convert the `\xNN` sequences to bytes and decode those as UTF-8 first.

## The tools on this site

I built an [Understat query builder](https://datatooly.xyz/understat-football-stats/) and the [Understat xG and shot data actor](https://apify.com/constructive_calm/understat-football-analytics?fpr=v77kxu) on Apify. The actor failed during the outage. Since 23 December 2026 it works again, because it no longer reads understat.com:

- **2014/15 to 2025/26:** Understat's own figures from a stored archive, with the same fields and the same player, team and match IDs. The Russian Premier League 2025/26 stops on 2 November 2025.
- **2026/27:** live data from a new provider, in the same row layout. The xG model is different (xG is about 9% lower per team and match, xA about 19% lower per player), so don't compare this season with older ones. Some fields are always empty, such as `xGChain`, `xGBuildup` and `deep`.

The actor is paid, from the first row: $0.0008 per player-season and $0.0006 per shot, plus small fees per run, per league-season and, for shots, per match. All 562 players of the Premier League 2024/25 cost $0.46, plus a start fee of $0.01 per GB of run memory. The actor's README lists the gaps in the archive.

## Summary

- Understat is offline, with a notice page dated 3 November 2026.
- Its figures for 2014/15 to 2025/26 can still be exported from an archive. For 2026/27 you need another provider, with another xG model.
- It never had an official public API.
- The inline `JSON.parse` method in older tutorials, including earlier versions of this one, stopped matching the site's pages between December 2025 and January 2026.
- If the site returns, check how the page loads its data before you reuse any older script.

## Related guides

- [FPL API Endpoints: Complete Reference for 2026/27](https://datatooly.xyz/guides/fpl-api-endpoints-reference/)
- [FPL Fixture Difficulty (FDR) from the API in Python](https://datatooly.xyz/guides/fpl-fixture-difficulty-api/)
- [FPL API Price Change Data in Python: The Official 2026/27 Fields](https://datatooly.xyz/guides/fpl-api-price-change-data-python/)
- [FPL Live Gameweek Points from the API: Picks Math](https://datatooly.xyz/guides/fpl-live-gameweek-points-api/)
- [Find Your FPL Manager ID and Pull Your Team History](https://datatooly.xyz/guides/fpl-manager-id-team-history-api/)
