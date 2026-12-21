---
title: "How to Raise Prices on Shopify Without Losing Regulars"
description: "Raise prices on Shopify with a plan: work out how many orders you can afford to lose, choose the products, warn regulars, then change prices everywhere."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Pricing", "Margin", "Store Playbook", "Email Templates", "Bulk Edit"]
keywords: ["raise prices on shopify", "shopify price increase", "price increase email to customers", "shopify bulk edit prices"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-raise-prices-without-losing-customers.webp"
    alt: "Poster reading “Raise prices, keep regulars” beside a checklist: two weeks out – tell regulars; Mar 1 – $18 to $19.50; subscribers – check them; quotes – honor them"
---

To raise prices on Shopify without losing regulars, raise only the products that need it, tell your repeat customers before it happens, and change every place the old price is stored. First work out how many orders you could lose and still earn the same. That number tells you how big a risk you’re taking.

**Steps checked against Shopify’s Help Center and developer docs on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s house blend sells for $18 a bag at Ridgeline Roasters. Her new green coffee contract takes the cost of a bag, all in, from $9 to $10.50.

She sells about 400 bags a month, mostly to the same people. Her fear was that regulars would notice, feel tricked and leave.

## How many orders can you afford to lose?

There’s a simple formula. Use your margin **after** the cost increase, and write both numbers as a share of today’s price:

**Orders you can lose = increase ÷ (margin + increase)**

| Margin now | Raise 5% | Raise 8% | Raise 10% | Raise 15% |
| --- | --- | --- | --- | --- |
| 30% | 14.3% | 21.1% | 25.0% | 33.3% |
| 40% | 11.1% | 16.7% | 20.0% | 27.3% |
| 50% | 9.1% | 13.8% | 16.7% | 23.1% |
| 60% | 7.7% | 11.8% | 14.3% | 20.0% |
| 70% | 6.7% | 10.3% | 12.5% | 17.6% |

Lose fewer orders than this and you earn more than if you’d left the price alone. The thinner your margin, the more a small increase helps.

Here’s Dana’s bag:

| | Keep $18 | Raise to $19.50 |
| --- | --- | --- |
| Cost per bag | $10.50 | $10.50 |
| Profit per bag | $7.50 | $9.00 |
| Bags for the same $3,000 a month | 400 | 334 |

She could lose 66 bags a month, about 1 in 6, before she’s worse off.

The formula covers one product at a time. It doesn’t count the other things a lost customer would have bought, so treat it as a limit, not a target.

## Choose which products to raise

List your top 20 products by units sold and sort them:

| Product | What to do |
| --- | --- |
| Cost went up, sells steadily | Raise it by at least the cost increase |
| Cost went up, regulars buy it every month | Raise it, but tell them first |
| Cost didn’t change | Leave it. It gives people somewhere to go |
| Shoppers compare it with other stores | Check their delivered price first |
| Multipacks and bundles | Recheck: the pack should still save money |

### Other ways to cover the cost

- **Raise your free shipping minimum** instead of the price. Test it against your own orders with our [threshold guide](/blog/shopify-free-shipping-threshold).
- **Cut back on discounts.** If every order carries 15% off, going to 10% may bring in more than a price rise.
- **Change the pack size, but only openly.** If a 12 oz bag becomes 10 oz, update the title, photos, label and shipping weight, and tell regulars.

## Tell regulars before you raise prices

Email people who’ve bought the product, about two weeks ahead. Keep it short: what changes, when, why, and what stays the same.

> **Subject:** Our house blend goes to $19.50 on March 1
>
> Hi [first name],
>
> On March 1, our house blend goes from $18 to $19.50 a bag. The green coffee we buy for it now costs us more, and we’d rather raise the price than change the beans.
>
> Everything else stays the same: same recipe, same 12 oz, same free shipping over $50. Our espresso and decaf prices aren’t changing.
>
> You can still order at $18 until the end of February 28.
>
> Thanks for drinking our coffee,
> Dana

Only give a reason that’s true.

**A reply for someone who’s unhappy**

> Hi [name], I understand. The increase covers what the beans now cost us. If you’d like to stay closer to $18, our [product] is [price], and [larger size] works out at [price] per ounce.

Expect some people to stock up, so check you have enough before you send it.

## Raise prices on Shopify in bulk

**Before you start,** export your products and keep the file. It’s your record of the old prices.

**For a few dozen products, use the [bulk editor](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-editing):**

1. Go to **Products**, tick the products and click **Bulk edit**.
2. Click **Columns** and show the price, compare-at price and cost columns.
3. Type each new price. Variants have their own rows.
4. Update the cost per item while you’re there, so your profit reports use the new one.
5. Click **Save**.

The help page doesn’t describe a “raise by 8%” option, so work out percentages in a spreadsheet.

**For a whole catalog, use a CSV:**

1. Export, and make a working copy.
2. Fill the **Price** column with your new numbers, without the currency symbol. A formula such as `=ROUNDUP(B2*1.08,0)-0.01` gives prices ending in .99. Paste the results back as values.
3. Keep the handle, title and option columns. Shopify’s [CSV guide](https://help.shopify.com/en/manual/products/import-export/using-csv) warns that leaving out the option columns can delete existing variants, and that a blank cell overwrites what’s in your store.
4. Import three products first, with **Overwrite products with matching handles** ticked. Check them, then import the rest.

## Where the old price hides

| Place | What to check |
| --- | --- |
| **Compare-at prices** | An old $20 beside a new $19.50 looks like a sale. [Clear it](/blog/shopify-compare-at-price-guide) |
| **Wholesale and market catalogs** | A percentage works from the base price. A [fixed price overrides it](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs), so edit those by hand |
| **Open draft orders** | With [prices locked](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft), a quote keeps the old price. Honor it, or send a new one |
| **Subscriptions** | See below |
| **Fixed discounts and minimums** | Offers and minimums you built around $18 a bag |
| **Ads and product feeds** | Confirm the new price has reached them |
| **Words and pictures** | Banners, FAQs, scheduled emails and menus that say $18 |

**Open carts:** we found no Shopify help page that says what a shopper sees if the price changes while an item is in their cart. Add one before the change and look again after.

## Subscribers may stay on the old price

Don’t expect a new product price to reach people who already subscribe. Shopify’s developer docs say the price on a subscription contract [doesn’t update automatically](https://shopify.dev/docs/apps/build/purchase-options/subscriptions/contracts). Its page for the Shopify Subscriptions app also treats [the contract’s price](https://help.shopify.com/en/manual/products/purchase-options/subscriptions/shopify-subscriptions/manage-subscriptions/manage-contracts) as separate from the current one-time price.

You have two choices:

- **Leave subscribers where they are.** Work out what it costs first: 60 subscribers at $1.50 is $90 a month.
- **Move them.** Ask your subscription app how to change prices on existing contracts. That page covers changing a contract’s discount and doesn’t describe a price increase or a bulk price change. Tell subscribers well ahead and make canceling easy. Ask a lawyer what notice your terms and your state require. After the change, open one contract to see which price will be charged next.

## Check the result after a month

Compare the four weeks before the change with weeks three to six after it. The first two are distorted by people who stocked up.

1. Units of the raised products, against your break-even number.
2. Gross profit on those products.
3. Repeat orders from people who bought them before.

## How Dana handles it now

Dana raised the house blend to $19.50 and left her espresso and decaf alone. She emailed past buyers on February 15, and the price changed on March 1.

Her list caught two things: a café catalog with a fixed price, and a draft order she’d quoted the week before. She honored the quote. She kept her subscribers at $18 for the rest of the year and told them so. Her limit, 334 bags, sits beside the monthly report.

## FAQ

### How much can I raise prices without losing customers?

Nobody can tell you in advance. Use the formula to see how many orders you could lose and still come out even, then decide if that loss seems likely.

### Should I announce a price increase?

Tell regulars and subscribers. New shoppers don’t need a notice, and a banner about it only draws attention.

### Can I schedule a price change on Shopify?

The bulk editor and CSV steps don’t include a date. Prepare the file, set a reminder and import it on the day.

**Related:** [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [Shopify Compare-at Price: Set It, Show It, Fix It](/blog/shopify-compare-at-price-guide) · [How to Raise Average Order Value on Shopify](/blog/shopify-average-order-value-playbook) · [Launch Price on Shopify: Start Low, Then Raise It](/blog/shopify-introductory-price-new-product)
