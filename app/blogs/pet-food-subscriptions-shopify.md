---
title: "Pet Food Subscriptions on Shopify With Recurpay"
description: "A pet food subscription Shopify guide with Recurpay: bag-size frequencies, flavor swaps, skips, a free-treat bot, treat boxes and the surprise box claim."
date: "2026-12-15"
author: "Team ShopifyOrNot"
category: "Subscription Guides"
tags: ["Recurpay", "Subscriptions", "Pet Food", "Shopify Apps"]
keywords: ["pet food subscription shopify", "recurpay pet subscriptions", "dog food subscription", "pet treat subscription box"]
readingTime: "7 min read"
cover:
    url: "/blog/pet-food-subscriptions-shopify.webp"
    alt: "Poster-style cover for Pet Food Subscriptions on Shopify With Recurpay"
---

A pet food subscription on Shopify lives or dies on timing. A large dog finishes a bag faster than a small one, owners switch flavors when a pet gets picky, and nobody wants a second bag arriving while the first is half full. This guide walks through the Recurpay settings that handle those cases, and separates what Recurpay’s help center documents from what its pet industry page claims.

We’re a Shopify agency, and we don’t build Recurpay or have any tie to its developer. This guide is an independent walkthrough based on [Recurpay’s public help center](https://help.recurpay.com/en/), not on paid placement.

**Checked against the Recurpay help center on December 15, 2026.** New to the app? Start with [Recurpay Review: Shopify Subscription App Pricing and Fit](/blog/recurpay-review).

## Sam’s situation

Sam Okafor runs Trailside Pet Co., a US store selling dry dog food in three bag sizes and two flavors, plus treats and chew toys. His repeat customers reorder on wildly different schedules, and some email him to delay an order because the last bag isn’t finished. He wants subscriptions that fit each dog, let owners change flavor without cancelling, and reward people who stay. He’d also like a monthly treat box.

## What Recurpay says works for pet brands

Recurpay’s [pet brands page](https://www.recurpay.com/auto-recurring-for-pet-brands) describes three models. These are Recurpay’s marketing claims:

| Model on Recurpay’s page | What it claims | What the help center documents | Plan (per the pricing page) |
|---|---|---|---|
| Curated Subscription Boxes | Pet parents “mix the toys, treats, and clothing” they need | Build a box | Grow |
| Edit with Ease | Customers can “swap products, reschedule, or skip” | Portal swaps, skips and date changes | Launch includes the portal |
| Surprise Box | A bot can “automate the new set of products for all future renewal orders” | A swap bot that replaces a product on a set order | Grow |

Recurpay’s [pricing page](https://www.recurpay.com/pricing) lists Launch at $9 a month, Grow at $19 and Scale at $99, each with a “BFCM Special: 0% transaction fee”, so the 0% may be a promotion. The help center’s older pricing article lists different plans and transaction fees, so check the pricing page and your in-app billing screen before deciding.

## How to set up a pet food subscription on Shopify

The plan basics (install, widget, plan form) are in [Set Up Recurpay: Plans, Frequencies and Go-Live Checklist](/blog/recurpay-setup). The steps below are the pet-specific layer.

### 1. Offer several frequencies

Inside a plan, click **Add frequency** to offer more than one delivery schedule, or create a second plan for the same product ([creating a plan](https://help.recurpay.com/en/articles/12648625-how-to-create-a-subscription-plan-in-recurpay)). Recurpay shows every option on the product page so the customer picks one before checkout ([multiple frequencies](https://help.recurpay.com/en/articles/6873233-how-to-configure-multiple-subscription-frequencies-weekly-monthly-etc)).

**For Sam:** every 2 weeks, every 4 weeks and every 6 weeks, so an owner can match the bag to the dog.

### 2. Put bag sizes and flavors on variants

Plans can cover a whole product or specific variants. Only active products can be added, so a new flavor you aren’t ready to show should stay active and be removed from the Online Store channel instead.

### 3. Let owners swap flavors and change quantity

Under **Settings > Subscription policies**, choose the **Edit Subscription Item** option, and pick whether customers can choose any product or only products with subscription options ([edit items](https://help.recurpay.com/en/articles/13286943-how-to-let-customers-edit-subscription-items)). In the portal, customers click **Edit your upcoming orders**, then add, swap or change quantity and click **Confirm**. The change applies to all future renewals ([swaps](https://help.recurpay.com/en/articles/5655531-how-to-edit-or-swap-products-via-the-customer-portal)).

### 4. Let owners skip or move a delivery

Customers can skip an upcoming order from the portal; each skip is recorded in the subscription timeline ([skipping](https://help.recurpay.com/en/articles/12386480-need-a-break-how-to-skip-orders-with-ease-in-recupay)). They can also change the **Next Order Date**, and later orders shift from the new date ([next order date](https://help.recurpay.com/en/articles/13612262-how-to-change-the-next-order-date-via-the-customer-portal)), or click **Change** next to their **Subscription Frequency** ([frequency](https://help.recurpay.com/en/articles/16625283-how-to-change-your-subscription-frequency-via-the-customer-portal)).

Pause is different: the help center says it’s merchant-only, from the **Subscriptions** menu ([pauses and skips](https://help.recurpay.com/en/articles/13603854-managing-subscription-pauses-skips-and-cancellations)). More on portal rules is in [Recurpay Customer Portal: Skip, Swap, Reschedule, Cancel](/blog/recurpay-customer-portal).

**For Sam:** the “my dog hasn’t finished the bag” emails become a date change the owner makes in the portal.

### 5. Add a free treat for loyal subscribers

Recurpay bots follow “If–Then” rules and live under **Settings > Recurpay Bots** ([bots](https://help.recurpay.com/en/articles/12679709-what-is-recurpay-bot-and-how-it-can-be-used)). For a reward, set a condition such as **Subscribed Product**, **Subscription Tags** or **Subscription amount**, choose **Add a free product** under **Then**, and click **Apply** ([free product](https://help.recurpay.com/en/articles/12679945-how-to-add-a-free-product-for-loyal-subscribers-using-recurpay-bot)). The article suggests lightweight or sample-size items to keep fulfillment costs down. The full bot walkthrough is in [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots).

### 6. Move a subscriber to a new product after a set order

The [product trials article](https://help.recurpay.com/en/articles/6610136-offer-product-trials-via-swapping-products) sets a bot with the condition **Subscribed Product**, then picks a new product and the order on which it replaces the old one; its example is **On 2nd**. Recurpay charges the new product’s price automatically.

**For Sam:** a trial-size bag of his new flavor swaps to the full bag on the 2nd order. The same action could, in principle, move a puppy formula to an adult formula after more orders, but the help center only shows the 2nd-order example, so test it before relying on it.

### 7. Build a treat and toy box

Build a box lets shoppers pick items up to a box limit, choose a delivery interval and check out, then swap items later in the portal ([what customers see](https://help.recurpay.com/en/articles/13223915-how-customers-see-build-a-box-on-your-store)). It’s on Grow. Setup is covered in [Build-a-Box Subscriptions on Shopify With Recurpay](/blog/recurpay-build-a-box).

### 8. Be careful with the “surprise box” idea

Recurpay’s pet page says a bot can rotate products for a monthly surprise box. The help center’s documented bot actions are a discount, a shipping override, a frequency change and a free product, plus the product swap on a set order shown above. It doesn’t show a month-by-month rotation. Ask Recurpay how they’d build one before you promise it to customers.

### 9. Upsell treats to food subscribers

Under **Settings > Revenue Boosters > Upsell existing subscribers**, pair a **Trigger Product** with an **Upsell Product** and set the policy to **Active**; the add-on then appears in the portal ([upsells](https://help.recurpay.com/en/articles/12566692-how-to-configure-products-for-upsell-on-customer-account)).

**For Sam:** dry food triggers a recommendation for his training treats.

### 10. Set the out-of-stock rule

Under **Settings > Subscription Policies > Product Inventory Policy**, choose to keep charging renewals when stock hits zero, or deny selling, which pauses the renewal and retries after you restock ([inventory policies](https://help.recurpay.com/en/articles/13341044-how-to-manage-inventory-policies-for-subscription-products)).

## Mistakes to avoid

- **Offering one frequency for every bag size.** Owners of large and small dogs need different gaps; add frequencies instead.
- **Promising customers a pause button.** The portal offers skip and cancel; pause is merchant-only.
- **Exposing the whole catalog to swaps.** If **Edit Subscription Item** covers all products, owners can add items you didn’t plan to sell on subscription.
- **Changing the plan to move current subscribers.** A plan’s default frequency affects new sign-ups only ([frequency](https://help.recurpay.com/en/articles/13177050-frequency-subscription-vs-plan)).
- **Advertising a surprise box before you’ve built one.** Confirm the setup with Recurpay first.

## How Sam set it up

1. He created a dry food plan on all six variants with every 2, 4 and 6 weeks, at a subscriber discount.
2. He enabled **Edit Subscription Item** for subscription products only, so owners can switch flavor or bag size.
3. On Grow, he added a bot that adds a free treat sample for subscriptions above a set amount, and a swap bot for his new flavor’s trial bag.
4. He built a treat and toy box with Build a box.
5. He set the inventory policy to deny selling for his small-batch treats.

Afterward, he checks each renewal batch in Shopify for the free treat, reviews the subscription timeline for skips and date changes, and asked Recurpay how to rotate products for a surprise box.

## FAQ

### Can customers change their pet food flavor?

Yes, once **Edit Subscription Item** is on. Customers swap a product or variant from **Edit your upcoming orders**, and it applies to future renewals.

### Can pet owners pause a subscription?

Not from the portal. Customers can skip or change the next order date; pausing is done by the merchant from the dashboard.

### Does Recurpay support surprise boxes?

Recurpay’s pet page says its bot can do this. The help center doesn’t show how, so confirm it with Recurpay.

### Which Recurpay plan does a pet store need?

The pricing page lists the self-serve portal and prepaid plans on Launch, and bots, upsells and Build a box on Grow.

**Related:** [Coffee Subscriptions on Shopify: A Recurpay Setup Playbook](/blog/coffee-subscriptions-shopify) · [Best Shopify Subscription Apps Compared: 7 Options](/blog/best-shopify-subscription-apps) · [Recurpay Bots: Tiered Discounts, Free Gifts, Free Shipping](/blog/recurpay-bots)

*Sam is a fictional composite, not a real client: we made him up to show how a typical US store would use these features.*
