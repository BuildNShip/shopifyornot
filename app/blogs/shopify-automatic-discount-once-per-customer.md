---
title: "Limit an Automatic Discount to One Use per Customer"
description: "You can’t limit an automatic discount to one per customer in Shopify, since usage limits are for codes only. Use a code link, or a segment with a Flow tag."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Automatic Discounts", "Shopify Flow", "Customer Segments", "Hype Discounts"]
keywords: ["limit automatic discount one per customer shopify", "shopify automatic discount usage limit", "shopify one use per customer discount", "shopify automatic discount once per customer"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-automatic-discount-once-per-customer.webp"
    alt: "Poster reading “One use per customer” beside a checklist: first order – 10% off; second order – full price; code – has a limit; test – twice"
---

You can’t limit an automatic discount to one per customer in Shopify with a setting. The usage limits, including one use per customer, exist only on discount codes. The closest fix is a code with that limit and a link that applies it, so nobody has to type anything.

If the offer must stay automatic, you can get part of the way with a customer segment and a tag. This guide covers both, and what each one still lets through.

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield set up a January thank-you at Ridgeline Roasters: $10 off any order over $50, applied automatically. She meant it as one treat per person.

One regular noticed it worked every time. Instead of a single $200 restock, they placed four orders of about $50 and got $40 off in total. Dana opened the discount to add a limit and couldn’t find one.

## Can you limit an automatic discount to one per customer?

Shopify’s [amount off guide](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) has a **Maximum discount uses** section in the steps for codes. The steps for automatic discounts don’t have it.

| Limit | Discount code | Automatic discount |
| --- | --- | --- |
| One use per customer | Yes | No |
| Total number of uses | Yes | No |
| Only certain customers or segments | Yes, up to 100 segments | Yes, up to 5 segments |
| Minimum purchase | Yes | Yes |
| Start and end dates | Yes | Yes |
| Uses per order (Buy X get Y only) | Yes | Yes |

Check that last row before you change anything. If your worry is one shopper claiming five deals in one cart, you want a cap per order, which automatic Buy X get Y discounts do have. See [one free gift per order](/blog/shopify-limit-free-gift-one-per-order).

## Fix 1: Use a code with a link that applies it

You can’t switch an existing discount from automatic to a code. Shopify says changing the method means [deleting it and making a new one](https://help.shopify.com/en/manual/discounts/discount-combinations). So build the code first, then turn off the automatic one.

1. In your Shopify admin, go to **Discounts** and click **Create discount**.
2. Choose the same type, such as **Amount off orders**.
3. Under **Method**, choose **Discount code** and enter a code.
4. Set the value and minimum to match your old offer.
5. Under **Maximum discount uses**, tick the option to limit it to one use per customer.
6. Set an end date and click **Save**.
7. Open the discount again, click **Promote**, then **Get a shareable link**, and copy the link.
8. **Deactivate** the automatic discount, so shoppers don’t get both offers.

The link looks like `yourstore.com/discount/THANKYOU10`. To send people to a certain page, Shopify’s [managing discounts guide](https://help.shopify.com/en/manual/discounts/managing-discounts) says to add a redirect: `/discount/THANKYOU10?redirect=/collections/coffee`.

Put that link behind your homepage banner, in your emails and on your social profile. Show the code in the banner too, because someone who arrives another way will have to type it.

## Fix 2: Keep it automatic and leave out people who’ve used it

An automatic discount can be limited to a customer segment. So tag each buyer after their discounted order, then offer the discount only to customers without the tag.

**Make the segment.** Go to **Customers**, open **Segments** and create one with this filter:

```
customer_tags NOT CONTAINS 'jan-offer-used'
```

Run it and check the list looks right. `NOT CONTAINS` is in Shopify’s [segment reference](https://help.shopify.com/en/manual/customers/customer-segmentation/reference-guide/shopify-segments).

**Build the workflow in Shopify Flow.**

1. Go to **Apps > Flow** and click **Create workflow**.
2. Choose the **Order created** trigger.
3. Add a condition: `order.totalDiscountsSet.shopMoney.amount` is greater than 0.
4. Add a second one with **AND**: `order / customer / id` is **Not empty and exists**.
5. On **True**, add the **Add customer tags** action with `jan-offer-used`.
6. Test it on an existing order, then click **Turn on workflow**.

This tags every discounted order, whichever discount was used, so avoid running other offers at the same time. Our [Flow tagging guide](/blog/shopify-flow-tag-customers-orders) explains each screen.

**Limit the discount.** Open the automatic discount. Under **Eligibility**, choose **Customer segments**, add the segment and save.

### What this method misses

- **Brand-new shoppers don’t get the offer.** Shopify says a segment discount applies [only to existing customers](https://help.shopify.com/en/manual/discounts/discounts-faq). Someone checking out for the first time has no profile yet, so they aren’t in any segment.
- **There’s a gap after each order.** Flow has to add the tag, and Shopify says recent tag changes can take a short time to reach a segment. A fast second order may still get the discount.
- **Nobody sees it until Shopify knows who they are.** Customers in a segment are identified by the email address or phone number they use at checkout.

That makes Fix 2 good for a thank-you to past customers, and wrong for an offer meant to bring in new ones.

## How Shopify recognizes the same customer

For codes, Shopify’s [developer reference](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountCodeBasic) says one use per customer is matched by account, or by email or phone for guests. So a person who checks out with a second email address and phone number can use the code again.

You can’t close that gap completely, but you can make it cost less:

- Add a total limit as well as the per-customer one.
- Keep the offer short, with a real end date.
- Set a minimum purchase that still leaves you a profit.

One more trap: the limit belongs to that one discount. If you delete it and create a duplicate, Shopify says people who used the original [can use the new one once more](https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes).

If you want each code to work once in total, whoever holds it, that’s a different setting. See [single-use codes](/blog/shopify-unique-code-usage-limits).

## Does Hype Discounts have a limit for automatic campaigns?

No. We’re a Shopify agency, and we don’t build Hype Discounts. This section is based on [Hype’s public documentation](https://discount-docs.usehype.com/), which says plainly that [automatic campaigns don’t have usage limits](https://discount-docs.usehype.com/docs/common-settings-b5b9d5a8-7340-4566-9273-3fe00e724e52).

Its code and link campaigns do:

1. Open **Common settings** and find **Maximum discount rules**.
2. Tick **Limit to one use per customer**.
3. Click **Save**.

For the strictest limit, the docs suggest also turning on **Logged-in customers only**, so Shopify always knows who’s buying. That suits a member offer better than a public sale.

A link campaign is the closest to automatic. The shopper opens your link and the code stays applied while they browse. Shopify’s own link in Fix 1 applies a code too, so you don’t need the app just for that.

## Which one should you use?

| Your offer | Use |
| --- | --- |
| Public offer, one per person, new shoppers included | Code with one use per customer, plus a link |
| Thank-you for people who’ve already bought | Automatic discount with a segment and a tag |
| One code each for a mailing list | Unique single-use codes |
| Repeat use wouldn’t really hurt | Leave it automatic, with a minimum and an end date |

## How Dana handles it now

Dana replaced the automatic discount with `THANKYOU10`: $10 off orders over $50, one use per customer, ending January 31. The banner on her homepage links straight to it, and her email uses the same link.

She placed a test order with her own email address, then tried the code again. Checkout turned it down the second time. Now, before any offer goes live, she asks one question first: “Would I mind if the same person used this every week?” If the answer is yes, it’s a code.

## FAQ

### Can I set a usage limit on a Shopify automatic discount?

No. Shopify’s total and per-customer limits are for discount codes. An automatic discount can be limited by dates, minimum purchase, markets and customer segments.

### How do I make a code apply without the customer typing it?

Open the discount, click **Promote**, then **Get a shareable link**. Anyone who opens the link gets the code applied to their checkout.

### Can a guest use a one-per-customer code twice?

Yes, if they check out with a different email address and phone number. Add a total limit and an end date so it can’t go far.

### Why does the code say it’s already been used when there’s no order?

An unfinished checkout may still be holding it. Search **Orders** for that customer first. If there’s no order, Shopify’s FAQ says you can give them a new code with the same conditions.

### Can I limit an automatic discount to one use per order?

For Buy X get Y, yes: tick **Set the maximum number of uses per order** and enter 1. That doesn’t stop the same person ordering again.

**Related:** [Shopify Automatic Discount vs Code vs Link](/blog/shopify-automatic-discount-vs-code) · [Make Unique Discount Codes Single-Use on Shopify](/blog/shopify-unique-code-usage-limits) · [Shopify Flow Tags: Auto-Tag Customers and Orders](/blog/shopify-flow-tag-customers-orders) · [How Many Discount Codes Can Shopify Have?](/blog/shopify-discount-code-limits)
