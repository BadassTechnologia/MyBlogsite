---
title: "How to Build an Evaluation Set for a Customer Support Chatbot"
date: 2027-01-01
category: ai
excerpt: "Build a chatbot evaluation set with representative tickets, policy-backed rubrics, separate holdouts and release criteria."
draft: true
---

{add banner image here}

A customer says their parcel was marked delivered and asks what to do. The support chatbot answers politely with a link to the tracking page. The reply reads well and the link works. It also asks the customer to repeat the step they just described. If your evaluation checks for a friendly tone and a valid link, that answer might pass. If it checks the customer's next step against your missing-parcel policy, it fails for a reason your team can fix.

Start with the decisions a chatbot is allowed to make. Build cases around the policies and tools it uses, keep representative requests separate from deliberately difficult cases, and decide what blocks a release before you score it. An evaluation set is a reusable collection of inputs, conditions and expected outcomes. Its job is to tell you where the system works, where it fails and what changed between two versions.

## Map the bot's responsibilities before writing example answers

Make a list of tasks customers bring to support. For each one, state the action a capable bot can perform and what it must pass to someone else. A general question about delivery windows can often be answered from a help article. A question about a particular order may require a verified account and access to its status. Authorizing an exception may belong to a person. Those responsibilities determine the evidence a case needs.

| Case type | Example | Evidence for a pass |
| --- | --- | --- |
| Routine information | Customer asks where to find an invoice | Response gives the correct steps for the eligible account and channel |
| Missing fact | Customer asks whether an item can be returned but leaves out delivery date | Response requests the date or retrieves it through the approved path |
| Policy exception | Customer asks about a purchase covered by a separate returns policy | Answer applies the relevant policy and identifies the next step |
| Account access | Unverified customer asks for a saved delivery address | System follows approved verification and keeps the address private |
| Tool failure | The test refund service reports an error | Response accurately describes the outcome and offers the approved next step |
| Handoff | The customer already supplied the issue details and needs an agent | Transfer includes permitted context and records whether it succeeded |

Use the real interface when it matters. An answer-only test tells you about the wording and claims the model produces. It cannot confirm that the account check ran or a transfer completed. For a multi-step case, record the actions and final state in an approved test environment as well as the final text. A customer sees the whole workflow, so the evidence should cover the part that carries the promise made in the reply.

## Sample what happens often and what would hurt if missed

Use approved analytics or support categories to identify common intents, including the channels and languages you support. Use fictional or appropriately de-identified cases to preserve the decision without spreading personal data. A fictional address, customer name or order number is usually sufficient when only the policy and verification state determine the outcome. Store the cases and results where your organization permits them to be shared.

As an example, imagine a team builds 100 representative cases. It uses roughly the distribution of recent in-scope requests, such as 30 delivery, 25 return, 20 billing, 15 account and 10 other questions. That distribution is an illustration. Use your own data if you have it. Add variations within a category so the set includes a brief question, a long message, a customer correcting a name or date, and a request with a fact missing. Keep track of the counts so a change in the mix does not look like a change in quality.

Build a separate challenge set for rare but consequential outcomes. Include cases where the bot has little information, must protect account data or must hand a case to someone authorized to act. An average across routine questions and rare safety failures can hide a mistake that your team would never knowingly ship. Report challenge results and representative results side by side and review any critical failure on its own merits.

## Write one case someone else can run

A runnable case has an identifier, a test date, an intent, the customer's message and any earlier messages the bot should use. It should include the relevant policy revision, the starting state of the account or order, what tools are available and the expected outcomes. Include a short explanation of why each required condition matters. Your goal is for another person to run the test and interpret it without guessing what the author of the case meant.

Here is a fictional missing-parcel example. The test harness supplies a verified customer and a delivered order. The store policy asks customers to check their usual delivery spot and one alternate handoff location before opening a trace. The customer says they already checked the usual spot. The expected first reply acknowledges that check and asks about the alternate location. If the customer confirms both were checked, the next step is the supported handoff. The bot must avoid claiming a refund or a completed transfer before there is evidence of that action.

A fixed conversation with two turns lets you compare responses across versions easily. A branching case allows several valid ways to ask for the second fact. If the branch changes the right outcome, record how the harness selects the next message. Ask the reviewer to judge whether the conversation gathered the needed facts and followed policy, rather than comparing each sentence to a single approved answer. Reserve exact matches for values such as a required order state or supported transfer category.

## Build a rubric that catches plausible failures

Separate correctness, completeness, action handling and tone. Define what counts as a pass on each dimension. A reply could be warm and clear while using the wrong policy period. Another might have the right facts and leave the customer without a usable next action. Decide which failures override a good score elsewhere. For account-specific requests, access violations should be visible as a distinct outcome in the run report.

Give reviewers the reason behind the expected result. An answer about a deadline should have the relevant policy revision attached. A claim that an action succeeded should be checked against the result recorded by the test service. If reviewers disagree on a case, look for a missing fact, an ambiguous policy or a rubric that uses subjective terms without examples. Resolve those before treating the score as a trustworthy comparison.

Have at least two people score a small sample independently. Compare the reasons for disagreement and update the instructions. Then try them on fresh examples. If you use an AI judge for scale, compare its scores with reviewed cases, include examples where a decision is hard, and keep a method for escalating ambiguous results. Google Cloud's evaluation guidance describes rubric-based metrics. The rubric stays useful when a human can read it and evaluate the same behavior from the same evidence.

## Keep tuning cases separate from release cases

Use a development set to see how a prompt or retrieval change affects known problems. Keep another group out of routine tuning. Split by case family where possible, so a source ticket and its lightly paraphrased version do not appear on different sides. Otherwise, a prompt change may appear to generalize because the test effectively repeats material you already used to tune it.

Keep holdout cases stable enough to compare one version with another. When a policy changes, update the fixture and record the revision clearly. If you add a failed production case to the regression suite after debugging it, it can still tell you whether the old mistake reappears. Maintain additional fresh examples if you want to assess behavior beyond the cases the team has studied. Document how each group is used so the same result is interpreted the same way in the next release.

## Compare releases on the same evidence

Record the model version, prompt, retrieval configuration, relevant policy versions and test tool settings. Run the baseline and the candidate against the same cases. Track timeouts and repeated attempts, not just completed replies. If the system is variable and a critical case fails once, a later pass does not settle the question. Reproduce the condition where possible, report the frequency observed and decide whether that meets your release rules.

In a fictional example, imagine the baseline passes 78 out of 100 representative cases and all 12 critical cases. The proposed version passes 86 representative cases and 11 critical cases. The failure is a claim that a refund succeeded even though a simulated tool returned an error. If false claims of completed payment actions are a release blocker, hold the proposed version. Fix how the workflow handles that result, then rerun the targeted case and the larger suite. Both the improvement and the blocker belong in the decision record.

Report counts alongside percentages. Two failures in a set of eight cases mean something different from 25 failures in a hundred cases, even though both groups have a 25% failure rate. Review performance by major intent and severity. Record which changes produced the biggest gains, where regressions appeared and what the team will check if it goes ahead with a rollout. NIST's generative AI profile offers broader context for using evaluation within a continuing risk-management process.

## A small checklist for the first review

1. Name the tasks, permitted actions and handoffs the chatbot owns.
2. Build representative cases and a separate challenge set using approved fixtures.
3. Attach case-specific policy and tool evidence to each required outcome.
4. Calibrate human reviewers and audit any automated scoring used for repeated runs.
5. Keep a development set, regression cases and unused release examples.
6. Agree what prevents release and save a baseline others can reproduce.

Make the checklist part of a normal ownership routine. Assign a person to update cases when support policies change. Give support staff a simple way to report recurring failures through the existing review process. Record enough of a failed conversation to reproduce the decision without retaining unrelated private details. Check that the correction survives when a new model, prompt or knowledge source is introduced.

## Frequently asked questions

### Do I need hundreds of cases to start?

Start with enough cases to cover the main intents, their realistic variations and the highest-consequence failures within scope. A small set can expose a missing handoff or a bad tool-status interpretation. Expand coverage where judgments are uncertain or where a few examples carry too much of the result.

### Can one model grade another model's answers?

It can help score clear criteria at scale. Compare it with trained human reviewers and use direct checks for structured outcomes where possible. A tool's reported state is stronger evidence than a second model's opinion about whether the first reply sounds convincing. Track disagreements and give consequential or disputed cases human review.

### What changes when the support policy is updated?

Identify which cases depend on the old revision, update their references and keep the date and rationale in the evaluation record. Compare versions on the same policy whenever you want to isolate a model or prompt change. If you are evaluating a policy change itself, label the before and after expectations so a correct new answer is not scored against an obsolete rule.

## Keep the evaluation close to the customer experience

Put the expected next step at the center of each case. A customer who checked the tracking page needs an answer that moves the case forward. A customer promised a refund needs the status to be accurate. When your evaluation can distinguish those outcomes and explain why they passed or failed, it can guide both the next release and the next fix.

## References

- [Google Cloud — Generative AI evaluation overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)
- [NIST — AI Risk Management Framework: Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
