# Go-live checklist

## Must be real before the link is posted
- [ ] `REPLACE_HANDLE` in both CTAs replaced with the real Telegram handle
- [ ] `TG` constant in `app.js` matches the same handle
- [ ] Support email in the footer is a live inbox
- [ ] Three addresses in `NETS` replaced with real ones
- [ ] QR generated from the live TRC20 address, replacing the "QR from live address" placeholder
- [ ] Ledger feed and inflow split labelled sample, or wired to the watcher

## Verify
- [ ] `?ref=test` reaches the page, is stripped to `test`, survives a reload
- [ ] Theme toggle persists; light is the default on a fresh visit
- [ ] Sheet opens, traps focus, closes on Escape, closes on backdrop tap
- [ ] Feed seeds four rows on open, then one every 5–11s
- [ ] Feed halts on tab hide and on close; no timer runs behind a closed sheet
- [ ] Reduced motion: no rise, no count-up, no pulse, chart drawn full
- [ ] Every section readable with JS disabled
- [ ] Console clean — no `[aureon]` warnings
- [ ] No external request except `t.me` links

## Deploy
- [ ] Worker is connected to `main`, push deploys, nothing manual
- [ ] Confirm Worker vs Pages. Current deploy is a Worker; README still describes Pages + D1.
- [ ] Cache-Control short on HTML, long on CSS and JS