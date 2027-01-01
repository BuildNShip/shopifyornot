---
title: "Bait and Switch on Shopify: Sold-Out Products and Look-Alikes"
description: "Bait and switch ecommerce rules in India, applied to Shopify: sold-out products, ads that outlive stock, honest pre-orders, and why you ask before any swap."
date: "2027-01-01"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shopify India", "Consumer Protection", "Dark Patterns", "Inventory", "Compliance"]
keywords: ["bait and switch ecommerce", "bait and switch dark pattern india", "shopify sold out products", "shopify pre-order delivery date"]
readingTime: "8 min read"
cover:
    url: "/blog/bait-and-switch-out-of-stock-shopify.webp"
    alt: "Poster reading “Bait and switch” beside a checklist: track quantity – turn on; sold out – say so; pre-order – state the date; substitute – ask first"
---

Bait and switch ecommerce tactics, as India’s dark pattern guidelines describe them, mean advertising one outcome and then serving a different one: pulling a buyer in with a cheap or “available” product, then telling them it’s gone and steering them to a pricier look-alike. If a product is really sold out, say so before the customer reaches the cart, pause anything still advertising it, and never swap an item in an order without asking.

That matters more from January 1, 2027, because the [2027 e-commerce rules for Indian stores](/blog/ecommerce-rules-2027-shopify-india) (rule 4(15)) make every e-commerce entity comply with the 2023 guidelines and run a yearly [dark pattern self-audit](/blog/dark-pattern-self-audit-certificate).

**Checked against the [Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns,%202023_1732707717.pdf), the [Consumer Protection (E-Commerce) Rules, 2020](https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf), the [E-Commerce Amendment Rules, 2026](https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf) and Shopify’s Help Center on January 1, 2027.** This is general information, not legal advice.

## A wet grinder ad that ran after the stock ran out

Senthil sells tabletop wet grinders and mixer grinders from Coimbatore on his Shopify store.

*Senthil is a made-up composite to show how the rule plays out, not a real client.*

His Instagram ad promoted a 2-litre wet grinder at ₹4,990. The last unit sold on a Tuesday, but the ad kept running, and **Sell when out of stock** was on for that product. Eleven more orders came in. He then emailed those buyers: the 2-litre model was “no longer available”, but a similar 3-litre model was ready at ₹6,490.

He meant no trick, but that sequence is very close to the guidelines’ first illustration.

## Bait and switch ecommerce rules: what the 2023 guidelines say

Annexure 1 of the guidelines defines bait and switch as “advertising a particular outcome based on the user’s action” while deceptively serving another. It gives two illustrations:

1. A seller offers a quality product at a cheap price, but when the buyer is about to pay, says it’s no longer available and offers a similar-looking, more expensive product.
2. A product is unavailable but falsely shown as available, to lure the buyer into adding it to the cart. In the cart it turns out to be “out of stock”, and a higher-priced product is offered instead.

Two points from the text:

- **The key word is “deceptively”.** A product that genuinely sells out isn’t bait and switch by itself. What the illustrations describe is showing or advertising something you can’t supply, then using it to move the buyer to something dearer.
- **Annexure 1 is guidance.** It says the practices and illustrations aren’t a binding interpretation, and paragraph 7 gives the Central Consumer Protection Authority the final word on interpretation.

Two older duties in the 2020 rules point the same way for a store that owns its stock. Rule 7(3) says your advertisements must match the goods’ actual characteristics, access and usage conditions. Rule 7(4) says you can’t refuse to take back goods, or refund, when they aren’t as advertised or agreed, or arrive late from the stated delivery schedule (force majeure excepted).

“Only 2 left” badges and fake stock counts fall under false urgency instead; see [our countdown timer guide](/blog/countdown-timer-legal-india) for those.

## How a sold-out product behaves on Shopify

Shopify’s [inventory setup guide](https://help.shopify.com/en/manual/inventory-and-locations/setup/initial-inventory-setup) sets out the controls. Here is what each one means for bait and switch:

| Setting | What Shopify does | Bait and switch risk |
| --- | --- | --- |
| **Track quantity** off | Shopify doesn’t count units, so it has no zero to stop at | High: the product stays buyable whatever you hold |
| **Track quantity** on, **Sell when out of stock** off | By default, customers can’t add the item to the cart at zero | Low on the store, though ads may still point to it |
| **Sell when out of stock** on | Customers can buy after stock hits zero | Fine for a real backorder with a stated date; risky without one |

The mobile app calls the last setting **Continue selling when out of stock**.

To take sold-out items out of view, Shopify’s [hiding out of stock products](https://help.shopify.com/en/manual/inventory-and-locations/setup/hide-out-of-stock) page lists collection conditions (**Inventory stock** is greater than 0, with **Match all conditions**), a Shopify Flow template called **Publish and unpublish products based on inventory level**, and inventory apps. We cover the Flow route in [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock). For on-site search, the [Search & Discovery app’s settings](https://help.shopify.com/en/manual/online-store/storefront-search/search-and-discovery-modify-search) let you display, hide or place last out-of-stock products in both search and predictive search. By default they show after the other results.

Hiding isn’t required: a page that says “Sold out” before anyone clicks **Add to cart** is honest, and the rules don’t ask you to delete it.

## Ads, feeds and broadcasts that outlive your stock

Your store updates when stock hits zero. Much of your advertising doesn’t.

- **Google listings.** Shopify says the [Google & YouTube channel](https://help.shopify.com/en/manual/online-sales-channels/google) syncs your products with Google Merchant Center automatically. That page doesn’t say how quickly availability changes reach Google, so check the listing in Merchant Center after a sell-out.
- **Paid social ads.** An ad for one product runs until you pause it, so pause it the day stock hits zero.
- **Emails, WhatsApp broadcasts, influencer posts.** Once sent, they keep advertising. Tell anyone still posting about the item.

## Advertising a low price you can’t supply

The rules set no minimum stock before you advertise a price. What the guidelines target is using the cheap offer to push a dearer one. Three habits help:

1. **Advertise what you hold.** If you have five units at ₹4,990, say so, or stop the ad when they’re gone.
2. **Don’t send sale traffic to a page that pushes the dearer model.** A “sold out, see the 3-litre” banner on the advertised product is very close to illustration (a).
3. **Check rule 4(13) before announcing the cut.** Any announced price reduction must show the prior price, meaning the lowest price in the 30 days before the announcement. Our [prior price rule guide](/blog/prior-price-rule-shopify-sale) works through the dates.

## Pre-orders and backorders, done honestly

1. Turn on **Sell when out of stock** only for products you’re sure you can restock.
2. Replace “In stock” with a clear line, such as “Pre-order: ships by 20 January”, on the product page.
3. Repeat the date in the order confirmation. Our [pre-order setup guide](/blog/shopify-preorder-setup) shows one app-based approach.
4. If the date slips, tell buyers before it passes and offer a full refund. Under rule 7(4), late delivery from the stated schedule means you can’t refuse a refund.
5. Don’t charge a fee when a buyer cancels a late pre-order. Rule 4(8) bars cancellation charges on consumers unless you bear similar charges when you cancel.

## When an item sells out after the order: ask, don’t switch

1. **Contact the buyer first.** Give them three choices: wait for a stated date, take a full refund, or choose an alternative.
2. **Price the alternative fairly.** Offer the similar model at the price they paid if you can. If they pick the dearer one, it’s their choice to pay the difference.
3. **Record their answer** in writing, with the date.
4. **Edit the order only after they agree.** Shopify’s [editing orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders) page says you can add or remove products, send an updated invoice if more is due, or refund if the total drops.
5. **Never ship a substitute unasked.** Goods that aren’t what was agreed fall under rule 7(4), and rule 4(9) says consent to a purchase must come from an explicit and affirmative action. The text doesn’t mention substitutions, but a silent swap sits badly with both.

Senthil now has **Sell when out of stock** off for anything without a confirmed restock date, pauses single-product ads the day stock hits zero, and offered his eleven buyers a full refund or the 3-litre model at ₹4,990.

## What the text leaves open

- **Genuine sell-outs.** The definition turns on serving the other outcome “deceptively”. The text doesn’t say whether a real sell-out followed by an honest alternative is ever caught.
- **“You may also like” blocks.** Recommending other products on a sold-out page isn’t mentioned. A block that only shows dearer models comes closer to illustration (b) than one showing a mix.
- **Rule 7(3) “access”.** The rule doesn’t define “access”, so whether an ad for stock you no longer hold breaches it is unclear.
- **Prior price from an unbuyable listing.** Rule 4(13) doesn’t say whether a price shown while nothing could be bought counts as the 30-day low.

Ask a lawyer who handles consumer law whether your sold-out pages, recommendation blocks and substitution emails fit the guidelines, and how rule 7(4) applies to your pre-order terms.

## FAQ

### One size or colour sold out but others haven’t. Is that a problem?

Not if each variant shows its own availability and the in-stock ones cost what was advertised. The guidelines don’t mention variants; mark the sold-out one clearly.

### What if my supplier raises the cost after a customer has ordered?

Charge what was shown at checkout. Charging more than the amount disclosed at checkout is a limb of drip pricing; see [our drip pricing guide](/blog/drip-pricing-shopify-fees-india).

### Does this apply to my listings on Amazon or Flipkart?

The guidelines apply to sellers and advertisers as well as platforms. On a marketplace, rule 6 sets your duties; see [marketplace seller duties](/blog/marketplace-seller-duties-ecommerce-rules).

**Related:** [Are Countdown Timers Legal in India? Real vs Fake Urgency](/blog/countdown-timer-legal-india) · [Sale Prices on Shopify: India’s 30-Day Prior Price Rule](/blog/prior-price-rule-shopify-sale) · [Return and Refund Details India’s E-Commerce Rules Want Shown](/blog/return-refund-policy-ecommerce-rules-india) · [Shopify Flow Out of Stock: Hide and Restock Products](/blog/shopify-flow-out-of-stock)
