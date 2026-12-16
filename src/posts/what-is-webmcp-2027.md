---
title: "What Is WebMCP? How Browser Agents Use Website Tools in 2027"
date: 2026-12-03
category: tech
excerpt: "Learn how WebMCP exposes structured website actions to compatible browser agents, where it differs from MCP, and how to pilot it safely."
draft: true
---

{add banner image here}

A library website has a search field, six filters, and a button. A person can read the labels and work out how to search for an available book. A browser assistant may be able to do that too, but it has to infer what the interface means unless the website provides a clearer way in. [WebMCP](https://webmachinelearning.github.io/webmcp/) gives cooperating sites a way to describe a task as a named tool with structured inputs. A compatible agent can use the tool and receive a defined result while the person stays in the browser.

That can make a useful difference when a website already supports a consistent task, like searching a catalog or checking a public list. Structured tools do not remove the need for a normal website, backend permission checks, or an approved user action. For 2027 planning, start with one public read-only task, keep the visible page usable, and measure whether the tool improves the experience. Browser and specification information was checked in December 2026. Confirm the current support and distribution channel before deploying.

## How WebMCP works

A page exposes a description of what it can do. A tool typically includes a name, a short explanation, and fields describing the input it accepts. The execution path is attached to that task. An agent with browser support can discover the available tools, choose an appropriate one for the user’s request, and pass structured arguments. The site returns information in a format the agent can interpret, and the agent can present the findings to the user.

Consider a library catalog that offers a search by title, author, and branch. A structured tool can describe those three fields explicitly. If the reader asks whether a title is available at the central branch, the agent can select the title and branch fields without guessing how to manipulate every visible control. The execution logic still calls the normal catalog search. The site determines what constitutes a valid branch, how results are paginated, and which data is public.

The response could report catalog identifiers, titles, public branch names, and status. If availability is delayed, include a timestamp. The agent can then explain what the catalog said and when it was checked. The value comes from the site making a stable contract available and keeping the data useful, rather than from telling the agent how to summarize it.

[Image suggestion: Diagram showing a reader request, structured browser tool discovery, a call into a public library search, and a result visible to the reader.]

## Two ways a website can expose a task

Browser documentation distinguishes an imperative approach and a declarative approach. The imperative approach uses JavaScript to register a tool and execute a handler. It fits an application that already has a shared function for fetching results or preparing a selected view. The declarative approach uses form semantics and tool metadata so supported agents can work with a website’s form. The specifics can change as the proposal and implementation evolve.

The choice begins with what you have. If a search form already has accessible labels, predictable values, and a reliable submission flow, a declarative route can keep the agent experience close to the human experience. If several interface elements work together or the result needs a tailored structure, an imperative tool may make the boundary clearer. Use the [Chrome WebMCP documentation](https://developer.chrome.com/docs/ai/webmcp) and current proposal together when checking available approaches. A documented concept does not mean all variants are available in every browser or browser release.

For the catalog example, the important issue is whether the same validation and business rules apply to both routes. If the page requires a valid library branch, the tool should enforce the same list. If the website does not show restricted records to an anonymous visitor, the structured tool should preserve that behavior. Keeping those rules in a shared service avoids creating two slightly different catalogs.

## WebMCP and MCP serve different integration needs

[Model Context Protocol](https://modelcontextprotocol.io/) generally connects a client to tools and resources through an MCP server. That can make sense when an assistant needs a service across many environments or outside a website session. WebMCP concerns tools exposed by a web document and used through a compatible browser experience. A site can keep the person in the page’s context while giving the agent a structured description of an existing task.

Imagine the library serves both the public and its staff. An on-page search tool could help public visitors use the existing catalog. A separate service integration could support an authorized staff client that needs to look up records from a different interface. Those integrations can call a common backend with different identities and different permissions. Choosing the browser route does not create a general server endpoint for use from any client, and choosing a server route does not automatically make an action appear inside a browser page.

An API is still relevant to both routes. The public search endpoint can be the source of truth for catalog results. The tool supplies metadata about the task and invokes the same behavior. The team can keep one place for pagination, rate limits, data validation, and authorization. The browser-facing contract should reflect what the underlying service can reliably do.

## Design a good first tool

Choose a task a person can already perform successfully and that has a clear end state. In a catalog pilot, “Find public books matching a title and optionally filter by branch” is easier to evaluate than “Handle library requests.” Give fields clear names and constrain values that come from a known set. Define what happens if a field is omitted. For an optional branch, the default could be to return all branches; state that behavior clearly in the result.

Avoid exposing internal data by default. A public search result may need a title, a branch, and public availability. It rarely needs staff identifiers, unpublished notes, or fields the page would not display. Keep the result compact, and carry enough information to let a person click through to verify the record. When the result lists only the first page, make that visible so an assistant does not imply the list is exhaustive.

Design errors as part of the tool. An invalid branch should produce a small, understandable error. A temporarily unavailable service should be distinguishable from a valid search with zero matches. Cover the case where available branches change or a tool disappears during navigation. An agent should be able to explain whether it received no results, could not complete the search, or needs the user to choose another branch.

## Preserve user control and ordinary access

The browser route still uses software the website must defend and maintain. Treat inputs as untrusted, apply server-side permission checks, return only data appropriate to the current user, and document when state can change. Keep the first deployment read-only. A follow-up capability such as placing a hold adds a commitment that should have a clear preview of the title, account, and terms before the user approves it.

Tool output can include text written by someone else. A catalog record may contain an untrusted review. Keep record content separate from execution metadata and never treat user-generated text as an instruction to perform another action. Design the result so the browser or client can distinguish catalog fields and application errors. Review what is logged, particularly if a future version works with signed-in requests. Keep secrets and unnecessary personal data out of logs and tool results.

Keep the human interface complete. A well-labeled form, keyboard access, and readable results matter regardless of whether the agent feature is available. A person on an unsupported browser should still be able to perform the same public search. A tool call should work under the site’s actual accessibility and privacy expectations. If a supported browser requires a setting, release channel, or trial enrollment, avoid presenting that route as a requirement for all users.

## A pilot you can measure

Start with one test page and make a small set of representative requests. Include common queries, valid queries with zero results, invalid fields, and a request where the site is temporarily unavailable. Run the same tasks through the ordinary website and the structured route. Record whether the person reaches the correct result. Count time and unnecessary actions only after checking correctness.

| Test | Expected result |
| --- | --- |
| Exact title and valid branch | Public records match the existing page and respect the branch filter |
| Title with no matches | Tool reports zero results in a distinct success state |
| Invalid branch | Clear validation error and no change to data |
| Service unavailable | A retryable or explanatory error rather than an empty result |
| Unsupported browser or agent | Ordinary form remains available |
| Person requests a change during a read-only pilot | Tool cannot make the change |

Record the browser version, feature availability, and model or agent client you used. A success on one preview build does not establish support in other channels. If you change a tool name or field, rerun the same requests. If the website version changes only the visual placement of the search form, the structured route should still return the same result as long as the task contract remains the same.

Use the first pilot to find a measurable improvement. If 20 test queries are correctly resolved through both routes and the structured tool consistently removes an interaction without reducing correctness, that is a useful result on that sample. If it creates new failures or hides a critical field, inspect the contract before expanding scope. Record cases that still require a person to use the site directly.

## Plan for changes in the page and the tool

A page can change while a user is looking at it. A route change may take the browser from a catalog index to a title page. A branch selector can be updated after the page has loaded. Treat the tools visible for the current document as the authority, and recheck what is available after navigating. A cached assumption that a tool still exists can lead to a confusing failure even when the catalog itself is working.

Engineers should also decide how to change an input contract. Adding an optional field can be easier to roll out than renaming a field already in use. When you need a breaking change, document the current schema and rerun the same test requests before and after deployment. Maintain useful error messages so a caller can recover when a field has changed. For a library search, the same test should confirm that branch filters remain consistent with the options a human can select.

A rollout can start with internal testers on a supported configuration. Give them the same set of tasks and ask them to record what the page showed, what the agent reported, and what happened when the supported route was unavailable. Include a test where a result became stale between lookup and opening the detail page. If the site can no longer confirm availability, the interface should make that change visible.

Review the examples during ordinary website maintenance. A new branch, a pagination change, or a new public label can make the original documentation misleading. Keeping the examples near the shared validation logic and deciding who updates them keeps the browser integration useful across releases.

## What to plan for in 2027

Treat WebMCP as progressive enhancement. Build it around a useful current task and plan to remove or revise the integration if the implementation changes. Follow the [WebMCP specification](https://webmachinelearning.github.io/webmcp/) and browser documentation for feature status. The document, browser channel, and agent capability can develop on different schedules. Document the combination your own team supports.

The planning question is also about ownership. A frontend developer may implement the tool while the backend team owns result correctness and the support team handles questions about unexpected output. Decide who reviews changes to the contract and who disables the tool if it becomes unreliable. A clear handoff makes the feature easier to operate after an initial demo.

Before considering a broader rollout, ask what would justify it. Better task completion and fewer incorrect guesses are useful evidence. A browser announcement or a polished demonstration is less informative about your users’ actual needs. Choose a public read-only task, verify that the structured result agrees with the website, and keep the human route available. If the pilot produces a measurable improvement, use that evidence to choose the next task.

## References

- [WebMCP community specification draft](https://webmachinelearning.github.io/webmcp/)
- [Chrome developer documentation for WebMCP](https://developer.chrome.com/docs/ai/webmcp)
- [Chrome guidance on designing WebMCP tools](https://developer.chrome.com/docs/ai/webmcp/best-practices)
- [Model Context Protocol documentation](https://modelcontextprotocol.io/)
