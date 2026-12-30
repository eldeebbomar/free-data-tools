# Scan DEX pairs for MEV & sandwich risk

> This free query builder assembles a ready-to-run config for DEX sandwich-attack MEV data: pick a mode (scan-token, scan-pair or discover-mev), a chain and token or pool addresses, then preview the per-pair output, including sandwich_rate_24h, mev_risk_level and a gas, builder-tip and pool-fee breakdown. The backing Apify actor runs it, pay-as-you-go per pair scanned, and each row's data_availability map separates true zeros from unindexed data.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [Crypto & DeFi](https://datatooly.xyz/category/crypto-defi/)
- URL: https://datatooly.xyz/mev-pair-scanner-tool/
- Backing Apify actor: [mev-pair-scanner](https://apify.com/constructive_calm/mev-pair-scanner?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Scan a token's top DEX pools for MEV risk (Ethereum)](https://apify.com/constructive_calm/mev-pair-scanner/examples/mev-scan-token-top-pools-ethereum?fpr=v77kxu)
- Updated: 2026-12-30
- Full guide: [How to Check a DEX Pool's Sandwich Attack Rate (Python + API)](https://datatooly.xyz/guides/check-dex-pool-sandwich-attack-rate/)
- More guides: [How to Tell if a Token's Pool Is Getting Sandwiched Before You Swap](https://datatooly.xyz/guides/tell-if-token-pool-is-getting-sandwiched/)
- More guides: [What Slippage Should I Set to Avoid Sandwich Attacks?](https://datatooly.xyz/guides/what-slippage-to-set-to-avoid-sandwich-attacks/)

Live token and pool charts: [Defined](https://www.defined.fi/tokens?ref=CUKLU) (referral link — the site earns a share of trading fees if you sign up; not financial advice).

Pick a chain and token or pool addresses and preview the per-pool MEV and sandwich-attack metrics the actor returns, from risk level to fee breakdown.

## Key takeaways

- Builds a copy-paste-ready query and shows a fixed example of the output shape — it does not return live on-chain data in your browser.
- Output fields cover sandwich risk directly: sandwich_rate_24h, estimated_sandwich_attacks_24h, mev_risk_level, mev_to_total_fees_ratio_24h, and a fee_regime label.
- Three modes: scan-token (a token's top pools), scan-pair (specific pool addresses), and discover-mev (rank the most MEV-toxic pools on a chain).
- The backing actor pulls from Codex.io, which says it covers more than 80 networks, including Ethereum, Solana, Base, BSC and Arbitrum.
- The actor charges $0.01 per run and $0.05 per pool with MEV data; pools without MEV data are free. It has no free quota of its own, but Apify's free plan includes $5 of usage a month.
- A fee breakdown (base fees, priority fees, builder tips, pool/LP fees, L1 data fees) shows how much of a pool's trading cost is MEV leakage versus normal gas — though several fields are null by design (builder tips are zero on L2s like Base/Arbitrum, L1 data fees are null on L1 chains), which the per-row data_availability map flags.

## How to use it

1. **Pick a scan mode** — Choose scan-token to scan a token's top pools, scan-pair for specific pool addresses, or discover-mev to rank the most MEV-toxic pools on a chain. The default template uses scan-token on Ethereum.
2. **Set the chain and addresses** — Select a default_evm_chain (Ethereum by default) for bare 0x addresses, paste token addresses into tokens (or pool addresses into pairs). Solana base58 addresses auto-detect; use chain:address to override per row.
3. **Set a result cap** — Set max_results to limit how many pools are scanned (the actor caps a run at 20 pairs). Fewer pairs means a lower pay-as-you-go cost when you run it.
4. **Preview the output shape** — Review the fixed example output — sandwich_rate_24h, mev_risk_level, mev_to_total_fees_ratio_24h, the fees_24h breakdown, the per-row data_availability map, and safer_trading_windows_utc (which can be empty on persistently MEV-dominated pools) — so you know exactly which fields you'll get back.
5. **Run it live on the actor** — Copy the generated query and run it on the backing Apify actor, which is pay-as-you-go. The actor fetches the live per-pair MEV data; the builder does not.

## Example output

Real output captured on December 12, 2026 from the mev-pair-scanner actor. Your results will differ.

| token0_symbol | token1_symbol | exchange | mev_risk_level | sandwich_rate_24h |
| --- | --- | --- | --- | --- |
| USDC | USDt | UniswapV4 | high | 0 |
| SOL | USDC | Orca | high | 0 |
| PYUSD | USDS | UniswapV4 | low | 0.002688172043010753 |
| WETH | USDC | UniswapV3 | low | 0.00036643459142543056 |
| WETH | USDC | UniswapV3 | low | 0 |

## Free: run this yourself

GeckoTerminal has a public API that needs no key. The script reads the latest trades of each pool and counts wallets that bought and sold inside the same block, which is the usual footprint of a sandwich or arbitrage bot.

Example values: the PEPE token on Ethereum. The form on the page fills in your own.

curl:

```bash
curl "https://api.geckoterminal.com/api/v2/networks/eth/tokens/0x6982508145454ce325ddbe47a25d4ec3d2311933/pools"
```

Python (pip install requests):

```python
import time, requests

def get(path):
    for wait in (3, 15, 30, 60):   # the keyless API answers HTTP 429 when calls come quickly
        time.sleep(wait)
        r = requests.get("https://api.geckoterminal.com/api/v2/networks/eth" + path, timeout=30)
        if r.status_code != 429:
            break
    r.raise_for_status()
    return r.json()["data"]

pools = []
for token in ["0x6982508145454ce325ddbe47a25d4ec3d2311933"]:
    for p in get(f"/tokens/{token}/pools")[:3]:   # the token's top pools
        a = p["attributes"]
        print(a["name"], a["address"], "24h volume $", a["volume_usd"]["h24"], "liquidity $", a["reserve_in_usd"])
        pools.append(a["address"])

total = 0
for pool in pools:
    trades = [t["attributes"] for t in get(f"/pools/{pool}/trades")]   # up to 300 recent trades
    sides = {}
    for t in trades:
        sides.setdefault((t["block_number"], t["tx_from_address"]), set()).add(t["kind"])
    # one wallet buying and selling inside one block is the usual footprint of a sandwich or arbitrage bot
    bots = [k for k, v in sides.items() if len(v) == 2]
    print(pool, len(trades), "trades,", len(bots), "same-block round trips", bots[:3])
    total += len(trades)
print(total, "trades checked")
```

What this does not do. This is a hint, not a measured sandwich rate: it sees at most 300 recent trades per pool and cannot tell a sandwich from other bot trades. The keyless API also answers HTTP 429 when calls come quickly, so the script waits between them.

Last tested: December 30, 2026.

## Ready-to-run actor input

```json
{
  "mode": "scan-token",
  "default_evm_chain": "ethereum",
  "max_results": 20
}
```

## Key facts

- The backing actor gets its data from Codex.io, which says it covers more than 80 blockchain networks. (Source: [Codex documentation](https://docs.codex.io/llms.txt))
- The actor charges $0.01 per run, $0.05 per pool with MEV data and $0.02 per optional AI verdict. Pools without MEV data are delivered free, and there is no separate free quota. (Source: [MEV Pair Scanner on Apify](https://apify.com/constructive_calm/mev-pair-scanner?fpr=v77kxu))

## FAQ

### What is a DEX sandwich attack, in plain terms?

A sandwich attack is a three-transaction MEV pattern. A bot watching the mempool spots your pending swap, places a buy right before it to push the price against you, lets your trade execute at the worse price, then sells right after to pocket the difference. It only works on AMM-based DEXs, where trade size and slippage tolerance let the bot calculate its profit ceiling from your transaction.

### What does this tool actually return — live data or a query?

It returns a query, not live results. The builder assembles a ready-to-run config (mode, chain, token or pool addresses, max_results) and shows a fixed example of the output shape so you know what fields to expect. The underlying source is anti-bot and not CORS-open, so live scanning happens when you run the query on the backing Apify actor, not in your browser.

### Which fields describe sandwich and MEV risk in the output?

Per pool you get sandwich_rate_24h (share of transactions sandwiched), estimated_sandwich_attacks_24h (a 24-hour count), mev_risk_level (low/medium/high or null), mev_to_total_fees_ratio_24h (how much of fees flow to MEV builders), and fee_regime_24h (mev-dominated, gas-dominated, or pool-fee-dominated). A fees_24h object splits total cost into base fees, priority fees, builder tips, pool fees (labelled 'Pool fees (USD)', i.e. LP fees), and L1 data fees. Coverage is not uniform: builder tips are genuinely zero on L2s like Base/Arbitrum/Optimism/Polygon (so mev_to_total_fees_ratio_24h is then null), L1 data fees are null on L1 chains, and Solana coverage is per-pool — some pools return only the sandwich rate. Every row includes a data_availability map showing which fields populated for that pool.

### Which chains and data source does it cover?

The backing actor queries Codex.io's GraphQL index, which says it covers more than 80 blockchain networks, including Ethereum, Solana, Base, BSC, Arbitrum, Optimism, Polygon and Avalanche. Bare 0x addresses resolve via the default_evm_chain dropdown (defaults to Ethereum), Solana base58 addresses auto-detect, and an explicit chain:address prefix overrides the default per row.

### What are the three modes and when do I use each?

Use scan-token to discover and scan a token's top-volume pools when you only know the token. Use scan-pair when you already have specific pool/pair addresses and want direct analysis. Use discover-mev to rank the most MEV-toxic pools across selected chains by risk level, filtered by a minimum-liquidity threshold — useful for finding which pools to avoid before you trade.

### How can I actually avoid getting sandwiched when I trade?

Common defenses are setting a tight slippage tolerance (around 0.1% on stable pairs, 0.5-1% on liquid pairs), routing through a private RPC such as Flashbots Protect or MEV Blocker so your transaction skips the public mempool, and using MEV-protected aggregators like CoW Swap or 1inch Fusion. This scanner helps the planning side: spotting high-sandwich-rate pools and, when available, lower-MEV trading windows before you swap.

### Is the backing actor free, and what does a run cost?

The in-browser query builder is free. The actor charges $0.01 per run, $0.05 for each pool with MEV data and $0.02 for each AI verdict if you turn on the trader summary. Pools that Codex has no MEV data for are delivered free. There is no separate free quota in the actor, but Apify's free plan includes $5 of usage a month.

### Can it tell me the safest time of day to trade a pool?

Sometimes, when the data supports it. Each scanned pool includes safer_trading_windows_utc — the hours over the last 24 hours where the pool's MEV risk was 'low', derived from bars_hourly time-series data (OHLCV plus MEV and fee columns). Note this field is frequently empty: on persistently MEV-dominated pools — often the very high-risk pools you'd most want to time — there may be no low-risk hour, and the array comes back empty. When it does populate, combine it with sandwich_rate_24h and the fee regime label to time a trade into a lower-toxicity window.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [SEC EDGAR API tool](https://datatooly.xyz/sec-edgar-search/)
- [Crypto news scraper](https://datatooly.xyz/crypto-news-search/)
- [Fantasy Premier League data](https://datatooly.xyz/fpl-intelligence-tool/)
