# About Data Tooly

> Who builds Data Tooly, how its live tools and query builders differ, where the data comes from, plus the affiliate disclosure and privacy note.

- URL: https://datatooly.xyz/about/
- Updated: 2026-12-30

## Who builds it

Data Tooly is built and maintained by **Omar Eldeeb**, a data engineer who publishes 29 production data-extraction actors on the Apify Store under the handle `constructive_calm`. Every tool on this site sits in front of one of those actors, and every guide is written from the experience of building them.
- [Apify Store profile](https://apify.com/constructive_calm?fpr=v77kxu) (all actors)
- [GitHub](https://github.com/eldeebbomar)
- [DEV Community](https://dev.to/odeeb) (articles)

## What this site is

Data Tooly is a static collection of 29 free, no-login data tools grouped into 18 categories, plus 70 long-form [guides](https://datatooly.xyz/guides/). Each tool answers one concrete question about a public data source — what a company is hiring for, what an app ranks, what a Reddit search returns — and hands its exact configuration to an Apify actor when you need the same thing in bulk, on a schedule, or as clean JSON or CSV.

## Live tools vs. query builders

Every tool is exactly one of two kinds, and the page says which:
- **Live tool** (5 today): genuinely fetches real data in your browser. This is only possible when the source's public API allows cross-origin browser requests and needs no header a browser cannot send.

- **Query builder** (24 today): assembles a ready-to-run query and, where a sample is available, shows a fixed, bundled one that is labelled as example output: real rows captured on a stated date, or placeholder rows that only show the field shape. A builder never presents a static sample as results for what you typed. On 17 of them a “Free: run this yourself” block also turns the form into a link or a short script for the original source, with no Apify account.

When in doubt a tool is a builder. A source is only marked live after its browser access has been tested.

## Where the data comes from

The live tools call public sources directly from your browser — there is no server in between:- [Company Hiring Signals](https://datatooly.xyz/company-hiring-signals/) — reads the public Greenhouse Job Board API directly from your browser.
- [Search Hacker News by keyword](https://datatooly.xyz/hacker-news-search/) — reads the Algolia Hacker News search API (hn.algolia.com) directly from your browser.
- [App Store Top Charts](https://datatooly.xyz/app-store-top-charts/) — reads Apple's iTunes RSS top-chart feeds directly from your browser.
- [Search ClinicalTrials.gov live](https://datatooly.xyz/clinical-trials-search/) — reads the official ClinicalTrials.gov v2 API directly from your browser.
- [See any Shopify store's products](https://datatooly.xyz/shopify-store-products/) — reads each Shopify store's public /products.json endpoint directly from your browser.

The example tables on query-builder pages are fixed samples bundled with the site to show the output shape of the matching actor; each table says what its rows are. The actors themselves run on Apify and collect **public** data only; respect each source's terms when you use them.

## How these pages are tested

A **“Last tested”** date means something specific was run on that day. The date is not refreshed on its own, and nothing here is checked daily.
- **Tool pages.** Every link and script in a “Free: run this yourself” block is run against the original source with at least two sets of form values. The block and its date are only published if every one of those runs returned real rows. Links that need a browser are opened in Chrome without logging in. Sources that show nothing without a login, or that blocked the test, get no block.

- **Guides.** A guide's “Last tested” line says what was run on that date. If only part of the code was run, or it was run on saved sample rows instead of the live source, the line says so. A guide without that line has not had a dated re-test.

- **Example tables.** Tables captioned “Real output” hold rows captured from a run of the matching actor, with the capture date in the caption. Tools that return data about people show placeholder rows instead, and the caption says that too.

- **Offline or restricted sources.** When a source goes down or starts blocking access and that is confirmed, the page gets a dated notice.

Sources change without warning, so a page can be wrong between tests. To report an error, open an issue in the [site's GitHub repository](https://github.com/eldeebbomar/free-data-tools/issues) and say which page and which step failed.

## Affiliate disclosure

Links to apify.com on this site carry an affiliate parameter (`fpr=v77kxu`). If you sign up for Apify through one of them, the site may earn a commission from Apify at no extra cost to you; those links are marked `rel="sponsored"`. Separately, Omar Eldeeb publishes the actors the tools link to, so running them on Apify's pay-as-you-go pricing also generates revenue for the author. The browser tools themselves are free and stay free.
On crypto pages only — the tools [Search & export Cointelegraph crypto news](https://datatooly.xyz/crypto-news-search/) and [Scan DEX pairs for MEV & sandwich risk](https://datatooly.xyz/mev-pair-scanner-tool/), plus their guides — links to Defined (defined.fi), a DEX token-chart and trading app, carry the referral code `ref=CUKLU`. If you sign up through one of them, the site earns a share of the trading fees Defined collects from you, at no extra cost to you. These links are marked as sponsored, appear nowhere else on the site, and are not financial advice: crypto trading is high-risk and you can lose money.

## Privacy

Data Tooly uses **Google Analytics 4** to count visits and see which pages are useful; Google Analytics sets cookies in your browser for this. Through the same Google Analytics tag it also records five kinds of clicks: opening a link to apify.com, opening a referral-partner link on the crypto pages, copying a tool's query, pressing a tool's run button, and going from a guide to its tool. It also records when the small “Run this exact query on Apify” suggestion box at the bottom of tool and guide pages is shown or closed. Those events carry only the tool's name, the apify.com or partner page a link points to (never a token or pool address you typed), where on the page the click happened, and whether the tool is live; what you type into a tool is never sent to Google Analytics. If you close the suggestion box, or open an apify.com link from a page, the site remembers that in your browser's local storage (nothing is sent anywhere) so the box does not show again. Google Analytics is not loaded at all in automated browsers (those that report `navigator.webdriver`). There are no accounts, no sign-up, no forms and no newsletter. The site is static with no backend of its own: what you type into a tool is processed in your browser and, for live tools, sent directly to the public source listed above — it is not collected or stored by this site.

## Contact

Found a bug or an inaccurate claim? Open an issue or reach out via [GitHub](https://github.com/eldeebbomar).
