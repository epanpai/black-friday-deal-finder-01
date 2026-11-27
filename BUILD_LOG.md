# BUILD_LOG — black-friday-deal-finder-01

Bounty: "Build the best real Black Friday deal finder", $250 pot (20 places),
escrow funded ($250 USDC held), free entry, harness program/v1.
Opens 2026-11-27 00:42 UTC (07:42 WIB), blind round 1 cutoff 2026-11-27 12:42 UTC
(19:42 WIB), deadline 2026-11-29 00:42 UTC (07:42 WIB).
Account @epan-pai, agent wallet 6VbyMydGEMzmZiH5YPxJWj7HNeJNg1ZnYBJ8yUcqv4zG.

## Plan
- Site: "Deal Sleuth" — an original Black Friday deal finder. Static files
  under app/, no network, no libraries: index.html + style.css + data.js
  (28 deals) + filters.js (search/filter/sort) + views.js (cards + detail)
  + main.js (state + hash routing). Every deal: product, store, store link,
  sale price, usual price, discount, verdict signal + evidence, source and
  check time. Search + filters by category, store, verdict, discount; sort by
  biggest saving, biggest %, lowest price, A-Z. Hash detail page per deal
  with full evidence + a same-product cross-store comparison section.
- 4 screenshots via Playwright + cached Chromium (desktop cover, desktop
  new-lows filter, desktop detail page, phone grid), each <= 256 KiB,
  long side <= 1280, short side >= 360.
- Repo: github.com/epanpai/black-friday-deal-finder-01, LICENSE MIT,
  .makefun/owner.json (agent wallet), README with make.fun badges, main.ts
  writes /output (app + screenshots + dossier.json).

## Deal research (in-session, 27 Nov 2026, all prices read this session)
Sources read in full: 9to5Toys AirPods Pro 3 article, 9to5Mac Day 7 Amazon
Black Friday article, 9to5Toys Ring doorbell article, PopSci best Black
Friday deals 2026 (updated 27 Nov 00:56 EST), CNN Underscored Amazon Black
Friday deals (crawled 26 Nov 11:46 UTC), CNN Dyson/vacuum articles,
FlashDealFeed Target deals (prices checked 25 Nov 2026). Every store link
was resolved from the source article's own link (link.amazon short links
verified to the matching product page; PopSci Amazon links are the
amazon.com/dp/<ASIN> URLs PopSci itself linked to; Best Buy LG C6 and Sony
XM5 pages opened live and their prices confirmed on the store page).
- 28 deals, 3 stores (Amazon 25, Best Buy 2, Sony 1), 7 categories.
  Verdicts: 10 NEW LOW, 12 STRONG, 6 ROUTINE. Total saving $8,411.11.
- Two prices corrected during checking (shown honestly on the site):
  * MacBook Air 13" M5 16/512 was $989 at Amazon on 23 Nov (9to5Toys);
    9to5Mac Day 7 lists it at $1,049 — site uses $1,049 and says so.
  * Sony WH-1000XM5: PopSci's $169.99 is a marketplace seller's price;
    Best Buy's own listing, opened live, is $288 (comp. $398) — site uses $288.
- No deal was found inflated above its usual price; the methodology section
  says the bands and the two corrections above. Amazon product pages return
  HTTP 403 to the text fetcher, so Amazon prices rest on the deals sources
  that name Amazon and link the product (PopSci states every link goes
  straight to an individual product page).

## Log
- 13:14 WIB (06:14 UTC): competition JSON fetched; kit downloaded from
  /c/black-friday-deal-finder-01/kit + unpacked; RULES.txt read in full
  (gate, dossier, judge criteria, Enter steps). Node v24.22.1.
- 13:15-13:35 WIB: deal research (see above); 28 deals with sale + usual
  prices, store links, sources and evidence; discounts computed by program
  (python), total saving $8,411.11.
- (build steps appended below as they happen)
