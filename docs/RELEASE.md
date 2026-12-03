# Owner acceptance and publication

Do not publish before owner acceptance. Current published rollback reference: `85fa7b4` (prior site commit `0cf68a8`). Local branch: `codex/m081-showcase-expansion`. Private history has never been imported.

Local preview: `npm run build`, then `python3 -m http.server 8765 --bind 127.0.0.1 --directory dist`. Open http://127.0.0.1:8765. This is the independent public showcase, not a production Apps Script preview. For private Farm Manager acceptance continue using its existing deployed Apps Script URL.

Validation: `npm run build && npm test && npm run check`. Review the exact diff, untracked files, staged contents and proposed history before any public push. The explicit artifact allowlist is capabilities.json; build copies only these files into dist. Privacy checks reject unknown artifacts and common credentials, live spreadsheet/deployment links, addresses and private configuration patterns. These checks supplement manual review; pattern scans cannot prove that arbitrary business records are fictional.

Current remote Pages configuration is **legacy main/root**. The candidate workflow does not itself change that setting. After acceptance and before any main update, the owner must separately authorize and change Pages source to GitHub Actions. Otherwise a main push can trigger legacy publication without the workflow gate. Configure required owner reviewers on the existing github-pages environment if supported. Review and push only the public showcase branch, merge the exact accepted commit, then manually dispatch with its full SHA. The workflow publishes only main at the supplied matching SHA, after validation. It grants Pages write/OIDC only to the publication job. No scheduled jobs, AI calls or paid services.

A private release requires a manual showcase review: compare its release evidence to capabilities.json, document implemented/simulated/planned changes, generate fictional records and open a public-only candidate. No private source or history is copied automatically. This manual requirement has no machine-enforced private-repository integration in this candidate.

Rollback after an authorized publication: select the preserved public rollback commit, validate/rebuild and explicitly authorize its publication through the same process. Do not reset or rewrite public history. Private production Version 10 rollback remains independent and is outside this task.

M08.1A performance closure: `npm run performance` now measures three fresh contexts under the original mobile throttling and gates on median LCP, CLS, initial transfer and annual report calculation/DOM/frame time. Preserve all samples; do not substitute a best run. Current measured results and limitations are appended to ACCEPTANCE.md. No release or rollback authorization has changed.
