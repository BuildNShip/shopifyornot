---
title: "Discount Code Not Working in Shopify POS"
description: "Shopify POS discount code not working at the till? Check staff permission, POS Pro, the discount type and combinations, then finish the sale with a custom discount."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Shopify POS", "Discount Codes", "Troubleshooting", "POS Pro", "Hype Discounts"]
keywords: ["shopify pos discount code not working", "shopify pos automatic discount not working", "shopify pos apply discount", "multiple discounts not supported at this location"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-pos-discount-not-working.webp"
    alt: "Poster reading “POS discount not working?” beside a checklist: channel – POS on?; staff – allowed?; two codes – combine?; today – custom discount"
---

A Shopify POS discount code not working at the till usually comes down to one of four things: the staff member doesn’t have permission, the cart doesn’t qualify, the offer needs POS Pro, or another discount is already on the sale. Ordinary codes don’t need POS Pro. Automatic discounts, Buy X get Y offers and combined discounts do.

Got a customer waiting? Jump to [the workaround](#finish-the-sale-now-with-a-custom-discount), then come back for the cause.

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

On a Saturday at the Ridgeline Roasters tasting counter, a customer showed Marcus an email with `BREW15`, for 15% off beans. It worked on the website. The counter had moved to POS Pro that month. At the till, the code went in and the total didn’t match the email.

Marcus tried it twice, then called Dana. She was checking the code’s dates while the line got longer. The code was fine. An automatic discount was already on the sale, and the two weren’t set to combine.

## Finish the sale now with a custom discount

If the customer clearly qualifies, give them the saving by hand and look for the cause later.

1. In the POS cart, tap the **Apply discount** tile, or tap **More actions** and then **Apply discount**.
2. Choose the custom order discount.
3. Pick **Percentage** or **Amount** and enter the value.
4. Apply it, and check the new total with the customer.

For an offer on certain products only, select those items in the cart and discount them instead of the whole order.

Two cautions:

- **It ignores combination rules.** Shopify says a custom discount [always applies](https://help.shopify.com/en/manual/discounts/discount-combinations), whatever your combination settings are. If another discount is on the sale, you could give both.
- **It isn’t the code.** Don’t expect the sale to be counted as a use of that code. Write the code in the order note if you track it.

The staff member needs the **Apply custom discounts** permission.

## Shopify POS discount code not working: checks from fastest to slowest

### 1. Is the staff member allowed to use codes?

Shopify has separate permissions for **Apply discount codes** and **Apply custom discounts**. On POS Pro locations, a role can set each one to [**Allowed**, **Denied** or **Approval required**](https://help.shopify.com/en/manual/your-account/users/roles/permissions/pos-permissions).

With **Approval required**, a manager has to enter their PIN. That manager needs both **Manager approval** and the discount permission set to **Allowed**.

Quick test: have a manager try the same code on the same cart.

### 2. Does the cart qualify?

Check the minimum, the products and the dates. Start and end times use the time zone in your Shopify admin, which matters if the shop is somewhere else.

Shopify says the items in the cart [must meet the code’s requirements](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/discount-management/applying-discounts). If the cart is mixed, try the code with only the eligible items in it.

Is the code limited to a customer segment, or to one use per person? Shopify checks those by email address or phone number, so add the customer to the sale before you try again. If they’ve already used the code online, it won’t work a second time.

### 3. Is it an exchange?

Discount codes can’t be applied to exchanges in Shopify POS. Custom discounts can.

### 4. Is it a Buy X get Y code?

These are different from ordinary codes. Shopify says that without POS Pro, a [Buy X get Y discount](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) works only at your online store’s checkout.

With POS Pro, open the discount in your admin and check that **Point of Sale** is selected under **Sales channels**.

### 5. Is an automatic discount already on the sale?

This was Dana’s problem. In POS Pro locations, automatic discounts override discounts applied to the cart or to single items.

To take it off for one sale, tap **More actions** in the cart, then **Automatic discounts**, and turn them off. Shopify says this affects only that transaction. Then enter the code again.

### 6. Should two discounts combine?

Combining needs two things:

- **POS Pro at that location.** Shopify’s POS help lists [discount combinations](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/discount-management/combining-discounts) as available only to locations on POS Pro.
- **Permission on both discounts.** Open each one in your admin and tick the other’s type under **Combinations**.

Even then, two product discounts can’t apply to the same item unless your store is on Shopify Plus.

### 7. Is the till out of date?

If you just made or changed the discount, refresh the till:

1. Tap the **Connectivity** icon, then **Shopify**.
2. In the **Store data** section, tap **Refresh**.
3. Still wrong? Go back to **Connectivity**, tap **This device**, and look at the **App version** row. If there’s an update, tap **Download latest update**.
4. Close the app fully and reopen it.

Don’t delete and reinstall the app. Shopify’s [POS troubleshooting page](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/troubleshooting) warns that you can lose saved carts and register shifts.

Scanning a discount’s QR code needs version 11.5 or later. Otherwise, type the code.

## What needs POS Pro?

| Discount | Without POS Pro | With POS Pro |
| --- | --- | --- |
| Ordinary code (percentage or amount off) | Yes | Yes |
| Custom discount | Yes | Yes |
| Buy X get Y | No | Yes, with **Point of Sale** selected on a code |
| Automatic discount | No | Yes, once it’s switched on for POS |
| Codes and automatic discounts combined | No | Yes, if each allows the other |

You can’t block an ordinary code from the till. Shopify says codes can be redeemed [on every sales channel you’ve set up](https://help.shopify.com/en/manual/discounts/sales-channel-discounts), so an online-only code needs clear wording, not a setting.

## Automatic discount not showing at the till

1. Check that the location has POS Pro.
2. Open the discount in your admin.
3. If **Eligibility** is **All customers**, select the option to apply it on POS Pro locations.
4. If **Eligibility** is **Markets**, add the retail market for that location.
5. Click **Save**, then refresh the till.

If you don’t have POS Pro, make a code with the same value and use that at the counter.

## The discount tile is missing

You can still apply codes from **More actions > Apply discount** in the cart. To put a tile on the screen:

1. In your Shopify admin, go to **Sales channels > Point of Sale**.
2. Under **Customize the in-store experience**, click **Edit** for the POS app.
3. In **Smart grid**, choose the template your location uses.
4. Add a tile, choose **Action**, then **Apply discount**. To make a one-tap tile for a single code, choose **Discount** and pick the code.
5. Save the template.

You need the **Customize smart grid** permission. Shopify’s [smart grid guide](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/customize-pos/smart-grid-management/edit) covers the other tile types.

## If the discount comes from an app

Apps have their own POS settings. We use Hype Discounts as the example. We’re a Shopify agency, and we don’t build Hype Discounts. This section is based on [Hype’s public documentation](https://discount-docs.usehype.com/).

- **The campaign must include the location.** In **Common settings**, look under **Sales Channels**. **POS** should be ticked and the location included.
- **Automatic campaigns need POS Pro.** Without it, use a code campaign and type the code at the till.
- **“Multiple discounts are not supported at this location.”** The docs say POS shows this when a sale has more than one discount and [the location or the discounts’ settings don’t allow it](https://discount-docs.usehype.com/docs/a-discount-doesn-t-apply-at-checkout-or-pos-d3898b95-37f5-4400-88dd-ff7940474792). Go back to check 6.
- **Free gifts aren’t added at the till.** Staff add the gift to the sale themselves.

Our guide to [POS and international discounts](/blog/shopify-pos-and-international-discounts) walks through those settings.

## How Dana handles it now

Dana decided the two offers shouldn’t stack, so she left **Combinations** off. She showed Marcus how to turn off automatic discounts for one sale and enter the code when it’s the better deal.

There’s now a card by the till with three lines: which codes are live, whether they stack, and what to do if one fails. Before each promotion, she rings up one test cart on the POS as well as online, using Marcus’s login rather than her own.

## FAQ

### Why does my discount code work online but not in Shopify POS?

Check the staff member’s **Apply discount codes** permission, whether it’s a Buy X get Y offer without POS Pro, and whether another discount is already on the sale.

### Do I need POS Pro to use discount codes?

Not for ordinary codes, which Shopify includes with all paid plans. You need POS Pro for automatic discounts, Buy X get Y and combining discounts in person.

### Why aren’t my automatic discounts showing in POS?

Either the location doesn’t have POS Pro, or the discount isn’t switched on for POS. Look for the POS Pro locations option on the discount itself.

### How do I add a discount button to Shopify POS?

In your admin, go to **Sales channels > Point of Sale**, edit the POS app’s smart grid and add an **Apply discount** tile.

**Related:** [Shopify POS and International Discounts for BFCM](/blog/shopify-pos-and-international-discounts) · [Combine Several Shopify Discounts in One BFCM Sale](/blog/shopify-combine-multiple-discounts) · [Shopify Discount Not Working? A BFCM Fix List](/blog/shopify-discount-not-working) · [App Discounts on Draft Orders and Subscriptions](/blog/shopify-discounts-draft-orders-subscriptions)
