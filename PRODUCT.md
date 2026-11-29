# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML and CSS with a little JavaScript, no build step, served by GitHub Pages from `main` at irimi.io.

## Users

Engineers who ship LLM agents to production at small AI startups. On teams that size they are usually the leads too, so they both try the tool and decide on it. They reach the site from a personal outreach email with a short summary and this link.

## Product Purpose

irimi gives AI agents shadow runs: record a workflow run in production, replay it on a branch with one change (a model, a prompt, code) with every write faked, and compare the two runs call by call.

The site exists to make that outreach email credible and to get the reader to join the mailing list for releases and early access. Demos and hands-on setup through a pull request are offered in the outreach itself.

## Positioning

irimi replays real production runs, not hand-written cases, so it tests a change against the traffic the agent actually saw. Evals cover the cases someone thought of. Tracing shows what happened after shipping. irimi answers what a change would have done to last week's real runs, before it ships, without sending the emails or charging the cards again.

## Operating Context

- Python SDK: `irimi.init()`, `@irimi.workflow` and `@irimi.function` around the agent's code.
- CLI: `irimi runs`, `irimi replay <run id>` (with `--diff`), `irimi diff <run id> <new run id>`.
- In production the SDK fails open: it never raises into the user's app and never blocks it. In a replay it fails closed: when unsure whether a call writes, it fakes the call and flags it.
- An LLM call in a replay whose settings all match a recorded call gets the recorded response; otherwise it is executed.

## Capabilities and Constraints

- v1 is open source (Apache-2.0) and self-run: SDK, server and CLI, installed with `pip install irimi`. The repo is github.com/irimi-io/Irimi.
- `pip install irimi` installs the rebuild only once 0.2.0.dev1 is fully published; until then the site must not promise a working install line.
- Coming, not built: a hosted platform with replay in CI on every PR that touches a workflow, and production runs replayed live on hosted branches such as staging with an LLM reading the diffs.
- Python only today. Other language SDKs and no-code platforms are planned, not available.

## Brand Commitments

- Name: Irimi, capitalized in running text; the logo wordmark is lowercase.
- No birds or bird motifs (origami.chat's logo).
- The site must not read as an enterprise platform, as AI-startup hype and gloss, or as a toy or hackathon project.

## Evidence on Hand

- The open-source repository and its README.
- Real CLI output captured from the end-to-end harness (record, replay with a change, diff).
- No customers, logos, testimonials, benchmarks or press yet. None may be invented.
- Open: whether a logo or wordmark exists, and whether a demo video is recorded.

## Product Principles

- Show the tool working; real commands and real output carry the argument.
- Claim only what v1 does today; hosted features are labeled as coming.
- Safety is part of the product: writes are faked in a replay, and the app is never blocked in production.
- Make the next step personal: a demo or a hands-on setup, not a self-serve funnel.
