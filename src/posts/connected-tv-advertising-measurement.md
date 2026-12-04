---
title: "Connected TV Advertising: How to Measure a Campaign Beyond Impressions"
date: 2026-12-04
category: marketing
excerpt: "Use reach, frequency, and lift to judge whether connected TV ads reached new viewers and changed outcomes worth paying for."
draft: true
---

{add banner image here}

Your connected TV campaign reports a million impressions and a high completion rate. The campaign reached TV screens and delivered most of the purchased video through the end. The next budget decision depends on different questions. How many households or people did it reach? How concentrated was that exposure? Did it add sales, awareness or a qualified action that would be worth buying again?

Start by choosing **one business outcome and two delivery checks**. If you want new households, ask for deduplicated household reach and a frequency distribution. If you want additional sales, design a comparison before the campaign launches and calculate how many additional orders would cover the spend. Keep exposure estimates, attributed responses and lift in separate lines of your report. This guide uses 2027 as a planning horizon. Platform capabilities and measurement definitions were checked December 4, 2026. All worked numbers are illustrative.

## What connected TV impressions can tell you

Connected TV, or CTV, refers here to internet-delivered video advertising on a television screen. A viewer might use a smart TV app or a streaming device connected to the screen. Confirm which screens your buy covers. A video product can include other devices, and a report that combines phones, computers and TV screens can answer a different question from a television-only report.

An impression records an ad delivery event under the measurement provider’s definition. It does not give a head count. One home can generate repeated impressions, and several people can be in front of the same screen during a single impression. A completion rate tells you how often an ad reached the end under the report’s counting rules. It can help you compare delivery of comparable placements or detect unusual results. It does not establish that the viewer paid attention, remembered the message or made a purchase because of it.

Review delivery metrics before looking at response. Check spend, impressions, placement, device type and the reporting period. Ask which impressions are counted, whether any inventory or placements fall outside the expected definition, and when the platform finalizes the export. If an ad ran in the wrong region or on a different device mix, a campaign-wide conversion number will hide the delivery problem. A line item broken out by market or device can help you investigate it.

## Use reach and frequency on the same basis

Reach is the number of distinct units estimated to have received an ad during a period. The unit might be a device, household or person. Frequency is the number of times those units were exposed, typically summarized as an average. Use reach and frequency from compatible definitions. For example, if the report supplies estimated co-viewed person reach, use a compatible person-frequency metric where available rather than dividing device impressions by estimated people.

Google’s Display & Video 360 documentation describes an estimated unique-user impression reach metric that accounts for co-viewing, meaning people watching together on connected TV devices. That is one platform’s definition and an example of modeled reach. Ask each measurement provider what unit it reports, which inventory is included, which measurements are modeled, and how it handles overlap across screens and services. Document any inventory the provider cannot include in a shared estimate.

| Metric | Useful question | Check before using it |
| --- | --- | --- |
| Impressions | Did we receive the expected delivery? | Device scope, period and treatment of filtered impressions |
| Completion rate | How often did playback reach the end? | Denominator and whether duration or format differ across lines |
| Deduplicated reach | How many distinct units received at least one exposure? | Person, device or household definition and coverage of overlap |
| Frequency distribution | How is repetition spread across the reached audience? | Counts by exposure band, the time period and the unit measured |
| Incremental reach | How many additional units did this buy reach over a baseline? | Which other placements or channels are in the baseline |
| Outcome lift | Did the campaign change sales or awareness? | Design, outcome definition and uncertainty around the estimate |

Average frequency can conceal very different exposure patterns. An average of four could describe an evenly covered audience or a mix of many people who saw the ad once and a smaller group that saw it repeatedly. Ask for bands such as one, two to three and four or more exposures if the platform can report them. Decide which distribution would support your campaign objective. A short awareness buy may value new reach once repetition is adequate, while a more complex message may justify testing a different frequency range. Avoid interpreting a vendor’s suggested target as a universal threshold.

## Plan the outcome measurement before launch

Match the outcome to the decision. If the main question is brand awareness, you might use a survey comparing awareness or recall between an eligible treatment group and a comparable control. Ask how people are selected and whether the sample represents the target audience. Design the question before launch and agree what difference would matter. In a survey result, report the absolute change in percentage points and the uncertainty alongside the sample definition.

If the objective is sales, decide how to count eligible orders. You could use completed orders from the retailer, qualified leads in a CRM, or purchases associated with a location where you can compare markets. Freeze the rules for cancellations and duplicates. Set a reporting date that allows for your normal delay between exposure and purchase. If the campaign uses both online sales and store sales, check whether they can be measured consistently for all markets and whether you can avoid counting the same transaction twice.

A QR code or campaign URL can be helpful for direct response. It can track visits from people who use that route. Some viewers will later search for the brand, use another device, or see the ad without the code being usable for them. Treat code scans as a measure of that response path. A dedicated code may also be shared outside the original placement. If you compare scans across creatives, check that screen time, size, position and offer are comparable.

An attributed or matched purchase report can be useful for diagnostics. Ask how the provider connects ad exposure to a purchase, how long it looks after exposure, and what share of the buy or your sales data it can match. Two vendors can each credit the same sale. Summing their reports can overstate the number of distinct purchases, even before asking which were incremental. Confirm whether a report is crediting observed orders, estimating them, or showing the difference between experimental groups.

[Image suggestion: One-page CTV scorecard that separates delivery, response paths and measured lift.]

## Choose an experiment your campaign can support

Ask first whether the platform or measurement partner offers an audience holdout that can enforce exposure rules across the intended inventory. A holdout is a comparison group withheld from the campaign under the study design. Someone in treatment may be eligible without seeing an impression. Comparing assigned groups according to the documented methodology helps preserve the comparison the study set out to make. Keep a record of what other media both groups can receive.

A geographic test can work if the ad can be targeted by market and you can measure outcomes in the same geography. Select markets with comparable pre-campaign behavior and determine how the groups will be assigned and analyzed. Check whether viewers travel or stream across boundaries and whether your sales system identifies order geography consistently. Google Ads’ geographic Conversion Lift guidance is one example of a platform-supported approach. Its documentation says availability depends on the account. Check eligibility, reporting coverage and the design with the provider before committing spend.

Keep other changes visible. A price promotion, inventory shortage, local event or new distribution outlet can affect one market’s sales. Log it even if you cannot control it. A small campaign may lack enough markets or outcomes to estimate the effect you care about. In that case, use the first flight to check delivery and reporting, or redesign the test around a narrower question. Avoid treating two different market outcomes as a causal result if assignment and other changes leave a plausible explanation for the gap.

## Worked example: reach can improve while sales remain uncertain

Suppose a campaign costs $12,000 and delivers 800,000 impressions. The seller estimates that 200,000 distinct households received the ad, using the same campaign scope as the impressions. The delivery costs $15 per thousand impressions, often called CPM. Dividing impressions by household reach gives four impressions per reached household on average under the report’s definitions. You still need the distribution to know whether some homes received far more than four and others saw it only once.

Imagine a second seller separately reports reaching 120,000 households. If a compatible measurement provider estimates that 45,000 households overlap, the combined reach is 275,000 households, calculated as 200,000 plus 120,000 minus 45,000. The second seller adds 75,000 households relative to the first. That number requires the same time window, audience unit and coverage. If neither seller can provide an overlap estimate on a compatible basis, keep the two reach figures separate.

For the $12,000 campaign, suppose a suitable lift study estimates 240 incremental orders. If an additional order contributes $60 after the costs that vary with that sale, the campaign generates an estimated $14,400 of incremental contribution before media and $2,400 after media. At those margins 200 incremental orders would cover the media spend. The estimated cost per incremental order is $50, calculated as $12,000 divided by 240. Add production or measurement fees if the decision requires covering those as well.

| Readout | Illustrative result | Decision it supports |
| --- | ---: | --- |
| Delivery | 800,000 impressions and $15 CPM | Check whether the inventory and cost match the buy |
| Household reach | 200,000 and average frequency of four | Review distribution and whether more unique homes are needed |
| Incremental orders | 240, point estimate | Compare with the number needed to cover spend |
| Break-even orders | 200 at $60 contribution per order | Set a threshold for repeat or expansion |
| Contribution after media | $2,400, point estimate | Check uncertainty and additional costs before scaling |

If the study’s plausible range includes 150 to 330 additional orders, for illustration, the result crosses break-even. At 150, estimated contribution after media is negative $3,000. At 330, it is positive $7,800. A decision to increase the budget depends on how much uncertainty you can accept and whether a more precise test is practical. Write down whether you will repeat the campaign at the same level, limit the expansion to a smaller step, or change creative or audience before retesting.

## Put the next budget decision on one page

Start the final readout with what you bought, who it was meant to reach, where it ran and which unit your reach report uses. Add reach and repetition, then note the limits of any overlap estimate. Show direct responses such as scans or site visits as their own data. Present the business outcome with the method used to measure it. A short note on the counterfactual, such as what the held-out audience received, makes a lift figure easier to interpret months later.

Tie each observation to a decision. If reach was low and the frequency distribution was concentrated, ask whether changing the placement mix or frequency controls could bring in more distinct households. If delivery matched expectations but a suitable study estimated little new demand, consider testing a different message or revisiting the role of the channel. If the result remains uncertain because the sample was small, identify what would provide a clearer comparison before increasing spending on that basis.

Before booking the next flight, write down your main outcome, two delivery checks, and the smallest change that would justify a repeat. Send those questions to the seller or measurement partner while the plan can still be changed. Confirm what is supported for your specific buy, who will supply the final export, and when it will be available. You can then judge the campaign by what it delivered and what it changed.

Keep the original exports with the scorecard. If provider definitions or modeling methods change, compare the new results on the same basis before using an apparent change in reach or frequency to alter the plan.

## References

- [Google Display & Video 360, Report metric definitions](https://support.google.com/displayvideo/table/3187025?hl=en)
- [Google Display & Video 360, Unique Reach with co-viewing](https://support.google.com/displayvideo/answer/12073089?hl=en)
- [Google Ads Help, Geographic Conversion Lift setup and eligibility](https://support.google.com/google-ads/answer/14097193)
