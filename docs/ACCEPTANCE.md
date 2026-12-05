# M08.1 / M08.1A acceptance record — ACCEPTANCE READY

3 December 2026, Africa/Nairobi. Local candidate, no public push or publication. Private production branch, operational records, sharing, recipients, triggers and reporting automation were not changed. Public site rollback reference remains 85fa7b4. Implementation checkpoint: 8575fb0.

| Item | WHAT and WHY | WHERE | Verification EVIDENCE | NEXT action |
|---|---|---|---|---|
| SC-01 | Reconciled current capability baseline to avoid presenting planned features as live | capabilities.json, RELEASE.md | Private main 01dfdcb; tag m09-production-v11 resolves to annotated tag object; live read-only deployment inspection reports Version 11; fresh eight-file saved HEAD pull exactly matches preserved release readback including manifest. Public main 85fa7b4, only main branch, Pages legacy main/root. Existing showcase source/assets/history inspected. | Owner review of capability representation. Fresh immutable version source was not independently re-exported in this task; preserved release readback and production status support that mapping. |
| SC-02 | Research separates units, sample limits and illustrative assumptions | BENCHMARKS.md, model.mjs | Four supplied sources reviewed; direct cost PDF failed, indexed PDF excerpts used. 2018 kg not relabelled L; 2026 case not represented as 2025 evidence. | Owner assess plausibility; no research yield or profit claims implied. |
| SC-03 | Deterministic fictional year, historical dry periods and missing observations | model.mjs, scripts/test.mjs | Seed 8102025: 8 cows, 5,840 readings, 33,332.7 L, 12 products, 92 deliveries, 197 expenses, 69 events. Six tests pass: exact integer aggregation at individual/session/day/week/month/year; determinism; zero/missing; dates; signed distribution; deduplication/void behavior. | Review dataset profile. |
| SC-04 | Grouped labour and additional expense, corrections/void audit, supply separation | app.mjs, model.mjs | Browser create/correct/void, labour review, required reason, retained before/after history, read-only family perspective and supervisor finance navigation checks passed. Confirmed deliveries counted once, draft excluded, void releases linked purchase suppression. | Owner review expense wording and source distinctions. |
| SC-05 | Historical periods, overview, trends, updates, supply alerts and supported simulated workflows | index.html, app.mjs | Browser milk replacement, supply draft/confirm, CSV download, reload persistence and reset passed. Eight views at five widths (40 checks) had no horizontal overflow and no unhandled JS errors. Mobile screenshot visually inspected. Browser print is available; native print/PDF output was not visually inspected; no PNG exporter. | Owner exercise local preview; inspect print/PDF output. |
| SC-06 | Build, tests, artifact allowlist, privacy, browser regression, cold performance and explicit publication gating | .github/workflows/pages.yml, scripts/, RELEASE.md | Pinned actions and dependency/lockfile; standard free runner; minimal per-job permissions; path filters, concurrency, no schedules or AI API. No workflow run dispatched remotely. | Owner authorize Pages source change before any main update; approve exact commit and manually dispatch. Private-release review is a documented manual requirement; no automated private-repository sender/issue integration installed. |
| SC-07 | Prevent leakage and disclose measured limits | scripts/privacy.mjs, docs/evidence/ | Exact dist allowlist passes; full public artifact 656,967 bytes. Source scan over 18 files found one match: the privacy scanner's own private-key pattern literal, manually reviewed as safe. Existing reachable public history content scan found no credential/live binding matches. No private Git history imported. | M08.1A median performance targets pass; owner acceptance and separately authorized publication remain pending. |

## Historical M08.1 measured results

Cold mobile test: headless installed Brave, 390×844, DPR 1, cold cache, 4× CPU slowdown, 1.6 Mbps download, 150 ms latency, local HTTP with no compression. Latest result: initial transfer **118,100 bytes**, **LCP 3.116 s (FAIL)**, **CLS 0.04043 (PASS)**, annual calculation/DOM/frame **1,655.2 ms (FAIL)**. Earlier prerender run: LCP 2.024 s, annual 1,178.3 ms. Scores varied under local host load; do not infer hosted or field performance. The performance command exits nonzero when any acceptance threshold fails. No hosted performance claim is made.

Latest unthrottled functional run: all 40 view/width combinations pass; max Playwright interaction elapsed 940 ms, including automation overhead. This timing does not supersede the throttled failure. Six Node integrity tests pass. Actual GitHub Actions execution and post-publication HTTP behavior remain untested because publication is prohibited.

Resolved defects: removed hardcoded/random summary figures; corrected absent persistence/reset; added expense lifecycle and source-aware summaries; reserved content height to reduce layout shift; progressively load full-year detail; prerender opening figures so they do not wait for data fetching; avoid duplicate annual report calculations. A concurrent local test port collision was a harness failure, resolved by running checks sequentially. No application error was inferred from it.

## Preview, operations and resources

Owner preview: http://127.0.0.1:8765 while the local preview server is running. Restart with the command in README. It is an independent public showcase preview, not a deployed Apps Script Farm Manager acceptance URL. Original public URL remains unchanged.

Actual model identification available: GPT-6-based Codex; exact deployed model variant and token/usage/cost counters unavailable. Work ran approximately 17:48–18:05 EAT (about 17 minutes; no precise turn timer). No owner interruptions. Additional expenditure KES 0; no paid service or subscription added. Public-repository standard Actions and Pages use existing free hosting; service quotas and policies still apply.

Repository occupied about 11.4 MB including a 9.9 MB development browser-control dependency, build output and generated JSON (baseline clone 244 KB). Temporary browser dependency duplicated about 9.9 MB during testing and is removed at handoff; screenshots and result evidence are retained locally. Owner-only readback storage is separate and contains eight source files plus its binding; no such files enter the showcase repository. Exact total machine storage delta, existing cache growth and billable model usage unavailable.

Original M08.1 next actions (performance targets are now closed below): inspect print/PDF; obtain owner acceptance; authorize Pages configuration change; review exact staged files/history; push only accepted public source; merge and manually publish the accepted SHA. Follow RELEASE.md for rollback. Do not alter private production or automate transfer of private source.


## M08.1A — performance closure (3 December 2026)

**Verdict: ACCEPTANCE READY for the requested performance closure**, subject to owner acceptance. Commits 8575fb0 and f9a4819 remain ancestors of this work. Performance implementation checkpoint: 9485da7. No public push, publication, private production source change or operational write occurred. BENCHMARKS.md and the deterministic generator remain unchanged.

### Profiling before changes

Three new baseline runs used the original conditions: installed headless Brave 157.0.8103.79; cold cache; separate fresh browser contexts; 390×844 at DPR 1; 4× CPU slowdown; 1.6 Mbps download and 150 ms latency; local HTTP without compression. The annual measure starts after full-year detail loads, dispatches the annual period change and ends on the next animation frame, matching the original calculation/DOM/frame timing. It does not claim final compositor or field timing.

| Measurement | Original M08.1 single result | Fresh baseline median (3) | Final median (3) | Target |
|---|---:|---:|---:|---:|
| LCP | 3.116 s | 2.048 s | **1.640 s** | ≤2.500 s |
| Annual calculation/DOM/frame | 1,655.2 ms | 338.7 ms | **339.1 ms** | ≤1,000 ms |
| CLS | 0.04043 | 0.04043 | **0** | ≤0.1 |
| Initial transfer | 118,100 bytes | 117,800 bytes | **118,677 bytes** | ≤1,500,000 bytes |

The fresh baseline already passed. Historical failure versus this baseline demonstrates host variability; it is not all attributable to code changes. End-to-end annual medians are effectively unchanged within noise, while initial LCP improved by about 20% against the fresh baseline.

Diagnostics after each baseline timed interval separately measured full-year report calculation (50.3/119.8/398.3 ms; median 119.8 ms) and formatting 365 values (83.3/130.0/499.7 ms; median 130.0 ms). Reusing a single Intl formatter took 3.9/4.9/18.5 ms; median 4.9 ms. Resource timings showed model.mjs starting around 1.8–2.3 seconds after navigation, after the parent module was parsed. A baseline annual report contained 1,191 DOM elements.

### Proportionate changes and evidence

- Reuse two locale formatters for litres and money rather than constructing formatting options repeatedly for every daily row. Representative display values match the previous output exactly.
- Aggregate daily and cow statistics in one pass instead of repeated per-cow filtering and reductions. No memoized report cache or invalidation scheme was introduced. A direct comparison against f9a4819 passed **1,096 daily/weekly/monthly/annual report windows** and exact generated-dataset equality.
- Preload the existing model module and prerender the existing navigation/title to remove the dependency waterfall and the navigation layout shift. Logo pixels, CSS, labels, report rows and supported controls remain unchanged.
- An experimental overview JSON preload increased competition with the opening logo request and produced intermediate median LCP 2.864 s. It was removed. The final build retains progressive full-year loading without eager overview preloading. Intermediate evidence is preserved rather than discarded.
- The performance command now runs three isolated contexts, records every run/resource timing, checks all 365 annual rows rendered and gates on the median. Functional tests wait for JavaScript readiness because navigation now exists in the generated HTML before handlers attach.

Final individual runs: LCP **1.244 / 2.004 / 1.640 s**; annual **1,339.3 / 339.1 / 318.7 ms**; CLS **0 / 0 / 0**. One annual sample still exceeded one second. The requested median gate passes, but tail latency remains sensitive to local host scheduling. This is not a promise that every run or real mobile device will meet the limit. Final performance measurements ran without concurrent regression tests. Earlier intermediate measurements overlapped a short equivalence check and are diagnostic only.

Raw evidence: [baseline and profiling](evidence/m081a-before.json), [intermediate experiment](evidence/m081a-intermediate.json), [final three runs and medians](evidence/m081a-after.json). Existing M08.1 evidence is preserved.

### Updated SC-01–SC-07

| Item | Status, evidence and next action |
|---|---|
| SC-01 | Preserved. GitHub public main remains 85fa7b4 and private main 01dfdcb. Fresh read-only inspection confirms production Version 11 and all eight saved HEAD files match prior readback. No capability or deployment changes. Next: owner acceptance. |
| SC-02 | Preserved. No repeated research or simulation calibration changes; existing BENCHMARKS.md remains authoritative. Next: no performance-related action. |
| SC-03 | Preserved. Exact generated dataset and 1,096 report-window comparisons match f9a4819; integrity suite rechecked. Next: owner review. |
| SC-04 | Preserved. Existing expense, audit and supply workflows are included in browser regression. Next: owner acceptance. |
| SC-05 | Preserved. Same reports, trends, layout and local workflow controls; regression evidence recorded below. Existing native print/PDF visual inspection limitation remains; no PNG exporter added. Next: owner preview review. |
| SC-06 | Updated. Existing workflow invokes the upgraded three-run median performance gate; no dependency, permission, hosting or remote workflow changes. Existing Pages-source and manual private-release-review setup limitations remain. Next: owner acceptance before separate release configuration approval. |
| SC-07 | Performance medians pass. Final regression, artifact privacy and source review results below. Next: owner acceptance; no publication authorized. |

### Final regression, privacy and resources

- Six existing integrity tests pass. Direct old/new report equivalence passed 1,096 windows and exact generated-dataset equality. Formatting checks preserve zero, negative, fractional and large litre values.
- Browser regression passes all 40 page/width checks at 360, 390, 430, 1200 and 1440 px with zero horizontal overflow and zero unhandled JavaScript errors. Milk replacement, draft/confirmed supply delivery, grouped expense create/correct/void audit, perspective boundaries, CSV export, reload persistence and reset all pass. Maximum unthrottled Playwright interaction elapsed: 629 ms. Updated mobile screenshot was visually inspected. See [browser evidence](evidence/m081a-browser.json).
- Final explicit public-artifact allowlist/privacy check passes: 657,844 bytes across the same allowed files. Artifact size grew 877 bytes; initial median transfer is also 877 bytes above the fresh baseline. Generator and dataset contents are unchanged. Source/docs scan before final handoff found only the scanner's own private-key pattern literal, manually reviewed as harmless. No private config, credentials, operational records, new public files or private history were introduced.
- No new dependencies, subscriptions, infrastructure, scheduled work or AI APIs. Additional expenditure KES 0; recurring hosting/release cost assumptions remain unchanged. Existing pinned playwright-core is reused. At 18:14 EAT, repository footprint was 11,592 KiB versus 11,564 KiB at task start (+28 KiB before final checkpoint objects); this includes the unchanged 9,860 KiB browser-control dependency. Full artifact occupies 656 KiB on disk. Profiling/evidence files are small JSON/text files; exact whole-machine disk delta and browser peak memory/CPU usage were not measured.
- Codex model family available: GPT-6; exact model variant, token/usage and billable counters unavailable. Recorded clock interval: 18:08:06–18:16:02 EAT (7 minutes 56 seconds); initial instruction reading preceded it. At 18:16 EAT, footprint including the implementation checkpoint was 11,636 KiB. No owner interruption, publication, private production write or expenditure occurred. The only failed experiment was the removed eager JSON preload; no ongoing optimisation loop is required.
- Owner preview at http://127.0.0.1:8765 was fetched successfully and contains the current module-preload build. Existing restart and rollback procedures in RELEASE.md still apply.

Next: owner acceptance. Publication remains prohibited until separately approved, including the existing Pages source configuration change. Original native print/PDF visual review, remote workflow execution and hosted/field performance limitations remain disclosed and were not part of this narrowly scoped performance closure.

## M08.1B controlled public release — 5 December 2026 (LIVE)

Owner accepted M08.1A commit `db3c2a4`. Publication commit `3fad9fa9a53d98a09124161191db7a04535c5cfa` contains that exact candidate plus only the CI corrections `c4fd8ab` (portable Playwright Chromium setup) and `3fad9fa` (Ubuntu 24.04 runner pin). `Preview.command` remains untracked and was excluded from GitHub. Public rollback source is the immutable repository commit `85fa7b45d2b1e5f1debf34519a3426272e01ac75`.

Development branch CI run [47494418584](https://github.com/BullInc-cloud/nyika-showcase/actions/runs/47494418584) exposed Playwright 1.58.2 incompatibility with `ubuntu-latest` resolving to Ubuntu 26.04. The unchanged version and lockfile succeeded on pinned Ubuntu 24.04 in non-deploying [run 47494489769](https://github.com/BullInc-cloud/nyika-showcase/actions/runs/47494489769): clean `npm ci`, Chromium/system dependency install, build, six integrity tests, artifact privacy check, 40 browser layout checks and three-run performance gate all passed. No thresholds were relaxed. Prior M08.1A three-run acceptance evidence remains above; CI host measurements are runner-specific and do not replace those local numbers.

Before the main update, Pages was changed from legacy main/root to Actions; the public URL was preserved. Main moved from rollback commit `85fa7b4` to publication commit `3fad9fa`. Explicit manual dispatch with the full approved SHA produced successful [run 47494664527](https://github.com/BullInc-cloud/nyika-showcase/actions/runs/47494664527), with validate and publish jobs both passing. GitHub Pages deployment `8305912222` reports environment `github-pages` and SHA `3fad9fa`. Pages reports workflow build type, built status and enforced HTTPS.

The existing URL [https://bullinc-cloud.github.io/nyika-showcase/](https://bullinc-cloud.github.io/nyika-showcase/) returned HTTP 200 over HTTPS. All seven `capabilities.json` allowlisted files returned HTTP 200 and matched the accepted local build byte for byte: index, app, model, manifest, logo, full-year JSON and overview JSON. The live headless Brave check passed navigation, full-year historical report (2025-01-01 to 2025-12-31, 33,332.7 L), Farm Expenses rendering and browser-local save, reset, and zero unhandled JavaScript errors. The first live script read the December view before the asynchronous annual load; a wait for the completed period made the representative check pass. No application defect was inferred. No operational data or private source entered the publication.

SC-01: release and private baseline reconciled, accepted commit preserved. SC-02: research assumptions unchanged. SC-03: deterministic dataset and integrity suite pass. SC-04: Farm Expenses CI and live checks pass. SC-05: live navigation, annual reporting, save/reset pass; native print/PDF visual inspection remains open. SC-06: non-deploying development validation and gated Actions publication pass; future approved updates use the manual dispatch process in RELEASE.md. SC-07: explicit artifact privacy check, byte identity and enforced HTTPS pass. No hosted field performance measurement or authenticated private role-session check is claimed for this fictional public showcase.

Actual resources: deployed artifact 657,844 bytes uncompressed across seven files; initial transferred resources and performance measurements remain documented in M08.1A evidence. Runner used standard GitHub-hosted Ubuntu 24.04 twice for the successful release workflow and once for development validation, plus one failed Ubuntu-latest development attempt. No paid service, subscription, external database or new dependency was added. Additional expenditure KES 0; exact shared Actions minutes, bandwidth and account quota balances were not available in this record. Local launcher and its cached preview files remain outside the published repository history. Private production, recipients, triggers and operational records were unchanged.
