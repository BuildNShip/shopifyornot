---
title: "Set Up Loyalty Points Expiry and Reminders"
description: "Part 11 of our Shopify loyalty series: set loyalty points expiry on Flits earning rules, then send warning and last-chance reminder emails before points lapse."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Loyalty Program Guides"
tags: ["Flits", "Loyalty Program", "Points Expiry", "Tutorial"]
keywords: ["loyalty points expiry", "shopify points expiry", "points expiration reminder email", "Flits points expiry"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-loyalty-points-expiry.webp"
    alt: "Poster-style cover: “Use them or lose them” in amber beside a notice that points expire in 30 days."
---

Loyalty points expiry gives customers a reason to come back and spend their balance, and it stops unused points from piling up for years. It only feels fair if customers hear about it first. This part covers how Flits sets an expiry on earned points, the two pre-expiry reminders, and the email and push options for sending them.

We’re a Shopify agency, and we don’t build Flits or have any tie to its developer. This series is an independent walkthrough based on [Flits’ public help center](https://getflits.freshdesk.com/support/solutions).

**Steps checked against the Flits help center on December 7, 2026.** This is part 11 of our [Shopify loyalty program series](/blog/shopify-loyalty-program-setup-guide).

## Maya’s story

*Maya is a fictional composite, not a real client: we made her up to show how a typical US store would set up a loyalty program.*

In [part 10](/blog/shopify-pos-loyalty-program), Maya moved Saltwood Candle Co. to the Established plan so shoppers at her farmers market stall could earn and redeem points on Shopify POS.

With BFCM behind her, she scrolled through her customer list and saw balances that hadn’t moved since spring. She didn’t want to quietly wipe anyone’s points. She also didn’t want an open-ended pile of rewards she’d still be honoring years from now.

She decided to give new order points a 12-month life, and to send two reminders before any of them run out.

## Why it matters

Unused points are a promise you still owe. An expiry date turns “someday” into a deadline, and a reminder turns that deadline into a reason to shop. Flits’ own help article on pre-expiry reminders frames them the same way: a nudge to redeem rather than lose the balance.

Without a reminder, expiry just looks like taking something back. With one, it’s a heads-up that a customer has a reward waiting.

## When to use it

- **You want earned points to have a shelf life:** set an expiry on your earning rules, covered here. The rules themselves are in [part 2](/blog/shopify-loyalty-points-earning-rules).
- **You want customers warned before points lapse:** the pre-expiry thresholds and emails, covered here.
- **You want to expire store credit once a year:** the yearly expiry rule in [part 6](/blog/shopify-store-credit-refunds).
- **You’d rather send reminders from Klaviyo:** see [part 15](/blog/shopify-loyalty-klaviyo-flow-integration).
- **You’re importing points from an old app:** expiry on imported balances is covered in [part 14](/blog/shopify-loyalty-migration-smile-io).

**Plan note:** according to Flits’ pricing page (December 2026), the points expiry tool and pre-expiry notifications are on the Established plan ($199/month). Some help articles list expiry under Growth as well; go by the pricing page.

## How loyalty points expiry works in Flits

Expiry is set rule by rule, not with one global switch. Each earning rule that supports it has its own expiry field in days, and the clock starts when the points are earned.

| Where points come from | Expiry setting the docs name |
| --- | --- |
| Orders (fixed or increment points) | **Expire the reward earned on orders after** |
| Birthday points | **Set expiry days for redeeming birthday points** |
| Social media actions | **Expire the reward earned after** |
| Bonus points campaigns | Optional expiry days |
| Manual adjustment for one customer | **set expiry days** (leave blank for no expiry) |

The docs’ own examples run from 1 day to 30 days. A 1-day expiry means points vanish if they aren’t used within 24 hours, so short windows suit one-off promotions better than everyday order points.

## How to set an expiry on order points

1. In Flits, go to **Loyalty Program › Earning Rules** and open your **Place Order(s)** rule.
2. Tick **Expire the reward earned on orders after**.
3. Enter the number of days the points should stay valid.
4. Under **Notifications**, enable **Mail** and/or **Push** so customers hear when they earn points.
5. Set **Status** to **Active** and click **Save**.

Repeat for any other rule you want to expire, such as birthday points.

## How to set up points expiry reminder emails

Flits splits reminders into two parts: when they fire, and whether an email actually goes out.

**Part 1: set the thresholds**

1. Go to **Loyalty program › Settings**.
2. Scroll to **Points expiry notifications**.
3. Click **Edit** next to **Warning threshold** and enter how many days before expiry the early reminder goes out.
4. Do the same for **Last chance threshold**, the final reminder closer to the date.
5. Click **Save**.

**Part 2: turn on the emails**

1. Go to **Notifications › Real time notifications** and open the **Points expiry** tab.
2. Click **Edit** on **Points expiry warning**.
3. Write the **Subject** and **Message**. You can use the variables `##customer_name##`, `##points##`, `##expiration_date##` and `##shop_name##`.
4. Use **Send test mail** or **Preview** to check it.
5. Click **Turn on**.
6. Repeat for **Points expiry last chance**.

| Setting | What it decides | Sends anything on its own? |
| --- | --- | --- |
| Warning threshold | When the early reminder fires | No |
| Last chance threshold | When the final reminder fires | No |
| Points expiry warning email | Whether and what the early email says | Yes, once turned on |
| Points expiry last chance email | Whether and what the final email says | Yes, once turned on |

A threshold without its email turned on sends nothing. Each email has to be turned on separately.

## Choose how reminder emails are sent

Flits isn’t a mail platform, so loyalty emails go out through one you connect under **Loyalty Program › Mail Notifications - settings › Mail domain setup**. The mail notifications article lists this feature for the Growth and Established plans.

| Option | What you enter |
| --- | --- |
| Mailgun | Domain name and secret key |
| Mandrill | Host, port, username and password |
| Sparkpost | Secret key |
| SMTP | Server address, port, username and password |
| Gmail/GSuite | Click **Integrate with Gmail/GSuite** and grant permission |
| Klaviyo, Contlo or another platform | Set up with Flits’ support team |

Mailgun, Mandrill and Sparkpost need a verified account before they’ll send. With Gmail/GSuite, sent reminders show up in that account’s Sent folder.

**Push notifications** are a second channel. Real-time push alerts reach subscribers when points are earned, redeemed or expired. On top of that, a **Points reminder campaign** (under **Loyalty program › Push notifications › Categories**) targets subscribers whose balance is above a value you set, filtered further by customer tag, orders placed or amount spent.

## Good to know

- **Reminders cover every point with an expiry date,** whichever earning rule it came from.
- **The thresholds also time the points-expiry event** that Flits sends to connected integrations.
- **Birthday points expire from the date they’re credited,** and the docs suggest short windows of 3–7 days.
- **Only one push campaign can be scheduled per date,** and a scheduled campaign locks for edits one hour before it runs.
- **The docs don’t say whether adding expiry to a rule affects points already earned.** Ask Flits before you assume either way.

## How Maya uses it now

Maya set order points to expire after 365 days, with the warning at 30 days and the last chance at 7. She connected her Google Workspace address through **Gmail/GSuite** so reminders come from her own inbox, and edited both emails to mention the refill her balance could cover. Then her inbox filled with a different question: when is the sold-out winter scent coming back? That’s part 12.

## FAQ

### Do Shopify loyalty points expire automatically?

Not unless you set it. In Flits, each earning rule has an optional expiry in days, and points expire that many days after they’re earned.

### How do I remind customers before their points expire?

Set the **Warning threshold** and **Last chance threshold** under **Loyalty program › Settings**, then turn on the **Points expiry warning** and **Points expiry last chance** emails under **Notifications › Real time notifications**.

### Why aren’t my expiry reminder emails sending?

Setting a threshold alone won’t send anything. Each email must be turned on, and a mail platform must be connected under **Mail domain setup**.

### Which Flits plan includes points expiry?

According to Flits’ pricing page (December 2026), the points expiry tool and pre-expiry notifications are on the Established plan.

### Can I personalize the expiry reminder email?

Yes. The editor supports variables such as `##customer_name##`, `##points##` and `##expiration_date##`.

**Next:** [Add a Wishlist and Back-in-Stock Alerts on Shopify](/blog/shopify-wishlist-back-in-stock).
