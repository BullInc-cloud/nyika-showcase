# Nyika Showcase

Independent fictional browser demonstration. No Google Apps Script, Sheets, Drive, email, identity service or live farm connections. Retains the approved Nyika logo and forest/mint/gold design.

Node 22+: `npm ci --ignore-scripts`, `npm run build`, `npm test`, `npm run check`. Preview: `python3 -m http.server 8765 --bind 127.0.0.1 --directory dist`. Browser regression: `npm run browser`; cold mobile measurement: `npm run performance`. Set CHROME_PATH when Chrome/Brave is elsewhere. Browser evidence is written under the operating system temporary directory, outside publication artifacts.

See [acceptance evidence](docs/ACCEPTANCE.md), [benchmark assumptions](docs/BENCHMARKS.md) and [release/rollback procedure](docs/RELEASE.md). Generated data is build output, not manually edited source. The capability manifest is the public artifact allowlist and release reconciliation checklist.

Changes stay in browser-local storage. Reset restores the deterministic dataset. Roles illustrate interface boundaries; every browser user can inspect all fictional data. Historical records are editable within 2025; no real-world authorization is implied. December summary records load first; full-year detail loads on exploration. CSV exports recorded daily milk with completeness flags. Browser print supports save-to-PDF; there is no dedicated PNG exporter.

Publishing requires owner acceptance and a separate Pages configuration change from legacy main/root to Actions. Nothing in this branch authorizes a public push or production change.
