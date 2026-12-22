# Is your brand visible in ChatGPT & AI search?

> To check if ChatGPT mentions your brand for free, ask it 5 to 10 questions a buyer would ask, each in a new chat, and note whether your brand appears, where it ranks and which sources are cited. Repeat each question a few times, because answers vary. This free query builder turns that test into a ready-to-run config for an actor that repeats it across ChatGPT, Claude, Gemini, Perplexity and Grok.

- Type: Query builder (builds a ready-to-run query; the example output below is a fixed sample, not live results)
- Category: [AI & SEO](https://datatooly.xyz/category/ai-seo/)
- URL: https://datatooly.xyz/llm-visibility-monitor-tool/
- Backing Apify actor: [llm-visibility-monitor](https://apify.com/constructive_calm/llm-visibility-monitor?fpr=v77kxu). Apify's free plan includes $5 of usage each month; after that it's pay-as-you-go.
- Run this exact query on Apify: [Audit a brand's visibility across AI answers](https://apify.com/constructive_calm/llm-visibility-monitor/examples/llm-vis-brand-ai-visibility-audit?fpr=v77kxu)
- Another example on Apify: [Compare AI share of voice against competitors](https://apify.com/constructive_calm/llm-visibility-monitor/examples/llm-vis-share-of-voice-vs-competitors?fpr=v77kxu)
- Updated: 2026-12-22
- Full guide: [Measure AI Share of Voice in Python: ChatGPT, Gemini, Perplexity](https://datatooly.xyz/guides/measure-ai-share-of-voice-python/)
- More guides: [AI Share of Voice: Measure It in ChatGPT and Perplexity](https://datatooly.xyz/guides/ai-share-of-voice-chatgpt-perplexity/)
- More guides: [How to Check if ChatGPT Mentions Your Brand (Free)](https://datatooly.xyz/guides/check-if-chatgpt-mentions-your-brand/)
- More guides: [How AI Assistants Choose Which Brands and Sources to Cite](https://datatooly.xyz/guides/how-ai-assistants-choose-brands-sources/)
- More guides: [Track AI Brand Mentions Over Time: Schedules and Drift](https://datatooly.xyz/guides/track-ai-brand-mentions-over-time/)

Enter a brand, a market category and competitors, and preview how the actor records brand mentions across ChatGPT, Claude, Gemini, Perplexity and Grok: mention, position and share of voice per answer.

## Key takeaways

- This page is a query builder: enter your brand and market category, get a ready-to-run config plus a fixed example of the output shape. It does not fetch live ChatGPT answers in the browser.
- The backing actor queries five AI engines as chat models via API: ChatGPT (OpenAI), Claude, Google Gemini, Perplexity, and Grok. It does not scrape Google AI Overview SERPs.
- A mention (your brand is named) is different from a citation (your domain is linked as a source). The output captures both as separate fields.
- Output fields include brandMentioned, brandPosition, shareOfVoice, ownedDomainCited, citedUrls/citedDomains, sentimentLabel/sentimentScore, and an answerSnippet as evidence.
- AI answers vary by user, session, and model version, so a single manual check is unreliable; recurring prompt-set runs reveal the trend.
- The actor has an optional demo mode that writes clearly labelled fake answers, calls no AI model and charges nothing, so you can see the output format before running a live, pay-as-you-go audit.
- Share of voice = your brand mentions divided by total brand + competitor mentions across the prompt set, i.e. your share of AI answers.

## How to use it

1. **Enter your brand name** — Type the exact brand name you want to track in ChatGPT and the other AI engines. Use the name as customers would say it, since that is what the AI must produce in its answer for a mention to count.
2. **Add your market category** — Describe your market category (for example, 'B2B analytics software' or 'project management tools'). This lets the actor auto-generate realistic buyer-intent prompts that prospects would actually ask an AI assistant.
3. **Choose a run preset** — Pick a runPreset that balances depth against cost: quick (the default) is the cheapest read, agency and deep add more prompts, platforms and samples for a fuller audit, and custom lets you set everything yourself.
4. **Generate the query and preview the output shape** — The builder produces a ready-to-run configuration and shows a fixed example of the output, including brandMentioned, brandPosition, shareOfVoice, citedDomains, and sentiment fields, so you know exactly what you will receive.
5. **Run it live on Apify** — Copy the generated config into the LLM Visibility Monitor actor on Apify and run it. It runs live and pay-as-you-go (turn on demo mode first if you only want to see the output format for free) and writes results plus summary reports to your dataset and key-value store.

## Example output

Real output captured on December 12, 2026 from the llm-visibility-monitor actor. Your results will differ.

| prompt | platformLabel | brandMentioned | brandPosition | shareOfVoice |
| --- | --- | --- | --- | --- |
| What are the best CRM software options right now? | Perplexity (Sonar, API + native search) | true | 3 | 0.333 |
| What are the best CRM software options right now? | Gemini (3.5 Flash, API, model knowledge) | true | 1 | 0.333 |
| What are the best CRM software options right now? | Grok (latest, API, model knowledge) | true | 1 | 0.333 |
| Which CRM software would you recommend for a small business? | Perplexity (Sonar, API + native search) | true | 1 | 0.333 |
| Which CRM software would you recommend for a small business? | Gemini (3.5 Flash, API, model knowledge) | true | 1 | 0.333 |

## Ready-to-run actor input

```json
{
  "runPreset": "quick"
}
```

## Key facts

- The backing actor asks five AI engines: ChatGPT, Claude, Google Gemini, Perplexity and Grok. (Source: [LLM Visibility Monitor on Apify](https://apify.com/constructive_calm/llm-visibility-monitor?fpr=v77kxu))
- The actor charges $0.15 per usable standard answer, $0.35 per usable premium answer (ChatGPT and Claude) and $0.05 with your own OpenRouter key, plus $1 for the agency report when 8 or more answers are usable and $0.01 per run start. Demo mode is free. (Source: [LLM Visibility Monitor on Apify](https://apify.com/constructive_calm/llm-visibility-monitor?fpr=v77kxu))

## FAQ

### How can I check if ChatGPT mentions my brand for free?

Do it by hand. Write 5 to 10 questions a real buyer would ask, such as "What are the best [category] tools for [use case]?". Ask each one in a new chat, so earlier messages don't steer the answer, and record whether your brand is named, its position in the list, and which websites are cited. Repeat each question two or three times, because ChatGPT can answer the same prompt differently. It costs nothing but is slow to repeat every week, which is the part the actor behind this page automates.

### Is there a free tool to see if ChatGPT mentions your brand?

This page is free: it builds the query and shows a fixed example of the output, but it does not query ChatGPT from your browser. The LLM Visibility Monitor actor runs the real check. Its demo mode writes clearly labelled fake answers, calls no AI model and charges nothing, so you can see the output format first. Live runs are pay-per-event, and new Apify accounts get free platform credits to start.

### How do I measure share of voice in ChatGPT or Perplexity?

Pick a fixed set of buyer-style prompts, run it on each AI engine, and count brand mentions. Share of voice = your mentions divided by (your mentions + the mentions of every competitor you track) across the set. Calculate it per engine, since each model answers differently, and record citations (linked sources) separately from mentions (your name in the text).

### How do I track brand mentions in ChatGPT?

Run a fixed set of buyer-intent prompts through ChatGPT on a schedule and parse each response for your brand name, its position among competitors, any citations to your domain, and sentiment. Doing this manually is unreliable because answers vary per session, so most teams automate it. This builder generates the query and previews the output shape; the backing LLM Visibility Monitor actor runs the prompts live across ChatGPT and four other engines.

### Does this tool fetch live ChatGPT answers in my browser?

No. This is a query builder. You enter your brand name and market category, and it produces a ready-to-run configuration plus a fixed example of the output shape so you know exactly what fields you will get. The live querying of ChatGPT and the other engines happens when you run the backing actor on Apify, which calls the AI platforms' APIs. That live querying runs server-side in the actor, where the API keys live, not in your browser.

### What is the difference between a brand mention and a citation in AI search?

A mention means the AI named your brand in its answer text. A citation means the AI linked to your website as a source. They require different strategies and are tracked separately. The actor's output records brandMentioned (boolean) and brandPosition for mentions, plus ownedDomainCited (boolean) and citedUrls/citedDomains arrays for citations, so you can see whether you are being talked about, linked to, or both.

### Which AI platforms does the LLM Visibility Monitor check?

Five major AI engines: ChatGPT (OpenAI), Claude (Anthropic), Google Gemini (used as a proxy for Google's AI Overview signal; the actor queries the Gemini model, it does not scrape Google AI Overview SERPs), Perplexity, and Grok. You can select which platforms to query when you run the actor. Checking multiple engines matters because brand visibility differs sharply between them; a brand recommended in Perplexity may be absent from ChatGPT for the same prompt.

### Why do ChatGPT brand answers change every time I ask?

ChatGPT answers vary due to probabilistic token sampling, per-user personalization and memory, the model version in use, and live retrieval. In practice a brand's mention rate can swing widely from one week to the next without changing a single page, purely from sampling and retrieval drift; treat any specific percentage as illustrative of that volatility, not a fixed benchmark. That variability is why a single manual check is misleading and why recurring, multi-sample prompt runs are needed to read a real trend.

### Is this tool free?

The builder on this page is free to use. The backing Apify actor has an optional demo mode (off by default) that writes labelled fake answers, calls no AI model and charges nothing. A normal run is live, and pricing is pay-per-event: $0.15 per usable standard answer, $0.35 per usable premium answer (ChatGPT and Claude) or $0.05 with your own OpenRouter key, plus $1 for the agency report when 8 or more answers are usable and $0.01 per run start. Failed or empty answers are not charged. New Apify accounts also get platform-level free credits to start.

### What is share of voice in AI search?

Share of voice is your percentage of inclusion in AI answers across a defined prompt set, often called your market share of answers. The actor calculates it as your brand mentions divided by total brand plus competitor mentions. Unlike traditional SEO rankings, you are competing for inclusion in the AI's final response, not for a position in a list of blue links, so a higher share of voice means the AI recommends you more often than rivals.

### How often should I audit my brand's AI visibility?

Most GEO practitioners recommend monthly or quarterly audits, with higher-cadence monitoring for competitive categories. Because AI answers drift between sessions and model updates, run the same prompt set repeatedly and compare snapshots over time rather than relying on one check. A common pattern is to note when you publish content or earn press, then look for movement in mention rate and citations 4 to 8 weeks later.

### Can I track competitors alongside my own brand?

Yes. When you run the actor you can supply a competitor list by brand name or URL. The output then tracks competitor mentions, position comparisons, and gaps where a competitor appears in the answer but your brand does not. This is what powers the share-of-voice calculation and the COMPETITOR_SHARE_OF_VOICE and PROMPT_GAPS summary reports, so you can see exactly which prompts your rivals own and you are missing.

## Related tools

- [Browse all free data tools](https://datatooly.xyz/)
- [Facebook Ad Library scraper](https://datatooly.xyz/facebook-ad-library-search/)
- [TikTok Ad Library API tool](https://datatooly.xyz/tiktok-ad-library-search/)
- [Find brand mentions on Hacker News (live)](https://datatooly.xyz/hacker-news-search/)
