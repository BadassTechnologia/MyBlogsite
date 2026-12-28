---
title: "AI Token Cost Calculator"
date: 2026-12-18
category: ai
excerpt: "Estimate AI API spend from input, output and cached tokens, then scale the result to a monthly budget."
draft: true
---

{add banner image here}

Estimate AI API spend from input, output and cached tokens, then scale the result to a monthly budget.

A request with a short customer question can send thousands of tokens behind the scenes. System instructions, previous turns, tool schemas and retrieved passages can all contribute to usage. A cost estimate should use the metered request and the pricing rows that apply to it. Start with one request, then compare your estimate with an actual usage report before projecting a month.

## Copy the token cost calculator

Use one row for each billable token category. Put the token count per request in column B and the price per million tokens in column C. The prices below are fictional USD rates. Use zero for a category you do not use. The token counts in the input rows should be mutually exclusive. A provider may report cached tokens as a subset of total input or as separate fields. Read the field definitions before entering figures.

| Row | A — Category | B — Tokens per request | C — USD per million | D — Cost per request |
| --- | --- | ---: | ---: | --- |
| 2 | Uncached input | 1500 | 2 | =B2*C2/1000000 |
| 3 | Cache reads | 3500 | 0.20 | =B3*C3/1000000 |
| 4 | Cache writes | 0 | 2.50 | =B4*C4/1000000 |
| 5 | Billed output | 600 | 8 | =B5*C5/1000000 |
| 6 | Total token cost |  |  | =SUM(D2:D5) |
| 7 | Requests per month | 20000 |  |  |
| 8 | Monthly token cost |  |  | =D6*B7 |

The example costs $0.003 in uncached input, $0.0007 in cache reads and $0.0048 in output. That comes to $0.0085 per request, or $170 at 20,000 requests. Keep the per-request figures unrounded until you compute the monthly total. Add separate tool, storage, capacity or infrastructure charges afterward if they apply. The calculation estimates consumption at the entered rates and usage levels.

## Separate cache writes from hits

If a stable 3,500-token prefix is billed as ordinary input, it costs $0.007 at the example input rate. A cache read costs $0.0007 at the example read rate. A cache write costs $0.00875 at the example write rate. Compare all three outcomes. To estimate a mixed workload, count requests by cache outcome or use weighted average token counts. For 100 requests with 80 reads, ten writes and ten uncached prefixes, enter 2,800 read tokens, 350 write tokens and 350 uncached prefix tokens per average request. Add always-uncached request content to that last figure. AWS and Anthropic document plan-specific caching behavior, so check eligibility, minimum lengths and expiry before assuming a hit rate.

## Count the full workflow

A single user action may start several model requests. A support workflow might classify a message, fetch an account record and use a second call to compose an answer. Estimate each model call at the applicable rate and add them. Use actual retry counts rather than applying a multiplier to both requests and their already-retried usage. Count internal testing separately if it comes from the same budget.

| Workload stage | What to measure |
| --- | --- |
| Classification | Prompt and output usage on each attempt |
| Retrieval and answer | Retrieved passages included in the prompt, output usage and tool charges |
| Retry or fallback | Calls actually billed, including any change in model or service mode |
| Review | Completed results, rejected results and any human review cost you track |

If the first model costs $0.003 per call and the answer model costs $0.012, a single successful path costs $0.015 before separate fees. If the answer model needs fifty extra retries per thousand workflows, that adds $0.60 per thousand. If 900 of those workflows produce an accepted result, the combined $15.60 in model charges works out to about $0.0173 per accepted result. This metric helps distinguish lower rates from lower cost for the finished job.

## Compare batch and interactive prices fairly

A batch price is useful when the result can arrive on the service's batch schedule and the model and features you need are supported. Use the published batch unit prices for each eligible category. If you already entered a discounted rate, skip applying a second discount. Keep real-time jobs on a separate line. You may have a low-cost nightly workflow and a higher-cost interactive path for the same model. Estimate the volume on each before choosing a budget.

Watch for pricing thresholds or service modes tied to the length of a request. Group requests into buckets if crossing a threshold changes the rate. An average prompt can hide a smaller set of much longer requests that account for a large share of the invoice. For document-heavy workflows, compare typical files with a long-file case and record how many requests you expect in each group.

## Reconcile the estimate with actual usage

1. **Pin the rates.** Record the provider, model identifier, region, date and service mode beside the input values.
2. **Measure representative calls.** Include short, ordinary and long cases. Record metered input, cache and output fields before rounding.
3. **Reproduce a bill subtotal.** Select a short period and compare your result with the provider's report. Investigate mismatches by category.
4. **Estimate the next period.** Use separate low, expected and high scenarios for volume, output length and cache behavior.
5. **Track accepted work.** Check whether prompt compression or a different model changes the quality, retry rate or review time alongside cost.

## Frequently asked questions

### Should I use character count or word count?

Use provider metering or a supported tokenizer for the model. Word counts can help you budget before implementation, but tokenization depends on the input and on how the provider accounts for chat formatting, tools and other data.

### Are reasoning tokens included?

Check the model's pricing and usage schema. If the billed output total already includes them, use that total once. If the provider charges them separately, give them their own row and use its published rate.

### What if the service bills per thousand tokens?

Divide the corresponding token count by 1,000 instead of a million, or multiply the posted per-thousand rate by 1,000 before entering it in the calculator. Use the same currency and unit throughout. Keep separately billed per-call fees outside the token formula.

## References

- [AWS — Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [AWS — Prompt caching in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [Anthropic — Pricing and token categories](https://platform.claude.com/docs/en/about-claude/pricing)
