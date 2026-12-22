---
title: "Discount Couldn’t Be Used With Existing Discounts? Fix It"
description: "“Discount couldn’t be used with your existing discounts” on Shopify? Find out which setting blocks the combination, why an option is missing, and how to fix it."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Discount Combinations", "Checkout", "Troubleshooting"]
keywords: ["discount couldn't be used with your existing discounts", "shopify discount combinations not available", "shopify discounts not combining", "you already have a better combination shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-discount-couldnt-be-used-existing-discounts.webp"
    alt: "Poster reading “Code won't combine?” beside a checklist: code side – tick class; auto side – tick class; fresh cart – retest; still fails – check apps"
---

“Discount couldn’t be used with your existing discounts” means the code a shopper typed can’t combine with a discount already on the cart, so Shopify kept the one that saves more. Usually one of the two discounts isn’t set to combine with the other’s class. Sometimes the combination isn’t allowed at all, or an app rejected the code.

Below: what each Shopify combination message means, why a combination option can be missing in your admin, and the checks that fix it. For the full list of which discounts can stack, see our guide to [Shopify discount stacking](/blog/shopify-discount-stacking).

We’re a Shopify agency, and we don’t build Hype Discounts. One section below cites [Hype’s public documentation](https://discount-docs.usehype.com/) as an app example.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 22, 2026.**

## Why a yarn shop’s newsletter code stopped working

*Isla is a fictional composite, not a real client: we made her up to show a problem many Shopify stores run into.*

Isla sells hand-dyed yarn from Edinburgh. For winter she ran an automatic 10% off every order. Then she emailed her newsletter a code, WOOL15, for 15% off. Shoppers who tried it saw “Discount couldn’t be used with your existing discounts”, and their cart stayed at 10% off.

She had ticked **Order discounts** under **Combinations** on WOOL15. She hadn’t ticked it on the automatic discount. Shopify needs both.

| £80 cart | Discount taken | Shopper pays |
| --- | --- | --- |
| 10% automatic only | £8.00 | £72.00 |
| Codes can’t combine: Shopify keeps the better one, 15% | £12.00 | £68.00 |
| Both set to combine: 10% and 15%, each on the original £80 | £20.00 | £60.00 |

Shopify works out [two percentage order discounts](https://help.shopify.com/en/manual/discounts/discount-combinations) from the original subtotal, so they add up rather than compound. Isla decided £20 off was more than she wanted to give, and left them uncombined. That’s a valid choice too: the message just needed explaining in the email.

## What each Shopify combination message means

| Message | Where it shows | What it means |
| --- | --- | --- |
| “Discount couldn’t be used with your existing discounts” | Checkout, after entering a code | The code can’t combine with a discount already applied |
| “Some discount codes couldn’t be used together. We applied the best combination” | Checkout | Several codes were entered and not all can combine. Shopify kept the best set ([discounts FAQ](https://help.shopify.com/en/manual/discounts/discounts-faq)) |
| “You already have a better combination” | Checkout, with a shipping discount | A product or order discount won over a shipping discount that can’t combine with it |
| No option to combine with a class | Admin, in a discount’s **Combinations** section | That discount type doesn’t support that combination |

In each case the shopper still gets the best discount Shopify can legally apply. Nothing is broken; the settings are deciding.

## How to fix “discount couldn’t be used with your existing discounts”

Shopify’s [discount combinations page](https://help.shopify.com/en/manual/discounts/discount-combinations) gives three causes: the discounts aren’t set to combine, an active automatic discount conflicts with the code, or an app that changes checkout rejected the code. Work through them in this order.

1. **Find every discount on that cart.** In your admin, go to **Discounts**. Note each active automatic discount the test cart qualifies for, plus the code.
2. **Check the code’s classes.** Open the code. Under **Combinations**, tick the class of each discount it should work with: **Product discounts**, **Order discounts** or **Shipping discounts**. Click **Save**.
3. **Check the other side.** Open each automatic discount and tick the code’s class there too. A combination only works when [each discount allows it](https://help.shopify.com/en/manual/discounts/discount-combinations).
4. **Use a fresh cart.** Empty the cart, add the products again and enter the code.
5. **If it still fails, test without apps.** Shopify suggests temporarily turning off discount or checkout apps, including ones built on Functions. An app that rejects a code usually shows its own message.

Tip: the **Discounts** list has a **Combines with** filter. Use it to see everything currently set to combine before a sale, so you don’t give more than you planned.

Editing combinations doesn’t change orders already placed. If a shopper missed out before your change, you could refund the difference by hand.

## Why the combination option is missing in your admin

When the **Combinations** section doesn’t offer a class, Shopify says the cause is the discount type: not every type supports every combination. These are the documented cases.

| You want to combine | Why it’s blocked | What you can do |
| --- | --- | --- |
| Two shipping discounts | An order takes [only one shipping discount](https://help.shopify.com/en/manual/discounts/discount-combinations) | Pick one |
| Buy X get Y with another product discount on the same items | Not allowed outside Shopify Plus | Use an order discount, which can combine with Buy X get Y, or put the offers on different products |
| Two product discounts on the same item | Shopify Plus only, set with tags and **Multiple per product** | Use an order discount instead, or put the offers on different products |
| An app discount with several savings | It combines only with discounts that allow **every** class it covers | Tick all three classes on the other discount |
| Changing a discount’s type to unlock an option | Type and method can’t be changed after saving | Delete it and create a new one |

On the Buy X get Y row: on non-Plus plans, products in a Buy X get Y discount can’t take further product discounts. If a shopper enters a product code for them, Shopify applies whichever saves more.

On app discounts: Hype’s docs give a clear example. Its [combining page](https://discount-docs.usehype.com/docs/combining-hype-with-other-discounts-cc694205-8d87-4925-b4a6-7ada1191eb74) says the other discount needs all three boxes ticked, because Shopify counts a Hype campaign as a product, order and shipping discount at once. Other apps vary, so read their docs.

## Limits that look like a combination problem

Some carts fail for reasons the **Combinations** boxes can’t fix. Shopify lists these:

- **Five codes and one shipping code.** A customer can use at most 5 product or order codes and 1 shipping code per order.
- **25 automatic discounts.** You can have up to 25 active automatic discounts at once, including ones made by apps.
- **Sales channel.** Combinations work on the Online Store, the Storefront API and Shopify POS. They don’t work on external checkouts such as Facebook, Instagram and Google.
- **Products that don’t qualify.** An automatic discount and a code only stack on items that qualify for both.
- **$0 or 0% discounts.** Shopify says these might not work correctly at checkout and suggests at least $0.01 or 1%.

And the reverse case: a custom discount you add by hand to a draft order or a POS cart always applies, whatever the combination settings say. So a draft order can show a stack your online store won’t allow.

If you hit the automatic discount limit, our guide to [freeing up a slot](/blog/shopify-25-automatic-discount-limit) helps.

## Before you change the settings

Combining is a pricing decision, not only a fix. Before you tick boxes, run the worst-case cart: your biggest discount, plus every code that could stack, on your lowest-margin product. If the margin still works, combine. If it doesn’t, keep them separate and say so on the offer: “Can’t be combined with other offers.”

## FAQ

### Why does Shopify apply the smaller discount when both should work?

It doesn’t, as long as the two can’t combine: Shopify applies the best discount for the cart. If a shopper sees the smaller one, check that the bigger discount’s products, minimum and eligibility match that cart.

### Why does free shipping disappear when a code is added?

Product and order discounts take priority over a shipping discount that can’t combine with them. Tick **Shipping discounts** on the code and the code’s class on the free shipping discount. Our [free shipping checks](/blog/shopify-free-shipping-discount-not-working) cover the other causes.

**Related:** [Shopify Discount Stacking: Rules, Limits, and Margin](/blog/shopify-discount-stacking) · [Two Discounts on the Same Item in Shopify: What’s Possible](/blog/shopify-two-discounts-same-item) · [Shopify Accepts the Discount Code but Takes Nothing Off](/blog/shopify-discount-code-accepted-no-discount) · [Free Shipping Discount Not Applying? Check These](/blog/shopify-free-shipping-discount-not-working)
