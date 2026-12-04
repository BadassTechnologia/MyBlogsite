---
title: "AI Coding Assistants: How to Review Generated Code Before It Ships"
date: 2026-12-04
category: ai
excerpt: "Review AI-generated changes against requirements, test the actual behavior, and use rollout evidence to decide when the code is ready."
draft: true
---

{add banner image here}

An AI coding assistant turns a request for a new export option into a polished pull request. It adds the route, a helper, a dependency and a few tests. Everything passes. During review, a teammate notices that the tests exercise a mock export function. They never call the route users would use. The code may still work, but the team has yet to see evidence that the change satisfies the request. A clean diff and a green check can make it easy to move past that gap.

**Start with the expected behavior, follow it through the changed code, and check it through the real entry point.** Give special attention to changes that write data, change permissions or introduce a dependency. Ask for evidence that the behavior is right when the request succeeds, when it fails and when someone retries it. That gives the team something concrete to assess before approving the release.

## What to look at first

| Review area | Question to ask | Evidence to look for |
| --- | --- | --- |
| Requirements | What should a user be able to do after this change? | A specific outcome and examples of supported inputs |
| Scope | Does each changed file contribute to that outcome? | A focused diff and an explanation for changes outside the main path |
| Behavior | Do the results match what callers depend on? | Checks through the real route, command or public function |
| Data and access | What can this code read, write or return, and on whose behalf? | Project-standard permission checks and expected denied outcomes |
| Release | How will the team notice and recover from a problem? | A rollout and recovery plan matched to the change |

Google's engineering practices guide includes functionality, design, complexity and the quality of tests among a reviewer's concerns. Those questions apply whether the author typed each line or used an assistant. The difference you may notice in a generated patch is that a single suggestion can touch many layers quickly. Give yourself a way to trace the whole change and ask the author to separate unrelated work where that helps review.

## Read the request before reading the diff

Write down a small set of acceptance conditions in ordinary language. For an export, they might say that a signed-in user can download the records visible in the current view, that the same filters apply to the export, and that an empty selection produces a file with headings. Clarify rows, sort order and format if a downstream import depends on them. These details help you spot a plausible implementation that happens to answer a different question.

Open the project's existing code for a similar operation. Find the conventions for checking permission, validating parameters, formatting errors and recording events. Compare the new code with those conventions. An assistant may introduce a helper that looks tidy by itself while duplicating one used elsewhere. Reusing existing behavior can preserve details such as consistent dates or messages that would otherwise have to be maintained in two places.

Check the starting branch and the diff as a whole before focusing on individual lines. Generated patches sometimes reach into formatting, configuration or adjacent functions that were never part of the request. Ask the author to explain each substantial change. If a useful cleanup is unrelated, move it to a separate review when that makes the behavioral change easier to see. A small, clear patch is easier to verify and easier to revert selectively.

## Trace one request all the way through

Pick an example and start at the user-facing entry point. Follow where the input is parsed, where validation happens, which objects are loaded and how the result is returned. If the change operates through a scheduled job or command, start there. Confirm the code you reviewed is actually called through the normal route. A newly added helper can be well designed and thoroughly tested while leaving the feature wired to a different path.

Pay attention at boundaries. Check which parts of a request can be omitted, which values the application treats as invalid and what happens when a downstream service is unavailable. Follow the project's established patterns for authorization and the handling of sensitive data. Ask what appears in logs and responses during ordinary and failed requests. A debug message that includes an entire input record can expose more data than an operational log needs. Verify that the release configuration uses the intended logging behavior.

Follow the lifetime of data written by the change. If a job creates a file and then persists a status, consider whether a failure between those steps can leave a misleading record. Ask how the project normally makes operations safe to retry and whether the new code uses that same mechanism. Think about two workers running the same job at once if the system permits it. The review question is how the application preserves its own guarantees under conditions the runtime can actually produce.

Read compatibility changes as carefully as new behavior. The existing clients might expect a field to be missing instead of empty, use a particular error code, or decode an older file format. Look at real callers, supported versions and existing fixtures. If the new behavior intentionally changes a public contract, make that decision clear in the review and check whether consumers have a way to migrate. The author should be able to point to evidence for both the new behavior and the old paths that still need to work.

## Ask whether the tests could catch a regression

Read the assertions before reading the setup. Say what each test proves in one sentence. A test that checks the response status may miss an export with the wrong rows. A test that returns a prepared result from a mock may confirm a helper is called while giving no evidence that its output has the right columns. Use the level of test that answers the question. Small unit tests can verify formatting rules, while an integration test can show how filters and permission checks reach that formatter.

Use cases that have meaning for the actual feature. For an export, ordinary records, an empty selection, an unusual character in a field and overlapping filters can each reveal a different error. Existing old records may also lack a value that a generated test fixture always provides. Agree on the expected output before inspecting what the current implementation produces. Then check that the assertions reflect that expected output and would fail for a plausible mistake.

Consider who and what the test replaces. A mock is useful when the external service is slow or out of scope. It is weaker evidence when the removed component is where the new decision actually lives. Check the normal application wiring in a local or approved test environment, using data you are allowed to handle. Exercise the changed behavior through the UI, API or command a real caller uses. Save the relevant results in the pull request so a reviewer can tell which path was exercised.

Passing checks still matter. Verify that the right checks ran for the latest commit and the parts of the project you changed. If a check was skipped, understand why and whether its coverage is needed. A package-level test suite can pass while a separate application build fails. A successful build can show that the code compiles while leaving questions about persistence after an interrupted operation. Match each piece of evidence to what it can prove.

### A worked review of an export change

Suppose a fictional project adds an export button to a filtered list of orders. The generated unit test supplies two rows to a formatter and correctly checks the output headings. Keep that test if the formatter's behavior matters. Add or request evidence that the export entry point uses the same filters as the list and reads only rows visible to the caller. Compare the exported rows with the list from the same approved fixture. Then check the outcome when the selection is empty and when a dependency reports a failure.

Now imagine the assistant also installed a library for writing CSV. Check whether the project already has an established writer and whether the new library provides something the feature needs. If the dependency remains, verify its name and version, inspect the actual manifest and lockfile changes, and follow the team's dependency and licensing review. Run or review the appropriate dependency checks. The important result is a file that works in the supported workflow and a dependency decision the team can explain.

If the exporter runs as a background job, ask what the user sees until it finishes, what happens if it stops, and whether repeating the request is expected to generate one file or several. Those are product and implementation decisions that can be difficult to see in a passing unit test. Record your decision in the pull request alongside the evidence from a representative job run. That makes it easier to diagnose an unexpected state after release.

## Put the highest-risk lines in front of the right reviewer

Read changes to access rules, money, migrations, scheduled tasks and outward communications with special care. Find a reviewer who understands the affected area and who can follow how the change fits the surrounding system. Check any permissions against the project’s established patterns. Confirm that ordinary users and service identities only receive the access the feature requires. Record the expected result when access is denied, with test fixtures configured through the project's normal mechanisms.

For data changes, inspect how the deployment will interact with existing records and running applications. Read the migration plan and check that a representative old record still works. If multiple versions can run during deployment, check the order in which the schema and application changes become active. If rollback is part of the plan, identify what will happen to writes made in the meantime. A command that rolls back a code release may leave data changes that need their own recovery procedure.

For new calls to external services, verify the dependency settings and the environment they will run in. Check timeouts, retries and the handling of repeated requests. Confirm that credentials come from the established configuration and are scoped for the job. Ask how the team will distinguish an ordinary service failure from an application bug once the change is live. A clear error outcome and useful operational measures can reduce the time spent tracing a problem later.

## Use an assistant as another source of review notes

A coding assistant can help find callers, suggest cases to test or explain an unfamiliar part of a diff. Give it the project policies and relevant context that your organization allows you to share. Treat the output as a set of leads and inspect the code behind each claim. A comment about a nonexistent edge case can waste time, and an omitted comment tells you little about the parts the tool did not examine. GitHub's documentation shows how its review feature can leave comments on changes. Keep the actual approval with reviewers who understand the expected behavior and have checked the relevant evidence.

If the assistant generates another patch after review, inspect the resulting diff and rerun the checks that cover the change. A small edit can alter which helper runs or the inputs used in a test. Ask for a human-readable explanation of the change and avoid substituting another generated summary for code and test evidence. Use line comments for issues that can be tied to specific code and a short pull request note for decisions that affect the whole feature.

## Before approval and release

1. **State what users should observe.** Include any compatibility behavior that existing callers rely on.
2. **Walk the changed path.** Check validation, data access, writes and failure behavior at the normal entry point.
3. **Verify the tests.** Look at what they assert and run or inspect evidence for the important scenarios on the reviewed commit.
4. **Decide who owns the risky parts.** Get the right reviewers for any change to permissions, data, dependencies or deployment.
5. **Identify a release signal and recovery path.** Decide what you will watch and what action you can take if results are wrong.

A small display change may need one reviewer and a direct check of the affected page. A change to billing records or shared permissions deserves deeper evidence and a rollout plan with the people responsible for that system. Apply the level of review that matches the consequences. A pull request should show what was checked and which uncertainties still matter before release.

## Frequently asked questions

### Should I ask for more tests because a coding assistant wrote the patch?

Ask for tests that cover the changed behavior and plausible regressions. A test suite can already cover part of the change. Find the remaining gap by reading the assertions and following the entry point. Add evidence for the cases that would otherwise reach users without a check.

### How do I review a generated patch that is too large to understand?

Ask the author to identify the essential behavior and show which changes are required. Review a small vertical slice from entry point to result first. Move unrelated cleanup or changes to separate reviews if that makes it possible to verify each piece. For dependencies that must land together, document the order and test the integrated result before release.

### Who is responsible for the final result?

The author and reviewers need to own the submitted change under the team's normal process. Ask the author to explain the implementation, show the checks they ran and surface anything they could not verify. Approval should come from someone who can evaluate the scope and consequences of the change.

## Ship with evidence you can point to

The strongest review explains how the code meets the request, which existing behavior it preserves and how you know. Leave a record of the checks that answer those questions and who will watch the release. That helps the next person understand the decision even if they never see the assistant conversation that produced the first patch.

## References

- [Google Engineering Practices — What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
- [GitHub Docs — Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review)
