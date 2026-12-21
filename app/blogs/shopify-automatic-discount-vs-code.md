---
title: "Shopify Automatic Discount vs Code vs Link"
description: "Part 2 of our Black Friday discounts series: install Hype Discounts, build a first campaign, and choose between a Shopify automatic discount, a code or a link."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "BFCM Guides"
tags: ["Hype Discounts", "Discounts", "Black Friday", "Discount Codes", "Tutorial"]
keywords: ["shopify automatic discount", "shopify discount without code", "shopify discount code in link", "shopify auto apply discount code url", "Hype Discounts link campaign"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-automatic-discount-vs-code.webp"
    alt: "Poster-style cover: “Code, link or automatic?” in navy beside cards comparing an automatic discount, a discount code and a campaign link."
---

A Shopify automatic discount applies on its own, a code waits for the customer to type it, and a link applies the code when someone opens a URL. Each suits a different audience, and the choice is harder to change once a campaign is saved. This part installs Hype Discounts, builds a first campaign and compares the three.

We’re a Shopify agency, and we don’t build Hype Discounts or have any tie to its developer. This series is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs on December 11, 2026.** This is part 2 of our [Black Friday discounts series](/blog/shopify-black-friday-sale-guide).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would plan a BFCM sale.*

In [part 1](/blog/shopify-black-friday-sale-guide), Dana wrote her BFCM plan as a checklist.

Her first question was how customers would get the discount. Last year she emailed a code, and several people at the tasting counter told Marcus they’d never seen it. She also wanted her email subscribers to get something the public didn’t.

She decided the public Black Friday sale would be automatic, so nobody needs a code, and her email list would get a link that applies a subscriber-only code as they browse.

## Why it matters for BFCM

On a busy weekend, a code that’s hard to find gets missed. But an offer for everyone can’t be private, and it uses one of Shopify’s 25 automatic discount slots. Picking the right method for each audience avoids both problems.

## When to use it

- **One offer for everyone:** an automatic campaign.
- **An offer for a specific group that should see it while they browse:** a link campaign, such as an email or SMS list.
- **An offer customers enter at checkout:** a code campaign.
- **Your sale runs at the POS counter:** read [part 13](/blog/shopify-pos-and-international-discounts) first, because automatic campaigns only apply at POS Pro locations.

## How to install Hype Discounts

1. Open the Hype Discounts listing on the Shopify App Store and click **Install**.
2. Choose your store, if Shopify asks.
3. Review the permissions and click **Install**.
4. Click **Choose Hype Discounts**.
5. Click **Approve** on Shopify’s screen.

Shopify’s screen shows the most you can be charged in a 30-day cycle; approving doesn’t charge you that amount. The pricing tiers are in [part 1](/blog/shopify-black-friday-sale-guide).

## Turn on the app embed

Nothing from Hype shows on your store until its app embed is on in the theme your customers see.

1. Go to **Online Store → Themes** in your Shopify admin.
2. Click **Customize** on the theme your customers see.
3. Open **App embeds** in the theme editor.
4. Turn on **Hype: Discounts**.
5. Click **Save**.

On the home page’s **App Embeds** card the embed is called **Hype**. It’s the only one you need, so 1/3 embeds is fine.

## How to create your first campaign

Open **Home** and click **Create New Campaign**. A campaign has four steps:

1. **Campaign name & type:** type a **Campaign name** (customers don’t see it), pick a discount type, choose a **Campaign type** and how the discount applies, then click **Save**.
2. **Common settings:** type a **Title** for an automatic campaign, or a **Discount code** for a code or link campaign. Check the other settings, such as **Active dates**, and click **Save**.
3. **Discount:** fill in the discount’s fields and click **Save**.
4. **Campaign blocks:** add the blocks you want and click **Finish**.

Saving **Common settings** turns the campaign on, but it gives no discount until you save the **Discount** step. Blocks are optional: without them the discount still applies, but nothing shows on your store.

## Automatic discount vs code vs link

You choose on the **Campaign name & type** step:

| | Automatic | Discount code | Link |
| --- | --- | --- | --- |
| **What you pick** | **Public campaign**, then **Automatic** | **Public campaign**, then **Discount code** | **Link campaign** |
| **What the customer does** | Nothing | Enters the code | Opens your link |
| **When blocks show** | For everyone who qualifies | Once the code is on the cart | After the link is opened |
| **Maximum discount rules** | Not available | Available | Available |
| **Uses an automatic discount slot** | Yes | No | No |

## How to put a Shopify discount code in a link

1. Choose **Link campaign** on **Campaign name & type**.
2. Type a slug of at least 3 characters in **URL for this link campaign**, or click **Auto-generate**.
3. Click **Save**.
4. Type a **Discount code** on **Common settings**, or click **Generate random code**.
5. Click **Save**.
6. Copy the link from the campaign’s summary page, which also has a QR code.

**Copy Campaign URL** is also in the campaign’s three-dot menu on **Home**. The link works on any page of your store and keeps the code applied while the customer browses:

```
https://your-store.com?hypecampaign=summer-vip
https://your-store.com/collections/sale?hypecampaign=summer-vip
```

To keep an offer to invited customers, see [how to run a private sale with a secret link](/blog/shopify-private-sale-link).

## Limit a discount to one use per customer

Automatic campaigns don’t have usage limits, so use a code or link campaign:

1. Open **Common settings** and find **Maximum discount rules**.
2. Tick **Limit to one use per customer**.
3. Tick **Limit number of times this discount can be used in total** and enter a number, if you also want a cap across all customers.
4. Click **Save**.

For the strictest limit, also turn on **Logged-in customers only** under **Customer eligibility**.

## Good to know

- **Only automatic campaigns use one of the 25 automatic discount slots.** At 25, saving an automatic campaign shows an error and it stays **Draft**.
- **A link doesn’t bypass the campaign’s other rules,** and anyone with the code can enter it at checkout without the link.
- **Choose the type before you save Common settings.** An automatic campaign’s type locks once its **Common settings** are saved. The lock is on automatic campaigns, so a code campaign can still be switched.
- **Switching between a code and Automatic replaces the Shopify discount.** Usage limits reset, and the switch can fail if the code or title was already used.
- **To move a saved automatic offer to a code,** create a new code campaign and click **Disable Campaign** on the automatic one.
- **Bulk codes from another app work too.** If an app adds bulk codes to the campaign’s discount, **Home** shows a count such as **500 Codes**. The **Discount code** field locks, with a link to **View codes in Shopify**, and blocks show each customer’s own code ([docs](https://discount-docs.usehype.com/docs/automatic-code-and-link-campaigns-eafd70e7-62ba-4896-9668-141446d5ddf8)).

## How Dana uses it now

Dana set up the public sale as an automatic campaign titled “Black Friday at Ridgeline” and a link campaign for her email list, with **Limit to one use per customer** ticked. She pasted the link into her November newsletter draft and printed the QR code for the counter. Next she needed both to start and stop at the right moment, which is part 3.

For how every Shopify discount type works, and our other discount guides in one place, see our [Shopify discounts guide](/blog/shopify-discounts-guide).

Need a cap per person? See [limiting an automatic discount to one use per customer](/blog/shopify-automatic-discount-once-per-customer).

Running many automatic offers? See [Shopify’s 25 automatic discount limit](/blog/shopify-25-automatic-discount-limit).

## FAQ

### Can I make a Shopify discount without a code?

Yes. An automatic campaign applies to everyone who qualifies with no code. It uses one of Shopify’s 25 automatic discount slots.

### How do I auto-apply a Shopify discount code from a URL?

Create a link campaign in Hype and share its URL, which ends in `?hypecampaign=` and your slug. The code stays applied while the customer browses.

### Can I limit an automatic discount to one use per customer?

No. Automatic campaigns don’t have usage limits. Use a code or link campaign and tick **Limit to one use per customer**.

### Can a customer use a code and an automatic discount together?

Yes, as long as each discount allows the other under **Combinations**. Every campaign starts with Combinations off.

### Can I switch an automatic campaign to a code later?

No. An automatic campaign’s type locks once its Common settings are saved. Create a new code campaign instead and disable the automatic one.

**Next:** [How to Schedule a Shopify Black Friday Sale](/blog/shopify-schedule-black-friday-sale).
