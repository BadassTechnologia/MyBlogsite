---
title: "Marketing Mix Modeling for Small Teams: What Data Do You Actually Need?"
date: 2026-12-04
category: marketing
excerpt: "Build a weekly media and sales dataset, spot gaps that undermine a model, and decide whether marketing mix modeling can support your next budget decision."
draft: true
---

{add banner image here}

You have two years of ad invoices, a sales export, and a spreadsheet of promotions. You want to know whether you should move money from paid social to search. Before fitting a marketing mix model, check whether those channels ever changed independently, whether the records use the same calendar, and whether you can explain why sales moved during a promotion. A model can produce an answer even when the available data cannot distinguish the channels.

Start with **one business outcome, a consistent time series, media spend and delivery, and a record of the events that affect both marketing and sales**. Build one row per week for a national model or one row per market and week for a geographic model. Count the missing periods, check for independent movement in the channels, and identify changes in how the outcome was measured. This audit can tell you whether to model now, combine inputs, or collect better evidence first.

This guide uses 2027 as a planning horizon. Documentation was checked December 4, 2026. All numbers in the worked examples are illustrative.

## What a marketing mix model can help you decide

A marketing mix model, usually called an MMM, relates changes in an aggregate business outcome to media and other inputs. The outcome could be completed orders or revenue. Inputs could include advertising delivery, discounts, distribution, holidays or other observable conditions. The model can estimate how an outcome changes with media activity under a stated set of assumptions. That estimate can help a team compare budget scenarios or decide where to run a more focused test.

You do not need a record of every person who saw an ad. You do need consistent totals and a reason to believe the model can separate causes that move together. Higher search spending and higher sales might coincide because the ads influenced sales, because demand created more searches, or because both things happened. A useful dataset lets you investigate alternatives such as a promotion that started the same week. A model with a strong fit to historical revenue can still give an uncertain channel estimate.

Define the decision before adding columns. A small team could ask whether it has enough evidence to keep funding prospecting at its current level, or whether a higher spend scenario merits a test. A request to rank every channel, placement and creative needs considerably more information. A tightly framed question gives you a reason to check the relevant rows and measure whether a model result would actually change what the team does.

## The minimum data to gather

| Data | Practical starting point | What to verify |
| --- | --- | --- |
| Outcome | Completed orders, subscriptions or revenue by week and market where available | Returns, tax, duplicates, outages and changes in the source system |
| Media spend | Finance-reconciled spend by channel and the week it was delivered | Currency, credits, agency fees and differences between invoice and delivery weeks |
| Media activity | A consistent measure such as impressions or clicks for each modeled channel | Definition, reporting breaks, and whether an absent record means zero delivery |
| Other marketing actions | Promotion dates, discount depth, price or distribution changes when relevant | Whether the action is something your team chooses or a background condition |
| Background conditions | Selected demand, calendar, or external variables with a plausible relationship to the decision | Coverage, timing and whether the variable may itself be shaped by advertising |
| Context and evidence | Notes on outages and changes, plus results of any lift studies | Which period, locations and campaigns each piece of evidence covers |

Use your order or finance system for the outcome if it covers the business question. A sum of ad platform conversions can double-count purchases credited by several vendors. It also inherits each vendor’s attribution rules. If your outcome is net revenue, write what you deduct and how you handle cancelled orders. Decide whether refunds are applied to the original order week or the refund week, then keep the treatment consistent. If two systems do not agree, choose a source of truth and explain the difference.

Spend is needed to relate model estimates to a budget. Delivery is often a more direct input for the amount of advertising the audience received. A week with higher spend can buy fewer impressions when auction prices rise. Record both where possible. Use the measure that describes each channel consistently through time. Do not combine impressions and clicks in one column or replace an unavailable historical measure with another without flagging the break. Google’s Meridian documentation also describes an option to model reach and frequency when those data are available at compatible time and geography levels.

## How much history is enough?

Meridian’s data guidance gives starting rules of thumb of at least two years of weekly data for geographic models and three years for national models. It also recommends at least three years if only monthly data are available. These are framework-specific planning guidelines. The amount of information depends on the number of markets, the movement in media inputs, and the question you want to answer. About 104 complete national weeks do not guarantee that you can distinguish six channels that always run together. Conversely, reducing the number of modeled decisions can make existing data more useful for a narrower question.

Weekly data often balance campaign timing against noisy daily variation. If you aggregate by week, use one boundary for every source. For example, decide whether a week begins Monday or Sunday and whether market dates are local. Extract the same interval from sales, media and promotions. Check the first and last periods for partial weeks. When marketing and sales can be matched by geography, use market boundaries you can apply consistently across sources. A media report for one city and a revenue report for an entire state may need a common geographic definition before either can be modeled together.

More history can include more variation, but older periods may describe a substantially different business. If the product range, sales channel or measurement system changed, mark the boundary. First check whether the periods can be made comparable. If you keep both eras, document how the model handles the change and whether the estimate is sensitive to excluding older rows. A shorter stable period can reveal an honest limit on what you can conclude.

## Assemble a weekly table you can audit

1. **Create a complete calendar.** Generate the weeks and, if relevant, the markets that should exist. Join each source to those keys. Confirm one row per key in each source before joining so you do not multiply sales when an export contains several campaign lines.
2. **Record measurement definitions.** Keep a short data dictionary with source, units, owner and date convention. Mark when a source changed how it reports an event. Save the raw extracts or arrange for another team member to reproduce them.
3. **Keep zeros distinct from unknowns.** Enter zero delivery only when you have evidence a campaign did not run. Leave an export failure or unknown value flagged for investigation. A missing week filled with zero can look like a useful experiment to a model even though the campaign was still live.
4. **Reconcile the totals.** Compare monthly media spend to finance and the outcome to its system of record. Explain known differences, such as fees excluded from ad delivery reports or a refund that landed after month-end. Track changes to historical extracts when a source backfills its data.
5. **Record external and commercial events.** Add dates and market coverage for promotions, stockouts, major pricing changes and distribution shifts. Ask whether the event could change sales and whether it also affected media. Some factors are important even when the available record cannot be used as a clean model input.

For example, a campaign manager might report $7,200 of spend for one week while finance books $7,920. If finance includes a 10% agency fee, the gap is $720. Decide whether to report media-only or all-in costs for the budget decision, then use a consistent definition across the model and the decision worksheet. If the two figures differ because finance booked several weeks in one invoice, match costs to delivery weeks before comparing them with the outcome.

[Image suggestion: Sample market-week table with an explicit zero, a missing delivery cell, and a stockout flag.]

## Check whether channels have separate signals

Plot each channel’s spend and delivery next to the outcome and write down when major changes happened. Look for weeks or markets where one channel changed while another stayed similar. Review whether those differences came from routine campaigns, measurement breaks or decisions that also affected the outcome. If two channels rise and fall together across almost every usable row, the model has little evidence to assign their shared movement to either one individually.

Imagine a brand adds paid social and online video on the same dates throughout two years. Both double during each promotion, then fall back together. There are many rows, but the data provide little separate evidence for the two channels. The team might model them together as one spending bucket if it can make a combined budget decision. If it needs to choose between the channels, it could plan staggered changes or run a lift test that varies only one of them, taking market spillover and measurement into account. Adding more subdivisions of the same campaign would make the attribution problem harder.

Review low-volume channels separately. A channel with two weeks of spend and sales moving for several other reasons is unlikely to support a stable estimate on its own. Ask whether it can be grouped with a similar activity for the decision you need. If grouping would mix channels with different buying decisions or economics, document the lack of evidence and use an experiment or another source of information when practical. The point of the audit is to expose the unresolved distinction before anyone relies on a model’s precision.

## Choose controls with a reason, not by search volume alone

A control is a variable included to account for background influences relevant to the analysis. Consider a retailer that increases ads when local demand is already high. If a reliable external measure captures that demand, it may help separate the demand shift from advertising. A promotion the retailer chooses is a different business action and could belong among the interventions the model needs to separate. Write down how each factor fits the decision before choosing how to represent it. Meridian’s data guidance distinguishes controllable non-media treatments from controls.

Take care with metrics that can change because of the same advertising you are evaluating. Site visits may sit between an ad and a purchase. Controlling for them can absorb part of the effect you wanted to estimate. Likewise, a branded search measure can reflect underlying demand, advertising effects, or both. Describe the pathway you think exists and check the assumption with whoever knows the campaign. Keep alternative specifications for uncertain cases, and report whether the budget recommendation changes when they are included or removed.

## When the dataset is ready for a first model

Before fitting, show the dataset to someone who can explain the business calendar and someone who can check the numbers. Confirm that the chosen outcome, channel definitions and spend basis match the decision. Agree on how you will assess performance on data not used for fitting where appropriate, and what diagnostic results would make you distrust an estimate. For platforms that support calibration from experiments, check whether the test used a similar channel definition, market, time period and outcome. A well-run lift study can help constrain an MMM estimate, but its scope should remain visible in the interpretation.

Ask for a range of plausible results, especially when a channel estimate would trigger a large spending shift. Check whether reasonable changes to the outcome definition, business controls or data period materially alter the budget decision. If the estimate only holds under one unexplained choice, treat it as a hypothesis to test. When the model suggests more spending than you have ever observed, label that part as an extrapolation and test smaller moves before relying on it.

Start this week with a calendar, an outcome export and spend for your two biggest channels. Reconcile them, plot their movement and mark the weeks when promotions or stock changed. If the series contain genuine variation and you can explain their gaps, expand the table with the inputs needed for your first decision. If the channels move together, write down what additional variation or experiment would let you tell them apart.

## References

- [Google Meridian, Collect and organize your data](https://developers.google.com/meridian/docs/pre-modeling/collect-data)
- [Google Meridian, Reach and frequency inputs](https://developers.google.com/meridian/docs/advanced-modeling/reach-frequency)
- [Google Meridian, Configure the model and calibration guidance](https://developers.google.com/meridian/docs/user-guide/configure-model)
