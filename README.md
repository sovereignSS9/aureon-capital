# Aureon Capital

Read HANDOVER.md before touching anything.

Static, single page. Plain HTML, CSS, JS. No build step, no dependencies, no backend.

## Rules
- Sections are fixed at 12. Nothing gets added.
- Long copy lives in `docs/` and is quoted into HTML, not paraphrased.
- No secrets in the repo. `.dev.vars` is local only.

## Deploy
Cloudflare Worker, connected to `main`. Push deploys. No build step, no bindings, no functions.

## Docs
- `HANDOVER.md` — read first
- `docs/funds-path.md`, `docs/identity-layers.md` — reasoning behind those sections
- `docs/GO-LIVE.md` — pre-launch checklist

## Not launch-ready until
- [ ] Deposit addresses replaced with live ones
- [ ] Stat figures verified or footnoted
- [ ] Telegram handle and support email are real