---
title: "Recurpay Shipping Fees, Price Rules and Checkout Links"
description: "Set a Recurpay shipping fee per plan, lock old prices with product price rules, build subscription checkout links and a custom product page plan picker."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Shipping", "Pricing", "Shopify Apps"]
keywords: ["recurpay shipping fee", "recurpay product price rule", "subscription checkout link shopify", "shopify selling plan id"]
readingTime: "7 min read"
cover:
    url: "/blog/recurpay-shipping-price-rules.webp"
    alt: "Poster-style cover for Recurpay Shipping Fees, Price Rules and Checkout Links"
---

Shipping and price changes are where subscriptions quietly go wrong. A Recurpay shipping fee set on the plan decides what every renewal charges for delivery, and a price change in Shopify flows into every active subscription unless you stop it. This guide covers the shipping fee, product price rules (including tag-based rules), direct checkout links for a subscription, a custom plan picker on the product page, and editing a subscription’s additional details.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Steps checked against the Recurpay help center on December 15, 2026.** If you haven’t created a plan yet, start with [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup).

## Dana’s situation

Dana runs Ridgeline Roasters, a US coffee store with coffee subscriptions on Recurpay. January brings three jobs:

- **Shipping:** subscribers pay a flat fee per renewal, and she wants that to stay predictable even if she changes her Shopify shipping rates.
- **A price rise:** green coffee costs went up, so her house blend goes from $18 to $20 a bag. She wants existing subscribers to keep $18.
- **A newsletter button:** “Start your monthly subscription” should land readers on checkout with the monthly plan already chosen.

## Set the Recurpay shipping fee on a plan

Shipping in Recurpay is set per plan, not per product ([shipping options](https://help.recurpay.com/en/articles/13752278-how-to-set-up-subscription-shipping-within-the-recurpay-plan-free-vs-custom-rate)):

1. Go to **Plans** in the sidebar.
2. Click the **Plan ID** to edit a plan, or **Add Plan (+)** to create one.
3. Scroll to the final section, **Shipping for subscription orders**.
4. Choose **A custom shipping rate** (a fixed fee on every subscription order) or **A free shipping**.
5. Check that it applies to the right products, click **Done**, then **Save** or **Update Plan**.

New subscribers see that rate at checkout, and it’s locked in for every renewal. Recurpay asks you to contact its team after choosing either option so it can confirm the setup on its end.

An older version of this article (December 2025) calls the section “Offer free shipping to customers on subscription orders” and has you enter a shipping fee name and amount ([shipping fee](https://help.recurpay.com/en/articles/13160382-how-to-set-up-the-shipping-fee-in-recurpay)). If your dashboard shows that version, the idea is the same: a name such as “Subscription Shipping” and a fixed amount.

| You want to… | Use | Scope |
|---|---|---|
| Charge one flat rate on every renewal | **Custom shipping rate** on the plan | Everyone on the plan |
| Make shipping a subscriber perk | **Free shipping** on the plan | Everyone on the plan |
| Change one customer’s rate | The pencil icon on the subscription’s shipping rate | One subscription |
| Waive shipping after a set number of orders | A bot with **Override defined shipping rate** | Subscriptions matching the bot |

One-off changes are in [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions), and shipping bots in [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots).

**For Dana:** a custom rate of $5 on her “Coffee Subscription” plan, then a quick message to Recurpay to confirm it.

## Freeze old prices with a product price rule

By default, Recurpay syncs product prices from Shopify. Raise a price in Shopify and Recurpay updates every active subscription for that product to the new price ([price rules](https://help.recurpay.com/en/articles/12681771-how-to-set-up-a-product-price-rule-in-recurpay)). A **Product Price Rule** tells Recurpay when not to sync.

1. Go to **Settings > Subscription Policies** and scroll to **Product Price Rule** ([tag rules](https://help.recurpay.com/en/articles/13285918-how-to-define-product-tags-for-price-rules)). The older article calls the page **Settings > Policies**.
2. Click **Add another rule**.
3. Choose **Match ALL of the below** (every condition must be true) or **Match ANY of the below** (one is enough).
4. Set one or both filters:
   - **Subscriptions created between:** a date range. Subscriptions created in it keep the old price.
   - **Products tagged with:** one or more Shopify product tags, entered exactly as they appear in Shopify.
5. Click **Save**.

![Recurpay’s Product price rule section with Match ALL or Match ANY, a Subscriptions created between date range, an optional Products tagged with field, and an Add another rule link](/blog/recurpay/recurpay-shipping-price-rules-1.webp)

*Image: Recurpay help center.*

Recurpay’s own example: a protein powder goes from $49.99 to $59.99. Without a rule, every active subscription moves to $59.99. With a rule, existing subscribers keep paying $49.99 while new customers pay $59.99. Recurpay suggests rules for temporary sales, price rises and locked-in pricing for early or VIP subscribers.

### Date rules vs tag rules

| Filter | Best for | Watch out for |
|---|---|---|
| **Subscriptions created between** | A price rise on a known date | Set the range to end before the new price goes live |
| **Products tagged with** | Protecting specific products, such as a “legacy” item | Tags must match Shopify exactly, and the rule only covers products carrying them |
| Both, with **Match ALL** | Old subscribers on specific products only | Both conditions must be true |

On plans, the [pricing page](https://www.recurpay.com/pricing) lists “flexible subscription policies” on Grow ($19 per month), but the help center doesn’t say which plan includes price rules, so check in the app. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and the in-app billing screen before deciding.

**For Dana:** in [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots), she sketched a discount bot to keep founding subscribers on their old rate. A price rule does it more directly, with no discount line on the order. She tagged the house blend `legacy-pricing` and set **Match ALL** with a date range ending the day before the $20 price goes live.

## Build a direct subscription checkout link

Recurpay documents a URL that clears the cart, adds a subscription product with a chosen plan and goes straight to checkout ([checkout link](https://help.recurpay.com/en/articles/7874289-generate-checkout-link-for-shopify-subscription)). Its sample:

```
https://recurpay-subscriptions.myshopify.com/cart/clear?return_to=/cart/add?items[][id]={variant_id}%26items[][quantity]={quantity}%26items[][selling_plan]={selling_plan_id}%26return_to=/checkout
```

Replace the placeholders:

- **{variant_id}:** the variant to sell.
- **{quantity}:** how many.
- **{selling_plan_id}:** the plan’s selling plan ID. Each frequency, such as weekly or monthly, may have its own ID. Recurpay’s article finds it through a storefront API URL, `https://recurpay-subscriptions.recurpay.com/api/storefront/product/{product_id}/plans.json`, by searching the response for `selling_plan_id`.

Then swap the sample store and Recurpay domains for your own, as the article notes.

**For Dana:** one link per bag size with the monthly plan’s selling plan ID, used as the newsletter button.

## Design your own plan picker on the product page

If the standard widget doesn’t fit your theme, Recurpay describes a custom flow, for Shopify only ([custom snippet](https://help.recurpay.com/en/articles/8275539-custom-design-product-page-subscription-snippet)):

1. Send a **GET** request to `https://{{shop.permanent_domain}}/products/{{product.handle}}.js` to get the product’s selling plans.
2. Loop through **selling_plan_groups** and their **selling_plans** to get each plan’s name and discount, and show them in a dropdown.
3. When the customer subscribes, pass the selected selling plan ID to Shopify’s **add.js** cart call, then redirect to the cart.

Recurpay creates and manages the selling plans in Shopify, so you don’t call Recurpay’s own APIs for this. For widget styling without code, see [Customize the Recurpay Subscription Widget: Design and AI](/blog/recurpay-widget).

## Change additional details on a subscription

To edit the additional details on a subscription’s upcoming orders, open **Subscriptions**, pick the subscription, click **Change** next to the additional details section, and confirm with **Update Additional Details** ([additional details](https://help.recurpay.com/en/articles/7435666-change-additional-details-for-upcoming-orders-in-the-subscription)). You can update existing details, but you can’t add new fields.

## Mistakes to avoid

- **Raising a Shopify price with no rule in place.** Active subscriptions pick up the new price automatically.
- **A date range that overlaps the price change.** Subscriptions created on the new price can fall inside it and keep the old one.
- **Tag typos.** Tag rules only apply to products carrying those exact Shopify tags.
- **Skipping the shipping confirmation.** Recurpay asks you to contact its team after setting custom or free shipping.
- **Leaving sample domains in a checkout link.** Replace both the myshopify and Recurpay URLs with your own.

## How Dana set it up

1. **Shipping:** a $5 **custom shipping rate** on her plan, saved with **Update Plan**, then confirmed with Recurpay.
2. **Price rule:** tagged the house blend `legacy-pricing`, then added a rule with **Match ALL**, a **Subscriptions created between** range ending before the change, and **Products tagged with** `legacy-pricing`.
3. **Price change:** only after saving the rule did she update the price to $20 in Shopify.
4. **Checkout link:** looked up the monthly selling plan ID and built the newsletter button URL.

**What she checks afterward:** a pre-rise subscription’s next order amount still shows $18, a new test subscription shows $20, and the newsletter link lands on checkout with the monthly plan and the $5 shipping.

## FAQ

### Can I charge a flat shipping fee on every Recurpay renewal?

Yes. Choose **A custom shipping rate** under **Shipping for subscription orders** in the plan. It’s locked in for renewals.

### Do Shopify price changes affect existing Recurpay subscriptions?

Yes, by default. Recurpay syncs product prices from Shopify unless a **Product Price Rule** excludes those subscriptions or products.

### Where do I find a selling plan ID?

Recurpay’s checkout link article uses a storefront API URL for the product’s plans and searches the response for `selling_plan_id`.

### Can I add new fields to a subscription’s additional details?

No. You can update the existing details, but Recurpay says there isn’t a way to add more fields.

**Related:** [Recurpay Notifications: Email Templates and Variables](/blog/recurpay-notifications) · [Recurpay Analytics: Track MRR, Churn and Revenue](/blog/recurpay-analytics) · [Manage Recurpay Subscriptions From the Admin Dashboard](/blog/recurpay-manage-subscriptions)

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*
