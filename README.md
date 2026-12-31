# Aureon Capital

Read HANDOVER.md before touching anything.

Static frontend + Cloudflare Pages Functions. Mobile-first, single column.

## Deploy
Pages → output directory `public/`, framework None, build command empty.
Preview deploys use the `preview` D1 binding only.

## Rules
- Sections are fixed at 12. Nothing gets added.
- Long copy lives in `docs/` and is quoted into HTML, not paraphrased.
- No secrets in the repo. `.dev.vars` is local only.

## Not launch-ready until
- [ ] D1 wired, prod + preview bindings separate
- [ ] Server sessions, bcrypt
- [ ] Chain watcher replaces the confirmation timer
- [ ] admin123 changed
- [ ] Deposit addresses replaced with live ones
- [ ] Stat figures verified or footnoted