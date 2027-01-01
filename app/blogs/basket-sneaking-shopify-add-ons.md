---
title: "Pre-Ticked Add-Ons on Shopify: Basket Sneaking Rules in India"
description: "Basket sneaking under India’s dark pattern rules: which Shopify add-ons are risky when pre-ticked, from shipping protection to donations, and how to fix them."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Dark Patterns", "Cart", "Compliance"]
keywords: ["basket sneaking", "pre-ticked checkbox ecommerce india", "shipping protection add-on", "opt-in cart add-ons"]
readingTime: "8 min read"
cover:
    url: "/blog/basket-sneaking-shopify-add-ons.webp"
    alt: "Poster reading “Basket sneaking” beside a checklist: shipping protection – off by default; donation – shopper picks; gift wrap – on request; pre-ticked box – remove it"
---

If a paid add-on lands in the shopper’s cart without them choosing it, India’s dark pattern guidelines call that basket sneaking, and pre-ticked shipping protection, insurance, donations or a subscription slipped into a one-off order all fit the description. The fix is simple: every paid extra starts unticked, shows its price, and goes in only when the shopper adds it.

The harder questions are gift wrap and what “disclosed at the time of purchase” means. For every other change that started on January 1, 2027, see our [checklist of India’s new e-commerce rules](/blog/ecommerce-rules-2027-shopify-india).

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf), the [2026 Amendment Rules](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf), Shopify’s documentation and the Hype Cart Drawer docs on January 1, 2027.** This is general information, not legal advice.

## A mug store with three cart extras

Aditi sells handmade ceramic mugs from Bengaluru on Shopify. Her cart offers ₹49 shipping protection, ₹60 gift wrap and a ₹10 donation to a local potters’ collective. Shipping protection was on by default. During her yearly self-audit, she wondered whether any of the three counted as basket sneaking.

*Aditi is a made-up merchant who stands in for many small stores, not a real client.*

## What basket sneaking means in the guidelines

Basket sneaking is pattern 2 in Annexure 1 of the CCPA’s 2023 guidelines. It means adding extra items at checkout “without the consent of the user”, so the shopper pays more than the price of what they chose. The definition names three kinds of extra: products, services, and payments to charity or donations.

A proviso then carves out three things that are not basket sneaking:

- **Free samples.** Adding a free sample is fine.
- **Complimentary services.** A service you give at no charge is fine.
- **Necessary fees disclosed at the time of purchase.** An explanation defines these as fees needed to complete the order, and gives its own examples: delivery charges, gift wrapping, additional taxes charged by the government, or other charges “explicitly disclosed to the consumer at the time of purchase”.

The three illustrations map neatly onto Shopify carts:

| Guideline illustration | Shopify version |
| --- | --- |
| Paid ancillary services added with a pre-ticked box “or otherwise” | Shipping protection, extended warranty or a care kit already in the cart |
| A single salon service, with a subscription added at checkout | A one-time mug order that becomes a monthly subscription |
| Travel insurance added to a flight ticket | Transit insurance or package protection added to every order |

Note the words “or otherwise”. A toggle that starts on, or a script that adds a line by itself, is automatic addition just like a ticked box. Letting shoppers remove it afterwards doesn’t change how it got there.

Annexure 1 says it is only guidance, and paragraph 7 gives the CCPA the final word on interpretation. Since January 1, 2027, rule 4(15) requires every e-commerce entity to comply with these guidelines. For the other 12 patterns, see [13 dark patterns banned in India, with Shopify examples](/blog/dark-patterns-india-shopify-examples).

## The older rule on pre-ticked boxes

Pre-ticked boxes were already covered before the guidelines. Rule 4(9) of the 2020 e-commerce rules says an e-commerce entity may record a consumer’s consent to buy only through “an explicit and affirmative action”. It adds that consent must not be recorded automatically, “including in the form of pre-ticked checkboxes”. The 2026 amendment leaves rule 4(9) as it was.

Rule 7(1)(e) also asks inventory e-commerce entities, which own their stock and sell direct, to show the total price in a single figure along with a breakup of “compulsory and voluntary charges”, such as delivery, postage and handling. A maker selling her own mugs appears to fit that definition. So show each add-on as its own named, priced line.

## Which Shopify add-ons are risky when pre-selected

| Add-on | Risky set-up | Safer set-up |
| --- | --- | --- |
| Shipping protection or package insurance | Toggle on by default, or added to every order | Off until the shopper turns it on, price on the label |
| Extended warranty or care plan | Pre-ticked box under the product | Unticked box that says what it covers and costs |
| Donation | ₹10 added to every cart, or a preset amount already selected | Shopper picks whether and how much to give |
| Gift wrap | Added to every order “in case it’s a gift” | A choice the shopper makes, priced before checkout |
| Subscription on a one-off product | Subscription option selected on page load | One-time purchase selected first |

On subscriptions, Shopify’s own [subscription UX guidelines](https://shopify.dev/docs/storefronts/themes/pricing-payments/subscriptions/subscription-ux-guidelines) for theme developers say to select the one-time option by default on first page load. That matches illustration (b). See also [managing Shopify subscriptions](/blog/shopify-subscriptions-manage).

## How to make add-ons opt-in on Shopify

1. **List every extra.** Go through the product page, cart, cart drawer and checkout, and note each paid item that can be added on top of the main product. Include app widgets.
2. **Test a fresh cart.** Open a private browser window, add one product and go to checkout without clicking anything else. If the total is more than the product plus delivery and tax, something was added for you.
3. **Switch off auto-add settings.** In Hype Cart Drawer, for example, the **Shipping protection** module has an **On by default** setting that adds the fee product once per visit when the cart has an item. We don’t build Hype Cart Drawer; this is based on [its public documentation](https://cart-docs.usehype.com/docs/shipping-protection-a938ce0a-0daf-426a-bdd3-072c3899e9c5). Leave **On by default** off, and do the same for similar settings in any other app. Our [shipping protection set-up guide](/blog/shopify-shipping-protection-cart) walks through the module.
4. **Check theme code.** If an add-on appears with no app setting behind it, ask your developer whether a script adds it, and make it run only after a click.
5. **Name and price every add-on.** Each extra should be its own product, created under **Products** > **Add product** ([Shopify Help](https://help.shopify.com/en/manual/products/add-update-products)), with a clear title like “Gift wrap, ₹60” and a description of what it covers.
6. **Keep the opt-out language neutral.** “No thanks” is enough. Wording that guilts people for skipping insurance or a donation is confirm shaming, a separate pattern.
7. **Place a test order and keep screenshots.** Save a dated screenshot of the empty add-on state for your [dark pattern self-audit](/blog/dark-pattern-self-audit-certificate).

## The grey areas: gift wrap and “at the time of purchase”

**Is gift wrap a “necessary fee”?** The explanation names gift wrapping as an example of a necessary fee. But it also defines necessary fees as those needed “to fulfill the completion of the order”. Read together, wrap looks necessary when the shopper asked for it, or when it’s part of the product, like a hamper sold wrapped. Wrap added to an ordinary order is hard to call necessary. The text doesn’t settle this. Rule 4(9) also points the same way, since a pre-ticked gift wrap box is still a pre-ticked box. The safe reading: charge for wrap only when the shopper picks it, or make it part of a gift product’s listed price.

**What counts as disclosed “at the time of purchase”?** The guidelines don’t define the phrase. A fee that first appears on the payment step is arguably disclosed at the time of purchase, yet it could also look like drip pricing (pattern 8), which covers price elements not revealed upfront. Showing unavoidable fees on the product page or in the cart is the cautious choice. Our guide to [adding a COD fee on Shopify](/blog/add-cod-fee-shopify) shows how to surface a charge early.

## What Aditi changed

Aditi turned off **On by default** for shipping protection and rewrote its label to show the ₹49 and what it covers. Gift wrap stays a separate ₹60 product that shoppers add from the cart. The donation is now a button that adds ₹10 only when clicked, and she asked her CA how to treat it for GST, using our guide to [GST on tips and charity donations](/blog/gst-on-tips-donations-checkout). A test order from a private window now totals the mug plus delivery.

## Questions for a consumer lawyer

- Is a fee that’s compulsory on every order a “necessary fee”, or an add-on that needs consent?
- Does a toggle that starts off but sits beside a bright **Add** button raise any other pattern, such as interface interference?
- Where should a necessary fee appear to count as disclosed “at the time of purchase”?

A lawyer who handles consumer protection law can answer these for your checkout.

## FAQ

### Is a free sample added to the cart allowed?

Yes. The proviso says adding free samples or complimentary services is not basket sneaking. Make sure the sample really adds nothing to the total.

### Does a pre-selected donation amount count if the donation itself is optional?

The definition names donations, and the test is consent. A preset amount that the shopper must actively remove before paying looks like automatic addition, so start with nothing selected.

### Do post-purchase upsells count?

The definition covers items added “at the time of checkout” without consent. An offer the shopper accepts with a click is their choice; adding anything without that click raises the same concern.

**Related:** [13 Dark Patterns Banned in India, With Shopify Examples](/blog/dark-patterns-india-shopify-examples) · [Add Shipping Protection to Your Shopify Cart Drawer](/blog/shopify-shipping-protection-cart) · [Dark Pattern Self-Audit for Your Store: Steps and Certificate](/blog/dark-pattern-self-audit-certificate) · [Shopify Popups and Dark Patterns: Confirm Shaming and Nagging](/blog/shopify-popups-dark-patterns-india)
