---
title: "Incrementality Testing: How to Tell Whether an Ad Created a Sale"
date: 2026-12-04
category: marketing
excerpt: "Plan an ad holdout, calculate incremental sales and compare the result with the profit you need to justify the spend."
draft: true
---

{add banner image here}

Your ad dashboard credits a campaign with 200 purchases. Some of those customers may have bought anyway. Others may have seen the ad and ordered later through another route. If you want to know what the campaign added, compare total purchases among people eligible for the campaign with purchases among a comparable group held out from it.

Start with **one campaign, one outcome and a decision you can write down before launch**. If your platform can randomly assign eligible users to treatment and control, check whether the study has enough volume to measure the smallest result that would change your spending. If a user holdout is unavailable, a geographic experiment can help when you have enough comparable markets and reliable sales data. If the evidence only supports a before-and-after comparison, label the result accordingly and use it to plan a better test.

This guide uses 2027 as a planning horizon. Platform documentation was checked December 4, 2026. The examples use fictional orders and U.S. dollars. They show how to interpret a result and make a budget decision, rather than predicting the return from any particular campaign.

## What does an incrementality test measure?

An incrementality test estimates the outcomes caused by a change, such as running a campaign. The comparison you want is what would have happened to the same audience in the same period if the campaign had been absent. You cannot directly observe both outcomes for one person. Assigning comparable groups to different conditions gives you a way to estimate the missing comparison.

Attribution answers a separate reporting question. It credits conversions based on rules about interactions, timing and available data. Those rules help you understand which ads are associated with reported orders. A customer who clicks your brand ad before making a planned purchase may be counted as attributed under those rules. A holdout asks whether eligible customers make more purchases when the campaign is running than when it is withheld. An experiment can also capture some additional sales that the normal ad report does not credit, depending on which outcomes the study measures.

The comparison should preserve the other activity you want included in the baseline. If treatment and control still receive ordinary email and organic content, the result addresses the effect of adding the campaign to that mix. It does not tell you what would happen if those channels disappeared or if campaign spending doubled. Define the business conditions before starting so you can describe the result accurately when the test ends.

## Choose a design that fits your data

| Design | What changes | When it can work | What to check |
| --- | --- | --- | --- |
| Randomized user holdout | One group is eligible for ads and the other is held out | You have enough eligible users and can measure comparable outcomes | Assignment, holdout enforcement and which conversions the platform records |
| Randomized geographic test | Some markets get a campaign or spend change and others keep baseline activity | You can isolate delivery by market and track outcomes by geography | Number and size of markets, geographic leakage and simultaneous promotions |
| Matched market comparison | Similar markets have different campaign conditions | Random assignment is unavailable and pre-period trends can be assessed | Differences between markets and other changes that could explain the result |
| Before-and-after reading | The same market is observed before and after launch | You need a directional diagnostic or a baseline for a later test | Seasonality, inventory, pricing and events that changed with the campaign |

Google Ads documentation describes user-based and geography-based Conversion Lift studies and says the feature is unavailable in some accounts. Check eligibility and the measurement options in your account before including a platform feature in your plan. Geography-based approaches can use offline data in supported setups, but you still need a consistent way to connect sales to markets and time periods. Read the settings and data definitions for the study you are actually able to run.

A user-level test generally compares assigned groups. Some eligible treatment users may never receive an impression. Comparing only people who happened to see the ad with all other people can introduce differences in shopping behavior or delivery likelihood. Keep the assignment definition in the report and follow the study's stated analysis method. If you report an effect for eligible users, say so. That effect can be useful for a decision about whether to run the same campaign under similar delivery conditions.

In a market test, the unit assigned to treatment is the market. A spreadsheet may contain thousands of orders, but each order does not represent a separate randomized assignment. Ask the analyst how they will account for market-level differences and uncertainty. If you have very few markets, historical stability and balanced groups become especially important, and some effects may be too small to distinguish from ordinary variation.

## Write the decision rule before buying impressions

Start with an outcome you can count consistently in both groups. For an online store, that could be completed purchase events deduplicated by order ID. Decide how to handle cancellations, returns, repeated customers and orders that arrive after the ad flight. Specify whether you count orders or customers. Someone who purchases twice counts differently in each measure. If you care about first orders, confirm how the study distinguishes a new customer from an existing one.

Then estimate the smallest lift that would matter. Divide planned campaign spend by the contribution you expect from an additional order before ad costs. In a fictional case, spend of $4,500 and contribution of $45 per order require 100 extra orders to cover spend. Contribution is the amount left after costs that vary with the order. Use a figure appropriate to the products and returns you expect. If the product mix changes, different orders may contribute different amounts, making incremental contribution a better endpoint than total order count.

Ask whether the planned groups and duration can measure a result of that size. An analyst can use baseline conversion rates, the expected number of eligible users or markets and a meaningful effect size to plan the test. For a platform-run study, check eligibility, budget and volume requirements in that account. If the study could detect only a much larger change than the one that matters, revise the design, change what decision you expect it to support, or use the run to check measurement readiness. Avoid spending on a test simply because the dashboard offers a switch for it.

Write down the spending threshold, test dates, outcome and interpretation rule. In the example, the brand might decide to scale only if the measured effect is comfortably above 100 incremental orders and the uncertainty range supports that judgment. A result near 100 could call for a repeat. A result well below it could lead to a change in creative, audience or product economics before another test. Document what you would do if you see a wide interval that includes both a loss and a gain. That outcome should have a plan, too.

[Image suggestion: Diagram showing random assignment, eligible ad delivery in treatment, a holdout in control and total purchase measurement in both groups.]

## Worked example: calculate the sales the campaign added

Imagine the platform randomly assigns 20,000 eligible users to each group. During the measurement period, 630 treatment users make a qualifying first purchase and 500 control users do the same. Each user is counted once. Assume the groups are measured consistently and ad spend is $4,500. These are illustrative counts for explaining the arithmetic. A real result needs the experiment's estimate of uncertainty and checks on implementation.

| Measure | Calculation | Result |
| --- | --- | ---: |
| Treatment purchase rate | 630 divided by 20,000 | 3.15% |
| Control purchase rate | 500 divided by 20,000 | 2.50% |
| Absolute lift | 3.15% minus 2.50% | 0.65 percentage points |
| Relative lift | 0.65 percentage points divided by 2.50% | 26% |
| Estimated incremental first purchases in treatment | Rate difference multiplied by 20,000 | 130 |
| Cost per incremental first purchase | $4,500 divided by 130 | $34.62 |
| Estimated contribution after ads | 130 multiplied by $45, minus $4,500 | $1,350 |

If the ad dashboard credited 200 first purchases, the attributed cost per first purchase would be $22.50. The experiment's estimated cost per incremental first purchase is $34.62. Each figure reflects the method used to count purchases. In this example, only the incremental estimate is used to compute the expected extra contribution from the campaign.

With unequal group sizes, do not subtract the raw counts. First calculate each rate. Then multiply the difference by the size of the treatment group to express the estimate for that group. If the experiment uses adjustments or assigns at a level such as household or market, follow the method specified in the study. The simple table illustrates the calculation under equal assignment and complete outcome measurement, and it does not replace a platform's supported estimate.

Suppose the study reports an uncertainty interval of 70 to 190 incremental purchases. This range is fictional and illustrates a decision, rather than a confidence interval computed from the table. At 70 purchases, contribution after spend is negative $1,350. At 190, it is positive $4,050. The point estimate is profitable under the example assumptions, but the range includes outcomes below the 100-purchase break-even. You might repeat or extend a future study designed for better precision instead of committing to a large spending increase now.

## Check the test before interpreting lift

Run a preflight check. Confirm that treatment and control refer to the correct campaign, that both are measured with the same conversion definition, and that the control is excluded from the intended exposure. In a geographic design, examine whether ad delivery can reach people who move across the boundary. Check how online orders are assigned to regions and whether returns follow the same rule. Make sure teams responsible for promotions, inventory and pricing know the dates so changes can be logged.

While the test is live, check delivery and data quality separately from the result. If spend is far below plan, the test could measure a weaker intervention than you intended. If a tracking change means sales disappear from one group, investigate that before interpreting the gap. A large imbalance or inconsistent data should trigger a review of the documented assignment and measurement setup. If you change the design mid-run, record when and why, and reassess which conclusions the modified study can support.

Avoid repeatedly looking at early lift results and stopping as soon as they reach a favorable level. Agree on a duration and a reporting date or use an analysis plan that accounts for sequential checks. Conversions can arrive after impressions or clicks, so check the lag that matters for the conversion window. For a long purchase cycle, a brief ad flight may require a longer observation period. If you have to stop early because inventory runs out or the data fail, report the interruption and explain its effect on the decision.

## Turn the result into a spending decision

After the study closes, review the treatment, baseline and outcome definitions first. Report the estimate, uncertainty, spend and contribution assumptions on one page. If the outcome is above your break-even level and the uncertainty is acceptable for your decision, increase spending in a step and check whether costs and inventory still hold. The next spending level can reach a different group of customers or change how often they see the ad, so the first experiment is evidence for the tested conditions.

If the result is below your threshold, check whether you delivered the intended campaign and measured the desired outcome. A campaign with too little delivery can be a different problem from one with reliable delivery and little measurable lift. A test with a wide interval can still tell you that additional evidence is required. Keep the data and conditions needed to make a subsequent comparison, including promotions and measurement changes that affected the baseline.

Start with the campaign whose spending decision is closest. Write its break-even number, identify a group you could hold out, and check whether you can count comparable outcomes for both groups. If you cannot answer those questions before launching, improve the measurement plan first. A test is useful when the result changes what you choose to do with the next dollar.

## References

- [Google Ads Help, About Conversion Lift and study types](https://support.google.com/google-ads/answer/12003020)
- [Google Ads Help, Understanding user-based Conversion Lift measurement](https://support.google.com/google-ads/answer/14102450)
