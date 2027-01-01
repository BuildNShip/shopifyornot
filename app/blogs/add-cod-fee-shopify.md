---
title: "Add a COD Fee on Shopify: 3 Ways"
description: "How to add a COD fee on Shopify: use a COD shipping rate, an app that charges the fee, or a prepaid discount instead, and show the cost before checkout ends."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Cash on Delivery", "Shopify India", "Checkout", "Shipping Rates"]
keywords: ["add cod fee shopify", "shopify cash on delivery charge", "cod extra charge shopify", "prepaid discount shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/add-cod-fee-shopify.webp"
    alt: "Poster reading “Add a COD fee 3 ways” beside a checklist: order – Rs 999; COD fee – Rs 50; to pay – Rs 1,049; show it – early"
---

You can’t add a COD fee on Shopify from the cash on delivery setting itself, because it has no fee field. You can charge one in three ways: a separate COD shipping rate, an app that adds the fee, or a discount for paying online instead.

Which one fits depends on your plan, and on whether you need the fee to follow the payment method exactly. Whichever you pick, buyers should see the amount before they place the order.

**Steps checked against Shopify’s Help Center, Shopify’s developer docs and India’s Department of Consumer Affairs on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao of Saanjh Cotton Co. in Bengaluru pays her courier extra for every cash on delivery parcel. She wanted to charge ₹50 for it. She opened **Settings > Payments**, clicked **Cash on Delivery (COD)**, and found two text boxes and no place for a price.

Writing “₹50 extra for COD” in one of them would have announced a fee that checkout never added.

## What Shopify’s COD setting can do

Shopify treats COD as a [manual payment method](https://help.shopify.com/en/manual/payments/manual-payments). You get two fields:

- **Additional details** shows next to the method at checkout.
- **Payment instructions** shows after the order is placed.

Both are text only. Neither changes the total.

## 3 ways to add a COD fee on Shopify

| | COD shipping rate | App that adds the fee | Prepaid discount |
| --- | --- | --- | --- |
| **What the buyer sees** | A dearer delivery option | A fee, delivery charge or extra item | A lower price for paying online |
| **Follows the payment method?** | Only with an extra rule | Yes, if the app is built for it | Only with a tool that checks payment |
| **Extra cost** | None for the rate; a rule may need an app or Plus | Usually an app or checkout plan | The discount itself |
| **Main risk** | Buyers pick the cheap rate, then COD | Fee recorded oddly on the order | Discount missing from the invoice |

## Way 1: a COD shipping rate

Create two delivery options: one for prepaid orders and one for COD that costs ₹50 more. These steps follow Shopify’s [shipping rates guide](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates):

1. Go to **Settings > Shipping and delivery** and open the shipping profile you use.
2. In your India zone, click **Add shipping option**.
3. In **Name**, enter something plain, such as “Cash on delivery (includes ₹50 COD fee)”.
4. Click **Add delivery details** and add one line: “Choose this to pay cash at the door.”
5. For **Rate type**, choose **Flat**, then enter the **Price**.
6. Click **Done**, then **Save**.
7. Rename your normal rate “Prepaid delivery”.

Shopify is moving some stores to shipping options inside **Markets**. If yours has moved, add the option there.

Here’s how it looks on a ₹999 kurta:

| Delivery option | Kurta | Delivery | Total |
| --- | --- | --- | --- |
| Prepaid delivery | ₹999 | ₹60 | ₹1,059 |
| Cash on delivery | ₹999 | ₹110 | ₹1,109 |

### The gap you need to close

A rate doesn’t control the payment step. Without a rule, a buyer can choose **Prepaid delivery** at ₹60 and then pay by COD.

To close it, you need a rule that hides COD unless the COD rate is selected, and hides online payment when it is. How you get that depends on your plan:

- **Shopify Plus:** the Checkout Blocks app can [hide a payment method](https://help.shopify.com/en/manual/checkout-settings/checkout-blocks/customizations/payment-methods) using a delivery method name rule.
- **Other plans:** use a public app from the Shopify App Store that hides payment methods by delivery option. Shopify says [stores on any plan can use public apps](https://shopify.dev/docs/apps/build/functions) with these functions, but custom-built ones need Plus.

For developers: [payment customization functions](https://shopify.dev/docs/api/functions/latest/payment-customization) can hide, rename or reorder payment methods. Adding a fee isn’t on the list.

### Watch your free shipping offers

A free shipping code can wipe out the COD fee, because here the fee is shipping. When you create the [free shipping discount](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping), turn on **Exclude shipping rates over a certain amount** and set it so the COD rate is left out. In the example above, ₹60 would do it.

## Way 2: an app that adds the fee

Several App Store apps charge a COD fee, and some Indian checkout apps include one. We don’t recommend a particular one. Ask these questions before you install:

1. Is the fee added when the buyer picks COD, or before that?
2. How is it saved on the Shopify order: as a product, a shipping charge or something else?
3. Can the fee change by order value or PIN code?
4. If the buyer switches to online payment, does the fee go away?
5. Does it work with Shopify’s own checkout, or replace it?

The second question decides how the fee looks on your invoice, reports and refunds. If the fee is a product, check that it doesn’t count toward free gift or minimum spend offers.

## Way 3: give a prepaid discount instead

Instead of adding ₹50 for COD, take ₹50 off for paying online. The gap is the same, but it reads as a reward.

The catch is that Shopify’s own [order discounts](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) list conditions for spend, quantity, customers, markets and dates, but none for payment method. A code called PREPAID50 would work on a COD order too.

So you need a checkout or payment app that applies the discount when the buyer pays online. Make sure it’s recorded on the Shopify order. If it isn’t, your [invoice shows more than the customer paid](/blog/prepaid-discount-missing-gst-invoice).

## Show the fee before the buyer pays

This isn’t only good manners. India’s [E-Commerce Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf) say a store selling its own stock must show the total price in a single figure with a breakup of all compulsory and voluntary charges (rule 7(1)(e)). It must also give information on payment methods, including any fees (rule 7(1)(c)).

The [Dark Patterns Guidelines, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf) name “drip pricing” as a prohibited practice. It includes prices whose elements aren’t revealed upfront, and charging more than the amount shown at checkout.

The government has also [announced amended rules](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759) from January 1, 2027. They require e-commerce entities to follow those guidelines, do a yearly self-audit and display a certificate of compliance. Ask a lawyer what applies to your store. Our guide to the [13 dark patterns banned in India](/blog/dark-patterns-india-shopify-examples) shows how each one looks on a Shopify store, and [drip pricing on Shopify](/blog/drip-pricing-shopify-fees-india) covers fees in detail.

In practice, state the fee in three places before payment:

- **Product page or cart:** “COD available. ₹50 COD fee applies.”
- **Delivery option:** the name or delivery details.
- **COD at checkout:** repeat it in **Additional details**.

## How the COD fee appears on the order and invoice

A fee charged as shipping appears as a shipping charge. A fee added as a product appears as an item line. For tax, a COD fee generally takes the same rate as the goods. Our guide to [GST on COD fees and other charges](/blog/gst-on-extra-charges-shopify) explains why and what to ask your CA.

If you use [GST Pro](https://apps.shopify.com/gst-invoice-pro), the GST invoice app we build, a fee inside the shipping rate gets the [shipping tax treatment](https://docs.gstproindia.com/docs/gst-on-shipping-charges-fd2199c9-ecd1-44b0-9612-2a89e7cc36b8) you’ve set, and shipping charges are treated as GST-inclusive.

## Test before you switch it on

1. Place a COD order and check the total on every screen.
2. Go back, switch to online payment, and check the ₹50 has gone.
3. Try the cheap rate with COD. It shouldn’t be possible.
4. Use your free shipping code on a COD order.
5. Open the order and its invoice, and match the totals.

One limit to plan for: a refused parcel pays no fee. A COD fee covers part of your handling cost, but it won’t recover the cost of returns.

## How Ananya handles it now

Ananya isn’t on Plus, so she compared the rate-plus-rule setup with a fee app. She chose two rates at ₹60 and ₹110, and a public app that shows COD only with the COD rate. She left her free shipping code off the dearer rate, and put the fee on her product pages as well as at checkout.

Then she placed six test orders, and matched each invoice to the amount shown at checkout.

The rest of the changes are in our [India e-commerce rules checklist](/blog/ecommerce-rules-2027-shopify-india).

## FAQ

### Can I charge extra for cash on delivery on Shopify without an app?

You can add a dearer COD shipping rate without one. But without a rule on the payment step, buyers can still pick the cheaper rate and pay by COD.

### Is a COD fee legal in India?

The rules we read don’t ban one. They require charges and payment fees to be shown clearly before purchase. Ask a lawyer about your own checkout.

### Is there GST on a COD fee?

Generally yes, at the rate of the goods sold with it. Confirm the treatment with your CA.

### Do I refund the COD fee if the customer returns the item?

That depends on your policy and the reason for the return. Say it in your refund policy, and give the fee back when the fault was yours.

**Related:** [GST on COD Fees, Gift Wrap and Other Order Charges](/blog/gst-on-extra-charges-shopify) · [Prepaid Discount Missing From Your GST Invoice?](/blog/prepaid-discount-missing-gst-invoice) · [Partial COD Adding GST to the Advance? Why and How to Fix](/blog/partial-cod-gst-added-to-advance) · [GoKwik Alternatives: Shopflo, Shiprocket, Razorpay Magic](/blog/gokwik-checkout-alternatives)
