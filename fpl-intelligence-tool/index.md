# Fantasy Premier League data & picks

> The Fantasy Premier League API is the set of public JSON endpoints under fantasy.premierleague.com/api/ (bootstrap-static for players, entry/{id}/event/{gw}/picks/ for a manager's squad). It has no CORS header, so browsers can't call it directly. This builder maps your inputs (mode, gameweek, top-N) to a ready-to-run query and previews the output shape; run it live on the actor.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Sports Analytics](https://datatooly.xyz/category/sports-analytics/)
- URL: https://datatooly.xyz/fpl-intelligence-tool/
- Backing Apify actor: [fpl-intelligence](https://apify.com/constructive_calm/fpl-intelligence?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Get FPL gameweek captain, transfer and differential picks](https://apify.com/constructive_calm/fpl-intelligence/examples/fpl-gameweek-captain-transfer-picks?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [FPL API Price Change Data in Python: The Official 2026/27 Fields](https://datatooly.xyz/guides/fpl-api-price-change-data-python/)
- More guides: [FPL API Endpoints: Complete Reference for 2026/27](https://datatooly.xyz/guides/fpl-api-endpoints-reference/)
- More guides: [FPL Fixture Difficulty (FDR) from the API in Python](https://datatooly.xyz/guides/fpl-fixture-difficulty-api/)
- More guides: [FPL Live Gameweek Points from the API: Picks Math](https://datatooly.xyz/guides/fpl-live-gameweek-points-api/)
- More guides: [Find Your FPL Manager ID and Pull Your Team History](https://datatooly.xyz/guides/fpl-manager-id-team-history-api/)

Pick a mode and gameweek and preview the ranked captain, transfer and differential picks the actor computes from the official Fantasy Premier League API.

## Key takeaways

- The Fantasy Premier League API is a free, unofficial set of public JSON endpoints under fantasy.premierleague.com/api/ with no official documentation.
- The FPL API sends no Access-Control-Allow-Origin header, so direct browser fetch() calls are blocked by CORS and need a server or proxy.
- This page is a query builder: it maps your inputs to a ready-to-run config and shows a fixed example output shape, not live results.
- Common endpoints: bootstrap-static/ for all players and teams, and entry/{manager_id}/event/{event_id}/picks/ for a manager's gameweek squad.
- The backing Apify actor (constructive_calm/fpl-intelligence) runs the call server-side across modes like gameweek_picks and manager_dashboard.
- The actor is pay-per-event with no free events: a weekly picks run costs $0.06 at the default 1 GB memory. Apify's free plan includes $5 of usage a month.
- FPL's data is free for non-commercial use; check Premier League terms before any monetised project.

## How to use it

1. **Choose a mode** — Pick what you want from the Fantasy Premier League API. The default mode is gameweek_picks (top captain, transfer, and differential candidates); manager_dashboard builds a specific manager's season view, combining picks, history, and transfers data keyed off entry/{manager_id}/.
2. **Set the gameweek and parameters** — Enter the gameweek number (event_id), for example 1, and set picksTopN (how many ranked rows to return, e.g. 20). For manager modes, also supply your manager ID found before '/history' in your FPL URL.
3. **Build and preview the query** — The builder assembles a ready-to-run config and shows a fixed example of the output shape, such as a captain_pick row with player, fixture, pickScore, and reasonTags. This is a preview, not live data, because the FPL API blocks browser CORS.
4. **Copy the config** — Copy the generated JSON input. It is the exact input the backing actor expects, so there is no guesswork translating endpoints or query parameters yourself.
5. **Run it live on the actor** — Paste the config into the constructive_calm/fpl-intelligence actor on Apify and run it. The actor calls the FPL API server-side (avoiding CORS) and returns real rows. A weekly picks run costs $0.06.

## Example output

Real output captured on December 22, 2026 from the fpl-intelligence actor. Your results will differ.

| player | type | rank | pickScore | reasonTags |
| --- | --- | --- | --- | --- |
| B.Fernandes | captain_pick | 1 | 76 | good_form, set_piece_taker, home_advantage, xgi_leader, high_ep_next, current_dreamteam |
| Haaland | captain_pick | 2 | 74 | good_form, set_piece_taker, xgi_leader, high_ep_next, current_dreamteam |
| Barnes | captain_pick | 3 | 69.3 | good_form, set_piece_taker, home_advantage, high_ep_next, current_dreamteam |
| Calvert-Lewin | captain_pick | 4 | 63.4 | good_form, set_piece_taker, xgi_leader, high_ep_next |
| Groß | captain_pick | 5 | 58.9 | set_piece_taker, easy_fixture, current_dreamteam |

## Free: run this yourself

The Fantasy Premier League API is open: no key and no login for public data. These commands ask it directly for the mode you picked.

curl:

```bash
curl -o fpl.json "https://fantasy.premierleague.com/api/bootstrap-static/"
```

Python (pip install requests):

```python
import requests

API = "https://fantasy.premierleague.com/api/"
data = requests.get(API + "bootstrap-static/", timeout=30).json()
teams = {t["id"]: t["short_name"] for t in data["teams"]}
# ep_next is FPL's own expected points for the next gameweek
players = [p for p in data["elements"] if p["status"] == "a"]
players.sort(key=lambda p: float(p["ep_next"] or 0), reverse=True)
for p in players[:20]:
    print(p["web_name"], teams[p["team"]], p["now_cost"] / 10, "expected:", p["ep_next"], "form:", p["form"], "owned %:", p["selected_by_percent"])
print(len(players), "available players")
```

What this does not do. The API does not allow calls from other websites, so the script runs on your computer and not on this page. It lists FPL's own numbers and simple sums of them; it does not pick a team for you.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "gameweek_picks",
  "picksTopN": 20
}
```

## Key facts

- The Fantasy Premier League API base URL is https://fantasy.premierleague.com/api/, with the bootstrap-static/ endpoint returning all players, teams, and gameweek summaries. (Source: [FPL API: bootstrap-static](https://fantasy.premierleague.com/api/bootstrap-static/))
- The FPL API returns no Access-Control-Allow-Origin header, so a page on another website cannot read it from the browser. (Source: [FPL API: bootstrap-static](https://fantasy.premierleague.com/api/bootstrap-static/))
- A manager's gameweek squad comes from entry/{manager_id}/event/{event_id}/picks/, returning active_chip, automatic_subs, entry_history, and a picks array. (Source: [FPL API: example picks response](https://fantasy.premierleague.com/api/entry/1000000/event/1/picks/))
- The FPL API is public but not officially documented. (Source: [FPL Intelligence on Apify](https://apify.com/constructive_calm/fpl-intelligence?fpr=v77kxu))
- A weekly picks run on the backing actor costs $0.06 at the default 1 GB memory: a $0.01 start fee plus $0.05 for the picks. There are no free events. (Source: [FPL Intelligence on Apify](https://apify.com/constructive_calm/fpl-intelligence?fpr=v77kxu))

## FAQ

### What are the main FPL API endpoints?

All sit under https://fantasy.premierleague.com/api/: bootstrap-static/ (players, teams, gameweeks), fixtures/ (add ?event={gw} for one gameweek), element-summary/{player_id}/ (a player's fixtures and history), event/{gw}/live/ (live player stats), entry/{manager_id}/ (manager profile), entry/{manager_id}/history/, entry/{manager_id}/event/{gw}/picks/ (a squad), entry/{manager_id}/transfers/, leagues-classic/{league_id}/standings/, event-status/ and dream-team/{gw}/. Each returned HTTP 200 on 2026-10-14. They are undocumented and send no CORS header, so call them server-side.

### Is there an official Fantasy Premier League API?

There are public JSON endpoints under https://fantasy.premierleague.com/api/, but no official documentation or supported, published list of them. The community treats it as an unofficial API: you can paste bootstrap-static/ into a browser address bar and get JSON back. Because it is undocumented, endpoints and response fields can change without notice, so build defensively and validate responses.

### Is the Fantasy Premier League API free to use?

The FPL endpoints themselves are free and require no API key for public data, but community guidance is that they are intended for non-commercial use only. If your project earns money, review the Premier League's terms first. The backing Apify actor used here is separate and charges per event.

### Why can't I call the FPL API directly from my browser?

The Fantasy Premier League API does not return an Access-Control-Allow-Origin header, so browsers block cross-origin fetch() calls under the CORS policy. Server-to-server requests and mobile clients are not restricted by CORS, so the fix is to call FPL from a backend or proxy. That browser limitation is exactly why this page is a query builder, not a live fetcher.

### How do I get a manager's picks for a gameweek?

Use the endpoint https://fantasy.premierleague.com/api/entry/{manager_id}/event/{event_id}/picks/, where manager_id is the team ID and event_id is the gameweek number. It returns active_chip, automatic_subs, entry_history, and the picks array (each with element ID, captain/vice flags, and position). The backing actor's manager_dashboard mode goes further than this one endpoint: it combines picks with the manager's history, transfers, and live-points data to build a season view.

### How do I find my FPL manager ID?

Sign in at fantasy.premierleague.com, open 'Pick Team', then 'View Gameweek history'. Your manager ID is the number in the URL right before '/history'. You can also hit the authenticated /api/me/ endpoint and read the 'entry' field. That ID is what you plug into entry/{manager_id}/ endpoints to fetch picks, history, and transfers.

### What does the bootstrap-static endpoint return?

https://fantasy.premierleague.com/api/bootstrap-static/ is the summary endpoint: it returns every Premier League player (with points, price, status, ownership, and match stats), all teams, the list of gameweeks/events with summary stats like average and highest score, and the game's general settings. It's the usual starting point for any FPL data project before you query manager-specific endpoints.

### What is the difference between this builder and the Apify actor?

This page builds and previews a query: you choose a mode, gameweek, and top-N, and it shows a ready-to-run config plus a fixed example of the output shape. It does not return live data in your browser, because the FPL API blocks CORS. The backing Apify actor, constructive_calm/fpl-intelligence, actually runs the request server-side and returns real rows.

### How much does the backing FPL actor cost?

The Apify actor is pay-per-event. A weekly picks run costs $0.06 at the default 1 GB memory: a $0.01 start fee plus $0.05 for the gameweek picks. Other modes have their own prices. The actor has no free events, but Apify's free plan includes $5 of usage a month. Confirm current pricing on the actor's Apify Store page before running.

### Can I get historical FPL seasons from the API?

The live FPL API mostly exposes the current season; deep historical data is not a single documented endpoint. The backing actor includes a historical_seasons mode covering past seasons (per its README, 2016-17 through the current season) for model training, pulled from a community GitHub archive rather than the live API and charged per season-gameweek pair. For the live API alone, you would archive bootstrap-static and picks data yourself each gameweek.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Understat xG stats](https://datatooly.xyz/understat-football-stats/)
- [Hacker News search](https://datatooly.xyz/hacker-news-search/)
- [App Store top charts](https://datatooly.xyz/app-store-top-charts/)
