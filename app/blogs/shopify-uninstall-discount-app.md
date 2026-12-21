---
title: "Uninstalling a Shopify Discount App: What Happens to Offers"
description: "Before you uninstall a Shopify discount app, see which offers stop, which codes keep working, what stays in your theme, and how to switch without a gap."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Shopify Apps", "Discounts", "Hype Discounts", "Checklist", "Store Operations"]
keywords: ["uninstall shopify discount app", "what happens when you uninstall a discount app", "switch shopify discount app", "cancel hype discounts"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-uninstall-discount-app.webp"
    alt: "Poster reading “Removing a discount app?” beside a checklist: Shopify codes – stay; app offers – stop; settings – often deleted; past orders – no change"
---

When you uninstall Shopify discount apps, plan for every offer they run to stop, along with their banners and saved settings. Discounts you made in Shopify itself stay, and codes an app added to them may stay too. Orders already placed don’t change.

So build and test the replacement first, and uninstall last. Below are what stops, a checklist and a switch-over schedule to copy.

We use Hype’s apps and Cody as worked examples. We’re a Shopify agency, and we don’t build any of them. This guide is an independent walkthrough based on the public documentation for [Hype Discounts](https://discount-docs.usehype.com/) and [Cody](https://cody.rldocs.com/), plus the uninstall pages of the other Hype apps.

**Steps checked against Shopify’s Help Center, the Hype docs and the Cody docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield was tidying Ridgeline Roasters’ app list before the new year. She wanted to drop her discount app, because she now runs one simple sale at a time.

One thing worried her. The app ran “10% off orders over $60”, and that offer was printed on 400 cards already packed in customers’ boxes. If the app went, would the card still be true?

## What stops and what stays

Shopify’s [uninstall page](https://help.shopify.com/en/manual/apps/uninstalling-apps) says features that depend on an app stop working once it’s gone, and that some data can’t be recovered. It doesn’t give one rule for discounts. What matters is who made the discount.

| Item | After you uninstall |
| --- | --- |
| Discounts and codes you made in **Discounts** | Stay. No app runs them |
| Codes an app added to your Shopify discount | Depends on the app. With Cody, [they stay and keep working](https://cody.rldocs.com/docs/uninstall-cody-a8148b70-9e16-41cb-901d-ea66e2ecf15a) |
| Offers the app itself runs: tiers, gifts, goals | Expect them to stop. The app’s own rules calculate them |
| Banners, tier tables, live sale prices | Stop. Text you typed into your theme stays |
| Campaign settings and results | Often deleted for good |
| Orders already placed | Don’t change |
| Shopify sale prices and compare-at prices | Stay, unless an app says it resets them. Ask |
| Code pasted into theme files | [Can stay](/blog/uninstall-shopify-app-leftover-code) |

**Not sure who made a discount?** Open **Discounts** in your admin and click it. For an app’s discount, Shopify [can’t give you a shareable link or QR code](https://help.shopify.com/en/manual/discounts/managing-discounts). Then look for the same name inside the app.

## What the app docs say

| App | Uninstalling deletes | To stop without losing your setup | Billing |
| --- | --- | --- | --- |
| [Hype Discounts](https://discount-docs.usehype.com/docs/cancel-uninstall-and-refunds-57865a47-744d-41a1-9d6f-bfeee937defb) | Campaigns and settings | Disable each campaign, then **Cancel subscription** on **Plan** | Uninstalling also cancels the plan |
| [Hype Bundles](https://bundle-docs.usehype.com/docs/uninstall-hype-bundles-e112721a-84dd-49ef-912e-8b56892c01ad) | Offers and settings | **Disable** each offer | Free |
| [Hype Upsell](https://upsell-docs.usehype.com/docs/uninstall-hype-upsell-30a6c82e-b6ae-497b-8719-e188efd8ebec) | Upsells and settings | **Disable** each upsell | Free |
| [Hype Cart Drawer](https://cart-docs.usehype.com/docs/uninstall-hype-cart-drawer-1ea8a060-35e7-40e9-a629-37e501593471) | Carts and settings | **Deactivate** each cart | Free |
| [Cody](https://cody.rldocs.com/docs/uninstall-cody-a8148b70-9e16-41cb-901d-ea66e2ecf15a) | Your codes stay in Shopify | Nothing to stop | Free |

Reinstalling any of the four Hype apps starts you with an empty app. Three of them are free, so disabling costs nothing and keeps your work. Uninstall those only if you’re sure.

Cody has one timing rule. Wait until no batch is still running, because it can’t finish one after it’s gone.

## Cancel or uninstall?

| You want to… | Do this |
| --- | --- |
| Pause for a season | Cancel the plan, or disable the offers |
| Try a different app | Disable first, and uninstall after two clean weeks |
| Stop paying and never return | Save your records, then uninstall |

With Hype Discounts, canceling keeps your campaigns, but access ends immediately, not at the end of the cycle. A cycle’s charge isn’t refunded. A quiet month may not need canceling at all, because [the plan has a free tier](https://discount-docs.usehype.com/docs/how-pricing-works-90dd54cb-4e94-4248-b399-3fe3bdd478df).

For any app billed through Shopify, uninstalling stops future charges, though you [might still be billed for the current cycle](https://help.shopify.com/en/manual/apps/uninstalling-apps). Charges outside Shopify don’t stop on their own. If you want a refund, ask the developer before you uninstall.

## Before you uninstall a Shopify discount app: checklist

Copy this and fill it in while the app still opens.

- [ ] List every live offer: name, rule, products, dates and who can use it.
- [ ] Screenshot each settings page, including combinations and exclusions.
- [ ] Save results you’ll want next year: orders and revenue per offer.
- [ ] Download any code lists.
- [ ] Find every promise: cards, emails, ads, welcome messages, partner posts.
- [ ] Decide on a replacement for each: Shopify discount, another app, or none.
- [ ] Ask the developer if anything in your theme needs removing by hand.
- [ ] Check for charges billed outside Shopify.

## Can Shopify replace the offer by itself?

| The app’s offer | Shopify’s own version | What you lose |
| --- | --- | --- |
| 10% off orders over $60 | [Amount off with a minimum](https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount) | Struck-through prices and banners |
| 20% off one collection | Amount off that collection | The same |
| Buy 2 get 1 free | [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y) | The free item isn’t added for the shopper |
| Three spend tiers | One discount per tier | One tidy set-up. Test which tier applies |
| Free shipping over $75 | Free shipping discount | The progress bar |
| Any 3 products at a set price | None | You’d need another app |

## Switch over without a gap

The two mistakes are a gap, when shoppers pay full price, and an overlap, when they get both offers. Pick your slowest hour. The times below are an example.

| When | Do | Check |
| --- | --- | --- |
| Five days before | Build the new offer as a private code with the same rule | A test cart shows the right total |
| Two days before | Save the app’s records and results | You can open the files |
| Tuesday 6:00 AM | Disable the old offer in the app | A private cart shows no discount |
| 6:05 AM | Turn on the new automatic discount | The same cart shows it once |
| 6:15 AM | Remove banners the app left, and add your own | Home, product and cart on a phone |
| Two weeks later | Uninstall the app | Look at the same three pages again |

Do it in that order if you’re near Shopify’s limit of 25 automatic discounts, too. App discounts count, so turning the old one off [frees the slot](/blog/shopify-25-automatic-discount-limit) the new one needs.

App changes may not be instant. Hype says its own can [take up to 10 minutes](https://discount-docs.usehype.com/docs/changes-take-a-while-to-show-c56e7dc6-5a40-45e6-bc3b-f1d32e414949) to show, so wait before you judge the first check.

### What about carts that are already full?

A shopper who filled a cart at 5:55 may come back to a different total. Before you switch, fill a test cart in one browser and leave it open. Afterward, reload it.

Look hardest at free gifts. A gift that was added to the cart can stay there at full price once nothing discounts it.

## How Dana handles it now

Her offer was simple enough for Shopify. She rebuilt it as an automatic discount: 10% off, minimum purchase $60, same products. The card in the box stayed true.

She disabled the campaign on a Tuesday morning, turned on the new discount and placed a test order. Two weeks passed with no complaints. Then she canceled the plan, which kept her campaigns saved, and uninstalled a month later.

She now adds one line to her notes for every offer: who runs it, Shopify or an app.

## FAQ

### Do discount codes still work after I uninstall the app?

Codes on a discount you made in Shopify do. Codes that belong to an app’s own campaign should be treated as ending with it. Check the app’s docs, then test one.

### Will uninstalling change past orders?

No. Uninstalling removes the app’s offers for new carts. Orders already placed keep the price the customer paid.

### Can I reinstall the app and get my campaigns back?

Don’t count on it. Shopify says previous settings might not be restored, and Hype’s docs say a reinstall starts empty.

### Should I delete the app’s discounts in Shopify by hand?

Not while the app is installed. Turn offers off inside the app. After you uninstall, look at **Discounts** and deactivate anything left over that you recognize.

**Related:** [Uninstalled a Shopify App? Find and Remove Leftover Code](/blog/uninstall-shopify-app-leftover-code) · [How to End a Shopify Sale Cleanly: A Checklist](/blog/shopify-end-sale-checklist) · [Shopify’s 25 Automatic Discount Limit: Free Up a Slot](/blog/shopify-25-automatic-discount-limit) · [Which Hype App Do You Need? A Shopify Guide](/blog/which-hype-app-do-you-need)
