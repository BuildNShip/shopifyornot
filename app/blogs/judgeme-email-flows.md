---
title: "Judge.me Email Flows: Welcome, Cart and Winback Setup"
description: "Set up Judge.me email flows step by step: welcome, abandoned cart and checkout, browse abandonment, back in stock and winback, plus the flow builder and tags."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Product Review Guides"
tags: ["Judge.me", "Email Marketing", "Email Automation", "Shopify Apps", "Tutorial"]
keywords: ["judge.me email flows", "judge.me abandoned cart flow", "judge.me welcome flow", "judge.me winback flow"]
readingTime: "8 min read"
cover:
    url: "/blog/judgeme-email-flows.webp"
    alt: "Poster-style cover for Judge.me Email Flows: Welcome, Cart and Winback Setup"
---

Judge.me email flows are the automated emails in Judge.me Email, the email marketing app that sits beside Judge.me Reviews. Each flow sends a short sequence when a customer does something, like subscribing or leaving a cart. This guide sets up the main flows, then covers the flow builder, custom triggers, customer tags and transactional status.

We’re a Shopify agency, and we don’t build Judge.me or have any tie to its developer. This guide is an independent walkthrough based on [Judge.me’s public help center](https://judge.me/help/en/), not on paid placement.

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store. She just moved her email to Judge.me Email’s Free plan. Shopify Messaging still sends her welcome and abandoned cart emails, and her single-origin coffees keep selling out. She wants Judge.me Email’s flows live without anyone getting two emails, and she wants a waitlist for sold-out beans.

## The built-in Judge.me email flows

The [flows overview](https://judge.me/help/en/articles/16005605-judge-me-email-understanding-your-automated-flows) lists nine ready-made flows, all on the Free plan. You’ll find them under **Flows** in the Judge.me Email admin.

| Flow | Trigger | Default emails |
| --- | --- | --- |
| Welcome email | New subscriber | 3: immediately, about day 3, about day 7 |
| Post-purchase thank you | Order placed | See its article |
| Browse abandoned | Product viewed | 1, 4 hours after the last view |
| Abandoned cart | Cart abandoned | 2: 4 hours, then 20 hours later |
| Abandoned checkout | Checkout abandoned | 3: about 1 hour, 1 day and 3 days |
| Winback | Customer inactive | 3, starting at 45 days without an order |
| Product recommendation | Order placed | See its article |
| Back in stock | Restock alert requested | Alert, plus an optional reminder 1 day later |
| Birthday | Birthday | See its article |

One rule applies to every flow: turning a flow on doesn’t send anything by itself. Only emails set to **Live** send.

## Set up the welcome flow

Per the [welcome flow article](https://judge.me/help/en/articles/16005606-judge-me-email-welcome-flow):

1. Go to **Flows** and click **Welcome email**.
2. Turn on the switch on each email card you want to send.
3. Click **Save**, then **Turn on**.
4. In the confirmation window, click **Activate flow**.

The trigger fires on marketing consent from any source, such as checkout, another app or an import, not only Judge.me’s popup. Discount blocks are off by default. They switch on automatically once your sign-up popup has a discount. To limit who enters, click the **Trigger and conditions** card and edit **Entry filters**, for example **Signup source** or **Order count**.

![Judge.me Email Welcome email flow with the trigger, filters and the first email, Welcome](/blog/judgeme/judgeme-email-flows-1.webp)

*Image: Judge.me help center.*

## Set up the Judge.me abandoned cart flow

The [abandoned cart article](https://judge.me/help/en/articles/17455740-judge-me-email-abandoned-cart-flow) covers customers who add to cart and leave before checkout:

1. **Turn off other cart emails.** In Shopify, go to **Apps > Messaging > Automations**, click **Recover abandoned cart**, then **Turn off automation**. Back in Judge.me Email, click **I’ve turned it off**.
2. **Enable the popup.** In **Online Store > Themes**, click **Edit theme**, open **App embeds** and turn on **Sign-up popup**. Click **Save**.
3. **Turn on the flow.** Open **Abandoned cart**, turn on the **Reminder** toggle (and **Last reminder** if you want it), click **Save**, then **Turn on** and **Activate flow**.
4. **Approve data access.** If Shopify asks to update Judge.me Email’s access, click **Update**. Cart tracking needs it.

Tracking only covers customers already known by email, through the popup or a back-in-stock request. They must also accept analytics and marketing cookies and be subscribed. Carts started before you turn on the flow never enter it, and a customer can’t re-enter for 24 hours.

## Abandoned checkout and browse abandoned

**Abandoned checkout** ([article](https://judge.me/help/en/articles/16005611-judge-me-email-abandoned-checkout-flow)): open the flow, turn on each email’s toggle, click **Save**, **Turn on** and **Activate flow**. Then turn off Shopify’s own reminder: go to **Settings > Checkout**, find **Abandoned checkout emails** and clear **Send abandoned checkout emails automatically** ([source](https://judge.me/help/en/articles/18771413-judge-me-email-turning-off-the-same-emails-in-your-other-email-app)).

**Browse abandoned** ([article](https://judge.me/help/en/articles/17744288-judge-me-email-browse-abandoned-flow)) is rolling out gradually, so you may not see it yet. It sends one **Browse reminder** with the product viewed last and other recent views:

1. Open **Browse abandoned** and check the **Browse reminder** email.
2. Click **Turn on**, then **Activate flow**.
3. Approve Shopify’s request to add the tracker. If you decline, the flow stays off.
4. If a banner says your popup is off or unpublished, fix it.
5. If a **Turn off Shopify’s abandoned browse email** banner shows, turn that email off in Shopify Messaging, then click **I’ve turned it off**.

The delay can be 30 minutes to 14 days. Splits aren’t available on this flow.

## Back in stock flow

From the [back in stock article](https://judge.me/help/en/articles/16497612-judge-me-email-back-in-stock-flow):

1. In the theme editor’s **App embeds**, turn on **Back-in-stock notify** and click **Save**.
2. In **Flows**, open **Back in stock** and turn on the **Back in stock alert** toggle.
3. Optionally, turn on **Still in stock reminder**, sent 1 day later by default.
4. Click **Save**, **Turn on**, then **Activate flow**.

The **Notify me when back in stock** button only shows when both the app embed and the flow are on. The alert is transactional, so it reaches customers who didn’t opt into marketing. To see demand, go to **Settings > Back in stock** and click **View waitlist**. That’s how Dana now picks which beans to roast next.

## Set up the Judge.me winback flow

The [winback article](https://judge.me/help/en/articles/16005612-judge-me-email-winback-flow) sends three emails, seven days apart by default. The last has a discount block that’s off by default.

1. Open **Winback** and click the **Trigger and conditions** card.
2. In **On customer inactivity**, click **Edit**.
3. In **Customer hasn’t ordered in**, enter 1 to 300 days (45 by default), and click **Save**.
4. Click **Turn on**, then **Activate flow**.

There’s a fixed 12-month cutoff: customers whose last order is older than about a year aren’t enrolled.

## The flow builder and custom triggers

The [flow builder](https://judge.me/help/en/articles/18360921-judge-me-email-editing-flows-in-the-flow-builder) shows four step types: **Email**, **Delay**, **Split** and **Update property**. A flow can have up to 100 steps and 5 splits, and each split up to 20 paths. Customers go down the first path they match, or **Everyone else**.

To build your own, click **Create flow** and choose **Start from scratch** or a ready-made copy ([custom flows](https://judge.me/help/en/articles/17252782-judge-me-email-creating-custom-flows)). Use the **Has entered flow** filter so one customer doesn’t get two similar flows. A from-scratch flow can use:

- **Shopify events** ([article](https://judge.me/help/en/articles/17780273-judge-me-email-starting-flows-from-shopify-events)): **Order fulfilled**, **Order delivered**, **Out for delivery**, **Order cancelled**, **Refund created** and **Customer tag added / removed**. These are marketing emails, and guest orders don’t start them. Set **Shipment** to **First shipment of the order** to send once per order.
- **Customer matches conditions** ([article](https://judge.me/help/en/articles/18684070-judge-me-email-starting-flows-when-a-customer-matches-conditions)): starts when a customer begins matching conditions, such as joining a segment. Conditions are checked about every hour. Choose **Who can enter again**, and when you turn it on, pick **Who gets this flow**. You can have up to 25 live flows on this trigger.

Either way, the trigger can’t be changed after you first turn the flow on.

The **Update property** step adds or removes Shopify customer tags, up to 10 per step ([tags article](https://judge.me/help/en/articles/18689194-judge-me-email-updating-customer-tags-from-a-flow)). It tags everyone who reaches it, subscribed or not, and Judge.me Email can’t undo a tag change.

The post-purchase thank-you and product recommendation flows are covered in [Judge.me Email With Claude, Sidekick and API Tokens](/blog/judgeme-email-ai-integrations).

## Transactional status for checkout and restock emails

Abandoned checkout and back in stock emails can reach non-subscribers only once Judge.me approves them as **Transactional** ([article](https://judge.me/help/en/articles/17665840-judge-me-email-requesting-transactional-status-for-flow-emails)). On the email’s card, click **⋯**, select **Request transactional status**, then **Send for review**. The checklist asks for a cart or restock subject line, only the cart or restocked products, one main button, and no discounts or newsletter content. While in review, sends to non-subscribers are held for up to 24 hours. A customer who unsubscribed never gets these emails.

## Mistakes to avoid

- **Disabling a flow “for a minute”.** Emails whose send time passes while it’s off are skipped for good.
- **Turning off emails instead of the flow.** Switching off every email card doesn’t turn the flow off. Use **Turn off**.
- **Forgetting the old app.** Judge.me Email can’t turn off emails elsewhere. The [duplicates article](https://judge.me/help/en/articles/18771413-judge-me-email-turning-off-the-same-emails-in-your-other-email-app) has steps for Klaviyo, Mailchimp, Omnisend and Shopify Messaging.
- **Editing an approved transactional email.** Changing its subject, preview text, sender name or content sends it back to review.
- **Tag loops.** In a **Customer tag added / removed** flow, a step can’t add the flow’s own tag, because that would restart it.

## FAQ

### Are Judge.me email flows free?

Yes. Every flow article marks them as available on the Free plan. Flow emails count toward the 15,000 monthly emails included on both plans.

### Why didn’t a customer get an abandoned cart email?

Usually they weren’t identified in that browser, didn’t accept analytics and marketing cookies, aren’t subscribed, or entered the flow in the last 24 hours.

### Can I run two welcome flows?

Yes. Create a custom flow on the same trigger, give each one entry filters, and use **Has entered flow** to avoid overlap.

### Do Shopify’s shipping emails stop when I use event flows?

No. The help center says Shopify’s own shipping and delivery emails keep going out, so some customers get both.

**Related:** [Judge.me Email Templates, Segments and Signup Popup](/blog/judgeme-email-campaigns) · [Judge.me Email Review: Free Email Marketing for Shopify](/blog/judgeme-email-review) · [Judge.me Klaviyo Integration and Shopify Flow Guide](/blog/judgeme-klaviyo-shopify-flow)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
