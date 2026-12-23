# Understat xG football analytics

> Understat xG data is expected-goals football data: xG, xA, npxG, xGChain and xGBuildup for players, teams and single shots in six leagues. understat.com has been offline since 3 November 2026, but its figures for 2014/15 to 2025/26 can still be exported from an archive with the Apify actor behind this page. Season 2026/27 comes from a new provider with a different xG model.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Sports Analytics](https://datatooly.xyz/category/sports-analytics/)
- URL: https://datatooly.xyz/understat-football-stats/
- Backing Apify actor: [understat-football-analytics](https://apify.com/constructive_calm/understat-football-analytics?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Export Premier League 2024/25 player xG and xA (50 players)](https://apify.com/constructive_calm/understat-football-analytics/examples/understat-epl-player-xg-season?fpr=v77kxu)
- Another example on Apify: [Export the EPL 2024/25 team xG table with PPDA and xPoints](https://apify.com/constructive_calm/understat-football-analytics/examples/understat-epl-team-table-xg-ppda?fpr=v77kxu)
- Updated: 2026-12-23
- Full guide: [Understat xG Data Export: Site Offline, What Still Works](https://datatooly.xyz/guides/understat-xg-data-export/)

understat.com has been offline since 3 November 2026. The actor does not need it: seasons 2014/15 to 2025/26 come from an archive of Understat's own figures, and 2026/27 is live data from a new provider with a different xG model.

Build a query for Understat xG data: xG, xA, npxG and goals per player, team, match or shot, for six European leagues from 2014/15 on.

## Key takeaways

- understat.com is offline. It has shown a "We will come back soon" page since 3 November 2026, and still did on 23 December 2026.
- The Apify actor behind this page does not need the site. It returns Understat's own figures for 2014/15 to 2025/26 from an archive, with the same fields and IDs.
- Understat covered six leagues: EPL, La Liga, Bundesliga, Serie A, Ligue 1 and the Russian Premier League (RFPL), from the 2014/15 season.
- Player rows hold xG, xA, npxG (non-penalty xG), xGChain and xGBuildup, plus minutes, goals and assists.
- Expected-goals models differ between providers. Season 2026/27 comes from a new provider, so do not mix it with older Understat numbers in one analysis.

## How it works

### What the dataset contains

One row per player per season, plus team tables, match lists, shot-level records, situation splits and player careers. Player rows carry xG, xA, npxG, xGChain and xGBuildup next to minutes, goals, assists, shots and key passes. In 2026/27, xGChain and xGBuildup are empty.

### Leagues and seasons

The Premier League, La Liga, Bundesliga, Serie A, Ligue 1 and the Russian Premier League from 2014/15. Seasons are identified by their start year, so "2025" means 2025/26. The Russian Premier League 2025/26 stops on 2 November 2025.

### Current status

understat.com has served a placeholder page since 3 November 2026, and the actor no longer reads it. Seasons up to 2025/26 are Understat's own figures from an archive. Season 2026/27 comes from a new provider with a different xG model, so do not compare it with older seasons.

## How to use it

1. **Pick a mode** — league_players returns one row per player and season. The other modes return team tables, match lists, team breakdowns and player careers.
2. **Set leagues and seasons** — Enter league codes such as EPL or La_liga, and seasons by start year from 2014 to 2026. 2025 means 2025/26.
3. **Build the query** — The tool assembles the run input and shows a fixed example of the rows. It does not fetch data in your browser.
4. **Run it on Apify** — Paste the input into the understat-football-analytics actor and start the run. It needs no proxy. You pay per row and can export JSON, CSV or Excel.
5. **Keep to one xG model** — Do not join 2026/27 rows to older seasons in one series. They come from different providers with different xG models.

## Example output

Real output captured on December 23, 2026 from the understat-football-analytics actor. Your results will differ.

| name | team | xG | goals | xA |
| --- | --- | --- | --- | --- |
| Erling Haaland | Manchester City | 28.795 | 27 | 5.508 |
| Thiago | Brentford | 24.69 | 22 | 3.45 |
| Antoine Semenyo | Bournemouth,Manchester City | 12.837 | 17 | 4.13 |
| Ollie Watkins | Aston Villa | 18.828 | 16 | 2.816 |
| João Pedro | Chelsea | 15.724 | 15 | 3.984 |

## Ready-to-run actor input

```json
{
  "mode": "league_players",
  "leagues": [
    "EPL"
  ],
  "seasons": [
    "2025"
  ],
  "maxResults": 50
}
```

## Key facts

- understat.com showed only a "We will come back soon" page when we checked on 23 December 2026. The page was last changed on 3 November 2026. (Source: [understat.com](https://understat.com/))
- The archive of Understat figures for 2014/15 to 2025/26 holds 24,341 matches, 610,927 shots and 11,233 players. (Source: [Understat actor on Apify](https://apify.com/constructive_calm/understat-football-analytics?fpr=v77kxu))

## FAQ

### Is Understat down?

Yes. understat.com has shown a "We will come back soon" page since 3 November 2026, and it was still there when we checked on 23 December 2026. The page gives no return date. The export tool on this page works without the site.

### What is Understat xG data?

It is expected-goals data for football. Expected goals (xG) gives every shot a scoring probability from 0 to 1. Understat published it for players, teams, matches and single shots, along with xA (expected assists), npxG (non-penalty xG), xGChain and xGBuildup.

### Which leagues and seasons are covered?

Six competitions: the English Premier League (EPL), Spanish La Liga, German Bundesliga, Italian Serie A, French Ligue 1 and the Russian Premier League (RFPL), from 2014/15 to the current season, 2026/27. Seasons are named by their start year, so "2025" means 2025/26. The Russian Premier League 2025/26 stops on 2 November 2025.

### Can I still export Understat data?

Yes, but not from understat.com, which has no statistics to read while it shows its placeholder page. The Apify actor behind this page returns Understat's own figures for 2014/15 to 2025/26 from an archive. You pay per row, for example $0.0008 per player-season and $0.0006 per shot, plus small fees per run, league-season and match.

### What fields does a league_players row have?

One row per player and season, with xG, xA, npxG, xGChain and xGBuildup, plus minutes played, goals, assists, shots, key passes, appearances, position and cards. In 2026/27 rows, xGChain and xGBuildup are empty; the new provider's versions are in xGChainV2 and xGBuildupV2 and follow another definition.

### What are xGChain and xGBuildup?

Both credit a player for the possessions they took part in. xGChain adds up the xG of every possession the player was involved in. xGBuildup does the same but leaves out the shot and the key pass, so it shows who helps build the move rather than who finishes it.

### What shot-level data is there?

For each shot: x/y pitch coordinates, the xG value, the situation (such as open play, set piece or penalty), the body part, the result and the final score of the match. This is the data behind Understat's shot maps.

### Can I compare 2026/27 with older seasons?

No. Season 2026/27 comes from a new provider with its own xG model. On matches that both sources cover, xG is about 9% lower per team and match, and xA about 19% lower per player. Compare players within 2026/27, or within the seasons up to 2025/26.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Fantasy Premier League API query builder](https://datatooly.xyz/fpl-intelligence-tool/)
- [Hacker News search](https://datatooly.xyz/hacker-news-search/)
- [App Store top charts](https://datatooly.xyz/app-store-top-charts/)
