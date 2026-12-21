---
title: "Influencer Discount Codes on Shopify: Track Every Sale"
description: "Set up influencer discount codes Shopify can track: one code per creator, a share link, the right limits, the sales report, and a payout sheet minus returns."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discount Codes", "Influencer Marketing", "Shopify Reports", "Affiliate"]
keywords: ["influencer discount codes shopify", "shopify discount link", "track influencer sales shopify", "influencer commission calculator"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-influencer-discount-codes.webp"
    alt: "Poster reading “Creator codes track sales” beside a checklist: creator A – 14 orders; creator B – 9 orders; returns – take off; payout – monthly"
---

Give each creator their own discount code, then read the **Sales by discount codes** report to see what each one sold. That’s all you need to run influencer discount codes Shopify can track, with no extra app. Before you pay anyone, take off refunds, tax and shipping.

A code tells you which offer was used at checkout. It can’t prove that the creator sent that shopper, because codes get copied.

We’re a Shopify agency, and we don’t build Shopify Collabs or any other affiliate app.

**Steps checked against Shopify’s Help Center, the FTC and ASCI on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sent free coffee to five home-coffee creators and gave them all the same code, `BREW20`. The code did well: 61 orders in a month.

Then the creators asked how they’d done, and she couldn’t say. One code meant one total. Two of them expected a commission, and Dana had no way to work it out. She also found `BREW20` listed on a coupon site.

## Set up influencer discount codes in Shopify

Create one discount for each creator.

1. Go to **Discounts** and click **Create discount**.
2. Choose **Amount off orders** or **Amount off products**.
3. Under **Method**, select **Discount code** and type the creator’s code.
4. Set the **Discount value**.
5. Under **Minimum requirements**, add a minimum purchase if small orders lose you money.
6. Under **Maximum discount uses**, tick the limit to one use per customer.
7. Under **Combinations**, tick only the discounts this code may be used with.
8. Under **Active dates**, click **Set end date**.
9. Under **Tags**, add one such as `influencer`, so you can find them all later.
10. Click **Save**.

Shopify’s [amount off discount guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) covers each field.

### Pick a code people can say

| Avoid | Why | Better |
| --- | --- | --- |
| `JO20` | Easy to guess, and it gives away the value | `JOBREWS` |
| `X7QK2M` | Nobody can remember it from a video | `JOBREWS` |
| `JO-HOME!` | Shopify advises against [special characters](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes) | `JOATHOME` |
| `BREW20` for everyone | You can’t tell who sold what | One code each |

### Limits that help, and one that can hurt

- **One use per customer** goes by email address or phone number. A shopper with a second email can get around it, so treat it as a speed bump.
- **An end date** matters most. A code with no end date keeps working until you turn it off.
- **A cap on total uses** protects you if the code spreads. It also cuts off real followers once it’s reached. Set it well above what you expect, and check it during the campaign.

Expect a public code to reach a coupon site. Our guide to [stopping discount code leaks](/blog/shopify-discount-code-leaks) covers what to do then.

## Give each creator a link as well

A link applies the code by itself, which suits a bio or a story. To get one:

1. Open the discount and click **Promote**.
2. Choose **Get a shareable link**.
3. Pick the page it should open.
4. Optional: add a marketing campaign for tracking.
5. Click **Copy link**.

You can also [write the redirect yourself](https://help.shopify.com/en/manual/discounts/managing-discounts):

```text
https://yourstore.com/discount/JOBREWS?redirect=/collections/coffee
```

Open the link in a private window before you send it. Check that the page is right and that the code appears at checkout. Links only work while the discount is active.

### Track the link’s visits too

To see traffic, use **Growth > Campaigns**, which needs the Basic plan or higher. Create one campaign, then add a shareable link for each creator under **Shareable links**, with its own values in **Additional UTM parameters**. Shopify suggests [this setup for influencers](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/campaigns/understanding-campaigns).

Comparing the two is useful. A creator with many code orders and hardly any link visits may simply talk about the code in videos. Or the code may have leaked. Look at the dates of the orders next to the dates of their posts.

## Read the sales report

Go to **Analytics > Reports** and open **Sales by discount codes**. Set the dates, then find each creator’s code.

Three things to know from Shopify’s [report guide](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report):

- **Total sales includes tax and shipping.** It’s more than your product revenue, so don’t pay a percentage of it.
- **Refunds count on the day you process them.** A December order refunded in January lowers January’s figure.
- **An order with two discounts appears twice,** once under each. Adding the rows together counts it double.

Use the report to compare creators. Use an order export to pay them.

## Work out what to pay

1. Wait until your return window has closed for the month’s orders.
2. Go to **Orders**, click **Export**, and choose the date range.
3. Filter the **Discount Code** column for the creator’s code.
4. Leave out canceled orders and take off refunds.
5. Apply the commission rate to what’s left.

Shopify’s [export guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) describes **Subtotal** as the amount before shipping and taxes. It doesn’t say whether the discount is already taken off, so compare one row with the real order first. **Refunded Amount** can include refunded tax or shipping, so open partly refunded orders and use the product part only.

Here’s an example with a 15% code and a 10% commission:

| Line | Amount |
| --- | --- |
| Products at full price | $2,000 |
| 15% discount | −$300 |
| Product sales after discount | $1,700 |
| Returned items | −$200 |
| **Sales that count** | **$1,500** |
| **Commission at 10%** | **$150** |

Now look at the cost to you. The shopper takes 15% off, and the creator gets 10% of the remaining 85%, which is 8.5%. Together that’s **23.5% of the full price**, before free samples and shipping. Check that your margin can carry it.

Put the rules in writing before the first post: the rate, what counts as a sale, how long you wait for returns, when you pay, and whether orders from coupon sites count.

## When to use something else

- **You have more than a few creators.** Shopify’s own app, Collabs, gives creators links and codes, and pays commission for you. Start with our [Collabs setup guide](/blog/shopify-collabs-setup), or [compare affiliate apps](/blog/best-affiliate-apps-shopify).
- **You want a code nobody can share.** Single-use codes work for emails and package inserts, where each person gets their own. They’re the wrong tool for a video, where one code has to work for everybody watching.
- **Everyone gets the offer anyway.** Use an automatic discount.

## Make sure creators say they’re paid

A code or free product is a connection that viewers should know about, and it’s partly your job.

- **United States:** the FTC says a personalized code may not make it clear that the creator earns money when it’s used, so [a clearer disclosure may be needed](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking). It applies to free products too. The FTC also expects brands to have a reasonable program to train and monitor their creators.
- **India:** the [ASCI guidelines](https://www.ascionline.in/the-asci-code-guidelines/) require an upfront, prominent label such as “Ad”, “Sponsored” or “Affiliate” for any material connection. Free or discounted products count. They hold the advertiser responsible as well as the influencer.

Say in your agreement where the label goes, and check each live post. This is general information, not legal advice.

## How Dana handles it now

Dana turned off `BREW20` and gave each creator a code of their own, with an end date and one use per customer. Each has a link to the coffee collection.

On the 5th of each month, she exports the orders from two months back, since her return window is 30 days. She fills in one row per creator: sales after discount, returns, sales that count, commission. Each creator gets their own row by email.

Selling from India and sending free products? Check [the GST side](/blog/free-samples-influencer-orders-gst).

For names people can type after hearing them once, see [discount code name ideas](/blog/shopify-discount-code-name-ideas).

## FAQ

### How do I track influencer sales in Shopify?

Give each influencer a unique code and open **Analytics > Reports > Sales by discount codes**. It shows orders and total sales for each code.

### Can I make a link that applies a discount code automatically?

Yes. Open the discount, click **Promote**, then **Get a shareable link**. The code is applied when a shopper opens the link.

### Should I pay commission on refunded orders?

That’s up to your agreement, but most stores will want to leave them out. Say so in writing, and pay after the return window closes.

### What if an influencer’s code ends up on a coupon site?

Decide whether it still pays its way. If it doesn’t, deactivate it and give the creator a new one. Tell them first.

### Do influencers need to disclose a discount code?

If they’re paid, earn commission or got free products, generally yes in the US and India. A code alone may not make the connection clear, so ask for a plain label such as “Ad”.

**Related:** [Stop Shopify Discount Codes Leaking to Coupon Sites](/blog/shopify-discount-code-leaks) · [Start an Affiliate Program With Shopify Collabs](/blog/shopify-collabs-setup) · [Best Affiliate Marketing App for Shopify](/blog/best-affiliate-apps-shopify) · [How Many Discount Codes Can Shopify Have?](/blog/shopify-discount-code-limits)
