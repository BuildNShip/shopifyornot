---
title: "Run a Happy Hour or Weekend Sale on Shopify Automatically"
description: "Set up a Shopify happy hour discount that repeats every week: scheduled copies, a Shopify Flow on/off pair, time zones, banner copy and honest cart endings."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Shopify Flow", "Scheduling", "Hype Discounts", "Automation"]
keywords: ["shopify happy hour discount", "shopify recurring discount", "shopify weekend sale", "schedule shopify discount every week"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-happy-hour-discount.webp"
    alt: "Poster reading “Happy hour every Friday” beside a checklist: 4 PM – sale on; 6 PM – sale off; next Friday – repeats; time zone – say it"
---

A Shopify happy hour discount can run itself, but not from one discount. Each Shopify discount has a single start and a single end, so a weekly sale needs either a scheduled copy for each date or two Shopify Flow workflows, one that starts the sale and one that stops it.

For a month-long trial, make the copies. For a sale that repeats all year, use Flow.

We’re a Shopify agency, and we don’t build Hype Discounts, which is one of the options below. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield roasts to order at Ridgeline Roasters on Friday evenings. She wanted more orders in before the roaster went on, so she tried 15% off whole beans every Friday, 4 to 6 PM.

For three weeks she switched the discount on and off by hand. On the fourth she was driving at 6 PM. The sale ran until Saturday morning.

## Pick a method

| Method | Good for | App needed | Watch out for |
| --- | --- | --- | --- |
| Scheduled copies | A trial of 4 to 8 dates | None | You make each copy yourself |
| Flow moves products in and out of a sale collection | Every week, a set list of products | Shopify Flow (free) | Up to 100 products per lookup |
| Flow toggles a Hype campaign | Every week, any Hype offer | Flow and Hype Discounts | Needs two workflows and the right ID |
| A Shopify Rollouts event | One weekend, with a theme change | None (Basic plan or higher) | It ends once; the docs describe no repeat |

## Method 1: Schedule a copy for each date

This is the simplest route, and nothing can fail halfway through.

1. In your Shopify admin, go to **Discounts** and create the discount.
2. Under **Active dates**, set the first Friday, 4:00 PM to 6:00 PM.
3. Save it, then [duplicate it](https://help.shopify.com/en/manual/discounts/managing-discounts) and change both dates to the next Friday.
4. Repeat for the month. Name them by date, such as “Happy Hour Jan 8”.

January 2027 needs four: January 8, 15, 22 and 29. For automatic discounts, remember that a store can have up to 25 [active or scheduled during the same period](https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts), including app discounts.

Don’t reuse one discount by reactivating it. Shopify says a reactivated expired discount [has no set end date](https://help.shopify.com/en/manual/discounts/managing-discounts), which is how a two-hour sale lasts all weekend.

## Method 2: Let Shopify Flow run it every week

Flow’s [action list](https://help.shopify.com/en/manual/shopify-flow/reference/actions) has no dedicated action to switch a discount on or off. The way around it is neat: leave the discount on all the time, and change which products it covers.

**Set up once:**

1. Create a collection called “Happy Hour” that you fill by hand, not by conditions. Leave it empty.
2. Create an automatic discount: 15% off, applied to **Specific collections**, and pick “Happy Hour”. Set no end date.
3. Tag every product that should join the sale `happy-hour`.

**Then build two workflows:**

| Step | Workflow 1: start | Workflow 2: stop |
| --- | --- | --- |
| Trigger | **Scheduled time**: Friday, 4:00 PM, every 1 week | **Scheduled time**: Friday, 6:00 PM, every 1 week |
| Find products | **Get product data**, with the query `tag:happy-hour` | The same query |
| Loop | **For each**, on the product list | **For each**, on the product list |
| Action | **Add product to collections**: Happy Hour | **Remove product from collection**: Happy Hour |

This follows Shopify’s own pattern of [a scheduled trigger, a product lookup and a loop](https://help.shopify.com/en/manual/shopify-flow/reference/actions/get-product-data). Its template “Add products with a tag to a collection in the future” gives you a head start on workflow 1.

Three limits to know:

- **100 products per lookup.** For more, split them across two tags.
- **Check the query.** Shopify warns that a query that fails can return all results instead of none. Preview it first, or you could put the whole catalog on sale.
- **The trigger runs [at most every 10 minutes](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/scheduled-time)**, which is fine for a weekly sale.

If the collection is visible on your store, it will look empty between sales. Leave it out of your menu, or link to it only during the sale.

### Is there a direct on/off switch?

Perhaps. Flow’s **Send Admin API request** action can call many of Shopify’s API mutations, but Shopify says [some discount mutations aren’t supported](https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-admin-api-request) and doesn’t list which. Look for `discountAutomaticActivate` and `discountAutomaticDeactivate` in the action’s own list before you plan around them.

## Method 3: Toggle a Hype campaign from Flow

If the offer is already a Hype Discounts campaign, Hype adds a [Toggle Hype campaign](https://discount-docs.usehype.com/docs/turn-campaigns-on-and-off-with-shopify-flow-1181468c-af62-4a63-811c-fc20a7cf1a6f) action to Flow. The campaign’s blocks hide when it’s off.

1. Open the campaign’s summary page. Copy the ID between `/campaigns/` and `/summary` in the address bar. **Copy discount ID** is a different number and won’t work.
2. Create a workflow with a **Scheduled time** trigger for Friday, 3:50 PM. Add **Toggle Hype campaign**, paste the ID and tick **Enable/Disable campaign**.
3. Create a second workflow for Friday, 6:00 PM, with the same ID and the box left unticked.
4. Turn on both.

Start ten minutes early because Hype’s changes [can take up to 10 minutes to show](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949). Leave the campaign without an end date: the action doesn’t change its dates, so you’d have to fix a passed end date by hand.

An automatic campaign uses one of your 25 automatic discount slots while it’s on.

## Weekend sales: the midnight trap

A weekend sale ends when Sunday ends, which is **Monday at 12:00 AM**, not Sunday at 12:00 AM. Get this wrong and you lose the whole of Sunday.

| Sale | Start | Stop |
| --- | --- | --- |
| Friday happy hour | Friday, 4:00 PM | Friday, 6:00 PM |
| Saturday and Sunday | Saturday, 12:00 AM | Monday, 12:00 AM |
| Friday evening to Sunday | Friday, 5:00 PM | Monday, 12:00 AM |

Shopify discounts use your store’s time zone. Flow’s trigger does too unless you pick another. For the exceptions, see [which clock each part of a sale uses](/blog/shopify-sale-wrong-start-time).

## Banner copy that stays true all week

Flow won’t swap your announcement bar. So write one line that’s true on any day:

- “Friday happy hour: 15% off whole beans, 4–6 PM Eastern (1–3 PM Pacific).”
- “Weekend price: 10% off decaf, every Saturday and Sunday.”
- In the email: “Starts at 4 PM Eastern. Ends at 6 PM. Back next Friday.”

Always name the time zone. And if the sale returns every week, don’t write “last chance”. The FTC has [called out countdown timers](https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers) on offers that aren’t really time-limited. A timer is fine if the price does go up at zero. Our guide to [countdown timer types](/blog/shopify-countdown-timer-types) covers recurring ones.

## What happens to carts at 6 PM?

Shopify’s pages don’t spell out what a shopper sees if a discount ends while they’re at checkout. Assume the price can go back up, and plan for it:

- **Add quiet minutes.** Advertise 6:00 and stop at 6:10. Nobody complains about extra time.
- **Decide your rule for near misses.** One friendly option: honor the price for anyone who writes the same evening.
- **Test it.** Fill a cart at 5:55 in a private window and check the total again after the stop.

## Is it earning anything?

Do the sum before you repeat it. A bag at $18 that costs $9 earns $9. At 15% off it sells for $15.30 and earns $6.30. If a normal Friday from 4 to 6 PM sells 20 bags ($180 profit), you need 29 bags to do better.

Compare whole Fridays too. If Friday’s total hasn’t moved, regulars may just be waiting until 4 PM.

## How Dana handles it now

Dana used the collection method, since her offer never changes. She tagged 12 whole-bean coffees and tested both workflows on one bag on a Tuesday. She set the stop for 6:10 PM.

She also added a third workflow at 6:30 PM: **Get discount data** with the query `status:active`, then an internal email with the list. That catches other forgotten discounts. For the happy hour itself, she checks on her phone that the collection is empty.

## FAQ

### Can a Shopify discount repeat every week?

Not by itself. A discount has one start and one end. Schedule a copy for each week, or use Shopify Flow’s **Scheduled time** trigger to run the sale.

### Can Shopify Flow turn a discount on and off?

It has no dedicated action for it. Flow can move products in and out of a discounted collection, or toggle a campaign from an app that adds its own action, such as Hype Discounts.

### Do I need one workflow or two?

Two. One starts the sale and one ends it. Test the second one first, because that’s the one that costs money when it fails.

### What time zone does Shopify Flow use?

Your store’s time zone by default. You can choose another in the **Scheduled time** trigger.

**Related:** [How to Schedule a Shopify Black Friday Sale](/blog/shopify-schedule-black-friday-sale) · [Shopify Sale Started at the Wrong Time? Fix the Clock](/blog/shopify-sale-wrong-start-time) · [Shopify Rollouts: Launches, Events and A/B Tests](/blog/shopify-rollouts) · [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math)
