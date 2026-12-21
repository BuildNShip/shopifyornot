---
title: "Test a Shopify Discount Before You Launch: 10 Carts"
description: "Test a Shopify discount before launch without customers seeing it: how to keep it private, 10 carts to try with the totals to expect, and how to clean up."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Discounts", "Testing", "Hype Discounts", "Checklist", "Tutorial"]
keywords: ["test shopify discount", "shopify test order discount code", "how to test a discount code on shopify", "shopify discount checklist"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-test-discount-before-launch.webp"
    alt: "Poster reading “Test it with 10 carts” beside a checklist: $36 cart – no discount; $45 cart – -$6.75; $54 cart – -$8.10; after end time – no discount"
---

To test a Shopify discount before launch, limit it to your own customer profile, then fill ten carts and compare each total with one you worked out beforehand. Most of the ten need no payment, because the discount shows before you pay. Finish with one test order using Shopify Payments’ single checkout test mode, which doesn’t touch live sales.

You test Shopify discount rules at the edges, because that’s where they fail: a dollar under the minimum, a product you left out, a second offer.

We’re a Shopify agency, and we don’t build Hype Discounts, which has its own section below. This guide is an independent walkthrough based on [Hype’s public documentation](https://discount-docs.usehype.com/).

**Steps checked against Shopify’s Help Center and the Hype Discounts docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield planned an offer for Ridgeline Roasters: 15% off whole beans when you buy $45 of beans, plus free shipping at $60. She tested it with three bags on her laptop. It worked, so she emailed her list.

The first complaint came from someone with two bags and a mug, $66 in all, and no discount. The rule was right, since only $36 of it was beans. But the email had said “15% off orders over $45”.

## Keep the test out of customers’ sight

| What you’re testing | How to keep it private |
| --- | --- |
| A code | Set **Eligibility** to **Specific customers** and choose your own profile |
| An automatic discount | Do the same, and sign in as that customer |
| Banners and theme changes | Work on an unpublished copy of your theme and use **Preview** |
| Payment | Use single checkout test mode |

Three things catch people out:

- **A theme preview doesn’t hide a discount.** Discounts belong to the store, not the theme. A live automatic discount applies to everyone, whichever theme you’re looking at.
- **An unannounced code isn’t private.** Anyone who guesses `BEANS15` can use it. Limit who’s eligible.
- **You can’t test a discount before it starts.** Duplicate it, start the copy today and limit the copy to you.

For the theme, click **Preview** and stay signed in to your admin. Shopify says this [merchant preview can reach checkout](https://help.shopify.com/en/manual/online-store/themes/adding-themes) and lasts 30 days.

## Set up a test checkout

If you use Shopify Payments, use the [single checkout test mode](https://help.shopify.com/en/manual/payments/shopify-payments/testing-shopify-payments):

1. Go to **Settings → Checkout** or **Settings → Payments** and open the checkout preview.
2. In the preview bar, click **Test mode Off**, then **Turn on**.
3. Enter Shopify’s test card details, or click **Autofill payment**.
4. Complete the checkout.

The test stays in your browser. You need at least one active, in-stock product, and the **Checkout settings** and **Orders** permissions.

| Method | Safe on a live store? | Notes |
| --- | --- | --- |
| Single checkout test mode | Yes | Doesn’t cover PayPal, Shopify gift cards or store credit |
| Store-wide test mode | No | [Customers can’t place live orders](https://help.shopify.com/en/manual/checkout-settings/test-orders) while it’s on |
| Test payment gateway (“Bogus”) | No | You [switch off your real provider](https://help.shopify.com/en/manual/checkout-settings/test-orders/payments-test-mode) to use it. Fine before you open |
| A real order, then a refund | Yes | You may pay card fees |

Don’t use a 100% off code as your payment test: with nothing to pay, it doesn’t test the payment.

## The 10 carts that test a Shopify discount

Work out the right total first, then fill the cart.

Here’s Dana’s offer with $18 bags, a $9 sample bag and a $30 mug that isn’t in the offer:

| # | Cart | What it tests | Expected |
| --- | --- | --- | --- |
| 1 | 2 bags ($36) | Just under the minimum | No discount |
| 2 | 2 bags + sample ($45) | Exactly at the minimum | −$6.75, so $38.25 |
| 3 | 3 bags ($54) | Over the minimum | −$8.10, so $45.90 |
| 4 | 3 bags + mug ($84) | An item that’s left out | −$8.10, so $75.90 |
| 5 | 2 bags + mug ($66) | Whether the mug counts toward the $45 | No 15% off |
| 6 | 4 bags ($72) | Two offers together | −$10.80, so $61.20, plus free shipping |
| 7 | Cart 3, then remove a bag | Whether it turns off again | Back to $36, no discount |
| 8 | 3 bags to another country | Market and currency | The rule you planned for that market |
| 9 | 3 bags on a phone, signed out | The code box, and who’s eligible | No discount while it’s limited to you |
| 10 | 3 bags, after the end time | Whether it stops | No discount |

**For cart 6,** both discounts must allow the combination. See [how to combine discounts](/blog/shopify-combine-multiple-discounts).

**For cart 7,** a free gift offer needs one more try. Add enough to earn the gift, then drop below the minimum and see if the gift stays free.

**For cart 8,** fixed amounts and minimums are [converted at checkout](https://help.shopify.com/en/manual/markets/discounts-and-gift-cards), so a $45 minimum won’t be a round number abroad.

**For cart 10,** duplicate the discount and set the copy to end in ten minutes. Dates follow [your store’s time zone](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount).

**If you sell in person,** ring up cart 3 at the register too. Automatic discounts only apply at POS Pro locations.

Use a new private window for each code test. Shopify says a discount link [stays in the cart and browser](https://help.shopify.com/en/manual/discounts/managing-discounts) until it’s removed. For an automatic discount limited to you, sign in again in each window.

## A record sheet to copy

Paste this into a spreadsheet:

```
Cart,Items,Device,Market,Expected discount,Expected total,Actual discount,Actual total,Pass?,Fix
1,2 bags,Laptop,US,0,36.00,,,,
2,2 bags + sample,Laptop,US,6.75,38.25,,,,
```

If you change any setting after a failure, start again from cart 1.

Then read your email and banner beside the sheet. Would someone with cart 5 expect a discount? If so, the wording is wrong, not the rule.

## If you use Hype Discounts

- **A Draft campaign can’t be tested in a cart.** It’s off, so [customers get no discount and see no blocks](https://discount-docs.usehype.com/docs/schedule-pause-or-duplicate-a-campaign-4134438e-ff42-413c-9657-f5754c3404ad), and neither do you.
- **Saving can switch it on.** [Saving **Common settings** makes the campaign **Active**](https://discount-docs.usehype.com/docs/create-your-first-campaign-962a859a-2b88-4196-9047-b5118fc53a22), or **Scheduled** if it starts later. It gives no discount until you save the **Discount** step. So set **Customer eligibility** to yourself on that first save.
- **Wait before you judge.** Changes [can take up to 10 minutes](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949). To hurry them, click **Clear Cache** in **Settings**.
- **Leave live pricing off during the test.** It [doesn’t check customer eligibility](https://discount-docs.usehype.com/docs/show-discounted-prices-on-your-store-8416dd23-125b-4699-aec2-aebeb3452f88), so other shoppers could see prices they won’t get. Use **Test Live pricing** and **Preview Theme** instead.

## Go live and clean up

1. Change **Eligibility** to the people the offer is for, and set the real dates.
2. Check the usage limit. If your test orders used the code, see whether they counted.
3. Delete any test copies of the discount, so two don’t run at once.
4. Publish the banner or theme.
5. In a private window, signed out, repeat carts 1, 3 and 5.
6. Then send the email.

**Test orders:** open each one and click **More actions → Cancel order**. Clear the customer notification, then [delete the canceled order](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders). Shopify lets you delete orders placed with its test gateway or Shopify Payments test mode. An order paid with a real card can only be refunded, canceled and archived.

Don’t ship a test order: Shopify charges for any label you buy.

## How Dana handles it now

Dana changed her email to “15% off when you buy $45 of beans”. The rule itself never changed.

She keeps the sheet as a template. For each offer she fills in the expected totals over coffee, runs the ten carts the day before, and repeats three of them signed out before the email goes.

## FAQ

### Can I test a discount code without paying?

Yes. The discount shows in the order summary before payment, so you can check most carts without ordering. Use test mode for one full order.

### Will customers see my test discount?

Not if it’s limited to your own customer profile. An automatic discount open to all customers is live for everyone as soon as it’s active.

### Do test orders count in my sales reports?

Shopify says test orders [don’t appear in payouts or sales reports](https://help.shopify.com/en/manual/checkout-settings/test-orders), but they might count toward your conversion rate.

### Can I deactivate the discount and switch it on again later?

Yes, but check the dates. Shopify says a [reactivated discount has no end date](https://help.shopify.com/en/manual/discounts/managing-discounts), so set it again.

### What if a cart fails?

Read the message at checkout first. Our guides to [codes that take nothing off](/blog/shopify-discount-code-accepted-no-discount) and [discounts that don’t apply](/blog/shopify-discount-not-working) list the causes.

**Related:** [Shopify Discount Not Working? A BFCM Fix List](/blog/shopify-discount-not-working) · [Shopify Accepts the Discount Code but Takes Nothing Off](/blog/shopify-discount-code-accepted-no-discount) · [Minimum Spend: Before or After Discounts on Shopify?](/blog/shopify-minimum-spend-before-after-discount) · [How to Test a Shopify Bundle Before Launch](/blog/test-shopify-bundle-before-launch)
