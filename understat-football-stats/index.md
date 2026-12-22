# Understat xG football analytics

> **understat.com has been offline since 3 November 2026.** Every page on it returns a "We will come back soon" placeholder, so none of the data described here can be exported at the moment, by our actor or by any other scraper. This page will be updated when the source returns.

> Understat published expected-goals data (xG, xA, npxG, xGChain and xGBuildup) for players, teams, matches and shots in six European leagues, from the 2014/15 season on. The site has been offline since 3 November 2026, so there is currently no way to export it. This page is a reference for what the data contained.

- Type: Source offline since 3 November 2026 (reference page; nothing can be exported at the moment)
- Category: [Sports Analytics](https://datatooly.xyz/category/sports-analytics/)
- URL: https://datatooly.xyz/understat-football-stats/
- Updated: 2026-12-22
- Full guide: [Understat xG Data: Offline Since November 2026](https://datatooly.xyz/guides/understat-xg-data-export/)

What the Understat xG data covered: xG, xA, npxG and goals per player, team, match or shot, for six European leagues. The source is offline, so nothing can be exported at the moment.

## Key takeaways

- understat.com is offline. It has shown a "We will come back soon" page since 3 November 2026, and still did on 22 December 2026.
- No tool can export new Understat data while the site is down. The Apify actor behind this page is marked as under maintenance.
- Before it went offline, Understat covered six leagues: EPL, La Liga, Bundesliga, Serie A, Ligue 1 and the Russian Premier League (RFPL), from the 2014/15 season.
- Player rows held xG, xA, npxG (non-penalty xG), xGChain and xGBuildup, plus minutes, goals and assists.
- Expected-goals models differ between providers, so do not mix old Understat numbers with another source in one analysis.

## About the data

### What the dataset contained

Understat published one row per player per season, plus team tables, match lists, shot-level records, situation splits and player careers. Player rows carried xG, xA, npxG, xGChain and xGBuildup next to minutes, goals, assists, shots and key passes.

### Leagues and seasons

It covered the Premier League, La Liga, Bundesliga, Serie A, Ligue 1 and the Russian Premier League from 2014/15. Seasons were identified by their start year, so "2025" meant 2025/26.

### Current status

understat.com has served a placeholder page since 3 November 2026. The query builder and the links to run the actor have been removed from this page until the source returns.

## Key facts

- understat.com showed only a "We will come back soon" page when we checked on 22 December 2026. The page was last changed on 3 November 2026. (Source: [understat.com](https://understat.com/))
- The backing Apify actor is marked as under maintenance while the source is offline. (Source: [Understat actor on Apify](https://apify.com/constructive_calm/understat-football-analytics?fpr=v77kxu))

## FAQ

### Is Understat down?

Yes. understat.com has shown a "We will come back soon" page since 3 November 2026, and it was still there when we checked on 22 December 2026. The page gives no return date. We removed the links to run the export tool from this page until the site is back.

### What is Understat xG data?

It is expected-goals data for football. Expected goals (xG) gives every shot a scoring probability from 0 to 1. Understat published it for players, teams, matches and single shots, along with xA (expected assists), npxG (non-penalty xG), xGChain and xGBuildup.

### Which leagues and seasons did Understat cover?

Six competitions: the English Premier League (EPL), Spanish La Liga, German Bundesliga, Italian Serie A, French Ligue 1 and the Russian Premier League (RFPL), from the 2014/15 season onward. Seasons are named by their start year, so "2025" means 2025/26.

### Can I still export Understat data?

Not from the live site. While understat.com shows its placeholder page there are no statistics to read, so any tool that depends on the site has nothing to return. If you saved an export earlier, that file still works. The Apify actor behind this page is marked as under maintenance.

### What fields did a league_players row have?

One row per player and season, with xG, xA, npxG, xGChain and xGBuildup, plus minutes played, goals, assists, shots, key passes, appearances, position and cards.

### What are xGChain and xGBuildup?

Both credit a player for the possessions they took part in. xGChain adds up the xG of every possession the player was involved in. xGBuildup does the same but leaves out the shot and the key pass, so it shows who helps build the move rather than who finishes it.

### What shot-level data did Understat have?

For each shot: x/y pitch coordinates, the xG value, the situation (such as open play, set piece or penalty), the body part, the result and the score at that moment. This is the data behind Understat's shot maps.

### Can I replace Understat numbers with another xG source?

You can switch source, but do not mix the two in one analysis. Each provider uses its own model, so the same shot can get a different xG value. Pick one source and rebuild the whole series from it.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Fantasy Premier League API query builder](https://datatooly.xyz/fpl-intelligence-tool/)
- [Hacker News search](https://datatooly.xyz/hacker-news-search/)
- [App Store top charts](https://datatooly.xyz/app-store-top-charts/)
