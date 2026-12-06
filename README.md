# POS Sales Agent — Demo Landing Page

## What this is

A static, single-page demo landing site for the **POS Sales Agent MVP** — an agent
that reads a restaurant's Square POS sales in real time and turns them into a
Korean morning briefing and action suggestions for the owner.

It is built **only from the MVP spec** at
`~/workspace/your_files/pos-sales-agent-mvp-spec/pos-sales-agent-mvp-spec.docx`
(spec v1.0, 2026-12-06). No prices, customers, testimonials, or results were
invented. The $49/month price is the spec's **price hypothesis (미확정)** and is
labeled as such on the page.

## Important: this is a demo — no real POS connection

- There is **no live Square connection** on this page.
- Every number, message, and chart on the page is **clearly labeled sample/demo
  data** ("샘플 데이터 (데모)"). The alert messages are the spec's exact example
  messages; the sales figures, order counts, and menu ranking are illustrative
  samples, not any real restaurant's data.
- No customer names, testimonials, or pilot results are shown — the pilot has
  not run yet.

## Product facts (from the spec)

- **POS:** Square only, via OAuth, **read-only**. No writes (no menu/price/order
  changes), no card data collected.
- **Briefing:** every morning at **07:30**, in Korean — yesterday's closing
  summary + up to 3 suggestions for today.
- **Alerts — only 3:** sales drop, sellout risk, closing summary. One per day
  max per alert, no night sends (22:00–07:00), auto-stop after 3 false alarms.
- **Pilot:** 1 small Korean restaurant in Austin that already uses Square,
  2 weeks (D1–D10), judged by Go/No-go criteria on D10.
- **Go criteria:** briefing opened 5+ of 7 days, 3+ suggestions acted on,
  0 number mismatches vs Square, fewer than 3 alert false alarms, explicit
  willingness to pay $49/month.
- **Out of scope for the MVP:** Toast, Clover, delivery-app totals
  (DoorDash/Uber Eats), inventory/cost/accounting/payroll, automatic ordering
  or scheduling.

## Files

- `index.html` — the whole page (hero, demo dashboard, 07:30 briefing mock,
  3 alerts, **install on your phone (PWA)**, POS-vs-agent comparison, D1–D10
  pilot schedule, Go/No-go criteria, price hypothesis, FAQ)
- `styles.css` — all styling; mobile-first, system fonts only, no build step,
  no external JS libraries
- `manifest.webmanifest` — PWA manifest (name "POS Sales Agent", short_name
  "POS Agent", display standalone, theme color #0b6e4f, start_url ".")
- `sw.js` — minimal service worker: cache-first for the app shell
  (index.html, styles.css, manifest, icon), offline fallback message
- `icon.svg` — **placeholder icon** (green rounded square with white bars);
  replace with a real brand icon before launch

## PWA — installable, but no live push on this demo page

- The site is a real installable PWA: a manifest is linked, a service
  worker is registered, and it can be added to a phone's home screen
  (iPhone: Safari → Share → Add to Home Screen; Android: Chrome menu →
  Add to Home screen / Install app).
- The "Install on your phone" section on the page explains the 3-step
  install per phone, and that the 3 alerts + 07:30 briefing arrive as push
  notifications **after installing and allowing notifications** — with the
  honest iOS condition (iOS 16.4+, only when added to the home screen;
  Android is simpler).
- **This demo page sends no real push notifications.** Push is a planned
  pilot feature (step 1.5, after the text/message briefing of step 1); the
  page says so explicitly. No push subscription or notification is wired
  up here — the service worker only caches the app shell for offline use.

## How to view it

Open `index.html` directly in a browser, or serve the folder locally:

```bash
cd ~/workspace/pos-sales-agent-site
python3 -m http.server 8000
# then open http://localhost:8000/
```

Note: the service worker (and therefore the install prompt) only works
over http(s), not from a `file://` open — serve the folder as above to
test the PWA parts.

## Next step (not done here)

Pushing this site to GitHub Pages is a separate step — the parent agent will
do that next.
