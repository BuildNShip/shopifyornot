---
title: "Are Countdown Timers Legal in India? Real vs Fake Urgency"
description: "Are countdown timers legal in India? Yes, when the deadline is real. See which Shopify timers read as false urgency under the dark pattern rules, and the fix."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Countdown Timer Guides"
tags: ["Countdown Timer", "Shopify India", "Consumer Protection", "Dark Patterns", "Compliance"]
keywords: ["are countdown timers legal in india", "false urgency dark pattern", "fake countdown timer shopify", "evergreen countdown timer india"]
readingTime: "8 min read"
cover:
    url: "/blog/countdown-timer-legal-india.webp"
    alt: "Poster reading “Timers legal?” beside a checklist: real sale end – fine; resets daily – false urgency; per-visitor loop – false urgency; sale dates – keep records"
---

Are countdown timers legal in India? Yes, a timer that counts down to a deadline that really exists is fine: nothing in the rules bans timers as such. What India’s dark pattern guidelines ban is **false urgency**, so a timer that restarts, resets or counts down to a sale that never ends is the problem, not the timer itself.

From January 1, 2027, that matters more for a Shopify store. The [new e-commerce rules](/blog/ecommerce-rules-2027-shopify-india) make every e-commerce entity comply with the 2023 guidelines and run a yearly self-audit, and a fake timer is one of the first things that audit should catch.

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [E-Commerce Amendment Rules, 2026](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf), the Essential Countdown Timer help center and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## A tea store timer that starts over for every visitor

Tenzin runs a Darjeeling tea store on Shopify. His first flush product page shows “20% off ends in 14:59”, and every new visitor gets a fresh 15 minutes. When it hits zero, it starts again. The 20% off never actually ends.

*Tenzin is a fictional composite we invented for this guide, not a real client.*

He set it up to lift conversions. Reading the guidelines, he wasn’t sure if he had built a sales tool or a dark pattern.

## What the false urgency rule actually covers

False urgency is the first of 13 dark patterns listed in Annexure 1 of the guidelines. In plain words, it means falsely stating or implying that something is urgent or scarce, to push a user into buying or acting straight away.

It covers three kinds of claim:

- **Time pressure.** Its illustration is a sale falsely described as “exclusive” and for a limited time only.
- **False popularity.** Showing demand that isn’t real. The illustration is “Only 2 rooms left! 30 others are looking at this right now”, where the data is false or lacks context.
- **Limited quantity.** Saying stock is more limited than it really is.

The key word throughout is “false”. The guidelines don’t mention countdown timers by name, and nothing in them stops you showing a real deadline or real stock.

Two more points on status. Annexure 1 says its practices and illustrations “provide only guidance and shall not be construed as an interpretation of law”. And the Central Consumer Protection Authority’s decision on how the guidelines are read is final. So treat the examples as a guide to the regulator’s thinking, not a complete list.

## Are countdown timers legal in India? Fine vs risky timers

| Timer | What it shows | Risk |
| --- | --- | --- |
| Counts to the real end of a sale | Same end moment for everyone, and the price goes back up at zero | Fine, if the sale really ends |
| Daily dispatch cut-off | “Order in 2h 10m for dispatch today”, and you do dispatch same day | Fine, if the cut-off is real |
| Per-visitor timer that repeats | A fresh 15 minutes for each visitor, restarting at zero | High: the deadline isn’t real |
| Timer that resets at midnight | “Sale ends tonight” every night | High: the sale never ends |
| Timer left showing zeros while the discount carries on | A deadline that passed with nothing changing | Risky: the claim was false |
| “Only 3 left” or “12 people viewing” | Stock or traffic numbers | Fine only if the numbers are true |

The text doesn’t address one grey area: a per-visitor timer on an offer that genuinely ends for that visitor at zero, such as a one-time welcome price. It’s arguably real for that person, but it’s easy to undo by clearing the browser, and the guidelines don’t say either way. Ask a lawyer before relying on it.

## How Essential Countdown Timer’s settings map to the rule

We don’t build Essential Countdown Timer; this is based on [its public documentation](https://help.essential-apps.com/collection/1-essential-countdown-timer). Other timer apps have similar options under different names.

The app offers three timer types, each with its own setting under **Once it ends**:

- **Countdown to a date** counts to one end date and time for everyone. Under **Once it ends** you can pick **Unpublish timer**, **Show custom title** or **Do nothing** ([countdown to a date guide](https://help.essential-apps.com/article/5-countdown-to-a-date)).
- **Fixed minutes** gives each visitor their own countdown. Its end options include **Repeat the countdown**, which restarts the timer from the beginning ([fixed minutes guide](https://help.essential-apps.com/article/6-fixed-minutes-countdown)).
- **Daily recurring timer** runs on the days you tick under **Repeat on**, between a daily start and end time, and needs the Starter plan or higher ([daily recurring guide](https://help.essential-apps.com/article/7-daily-recurring-timer)).

Tenzin’s setup was fixed minutes with **Repeat the countdown**: a deadline that exists only on screen. **Do nothing** on any type leaves zeros showing after the deadline, which looks odd but claims nothing new. What matters is that the offer changes when the timer says it will.

For how each type behaves in detail, see our guide to [fixed-date, evergreen and daily timers](/blog/shopify-countdown-timer-types).

## How to set an honest countdown timer on Shopify

1. **Start from the real deadline.** Write down when the sale ends or when today’s dispatch cut-off is. If you can’t name one, don’t show a timer.
2. **Put the end date on the discount itself.** In your Shopify admin, go to **Discounts**, open the discount and, in the **Schedule** section, click **Set end date** ([Shopify’s amount off discount guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount)). Then the price really changes at zero.
3. **Match the timer to that moment.** Use a countdown to a date with the same end date and time as the discount. Check AM and PM around midnight.
4. **Choose what happens at zero.** **Unpublish timer** or **Show custom title** with a message such as “This sale has ended” both tell the truth.
5. **Use a daily recurring timer only for a real daily event**, such as the time your courier collects. Leave days you don’t dispatch, such as Sundays, unticked under **Repeat on**.
6. **Check stock and viewer claims.** Compare any “only X left” message with the real count on the [Inventory page](https://help.shopify.com/en/manual/products/inventory/getting-started-with-inventory/view-inventory) in your admin. If an app shows “people viewing” numbers, find out from its docs where the number comes from, and turn it off if you can’t.
7. **Don’t extend a sale at zero.** If you must, change the banner to a new announcement rather than letting the same “ends tonight” copy roll on, and check the [30-day prior price rule](/blog/prior-price-rule-shopify-sale) if the price changes again.

For placing the timer itself, see [add a countdown timer to Shopify product pages](/blog/shopify-product-page-countdown-timer).

## Keep records of every sale date

If anyone ever asks whether your “ends Sunday” sale really ended on Sunday, you want proof. A simple file is enough:

- The sale name, start date and end date, and the discount it used.
- A dated screenshot of the timer settings and of the discount’s **Schedule** section.
- A dated screenshot of the product page after the sale ended, showing the normal price.
- For daily cut-offs, a note of your courier pickup time.

The same file feeds your yearly dark pattern self-audit under rule 4(15), which asks you to check your platform is “free from dark patterns” and display a certificate. The rule gives no format for either, so keep the evidence in whatever form you’ll find again.

## What Tenzin changed

He switched the first flush timer to **Countdown to a date**, ending with the discount’s end date on April 30, set to **Unpublish timer**. His second timer, a daily recurring one, counts down to 2 p.m., Monday to Saturday, when his courier really collects. His record file has screenshots of both.

## What to ask a lawyer

Take these to a lawyer who handles consumer law:

- Is a per-visitor timer ever acceptable for an offer that genuinely ends per visitor?
- How long after a sale ends can the same discount come back before the earlier deadline looks false?
- Do “X people viewing” or “Y sold today” messages need a source or time period shown next to them?

## FAQ

### Does the rule apply to timers in emails and ads?

The guidelines apply to platforms, advertisers and sellers, and they’re about the design and messaging users see. An email countdown to a fake deadline makes the same false claim, so apply the same test.

### Can I run the same sale every weekend?

The guidelines don’t ban repeat sales. The risk is in the wording: if every weekend says “last chance”, the claim stops being true. Check the prior price rule too when the price keeps going up and down.

### Is a “free shipping ends at midnight” bar a problem?

Not if free shipping really stops at midnight. Set the discount’s end date and the timer to the same moment.

### Do I need to remove my timer app now the 2027 rules apply?

No. The guidelines have applied since November 2023; what’s new from 2027 is the mandatory yearly self-audit. Fix how the timer is set up, not whether you use one.

**Related:** [Fixed-Date, Evergreen and Daily Countdown Timers](/blog/shopify-countdown-timer-types) · [Add a Countdown Timer to Shopify Product Pages](/blog/shopify-product-page-countdown-timer) · [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples) · [Dark Pattern Self-Audit for Your Store: Steps and Certificate](/blog/dark-pattern-self-audit-certificate)
