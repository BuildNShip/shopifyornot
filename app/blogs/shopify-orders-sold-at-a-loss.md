---
title: "Find Shopify Orders You Sold at a Loss"
description: "Are some Shopify orders losing money? Find them after a sale with Shopify’s profit report or a spreadsheet, spot the pattern behind each, and set an alert."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Profit", "Reports", "Discounts", "Shopify Flow"]
keywords: ["shopify orders losing money", "shopify profit by order", "profit margin by order shopify", "shopify order profit spreadsheet"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-orders-sold-at-a-loss.webp"
    alt: "Poster reading “Find orders sold at a loss” beside a checklist: 2 bags – +$25.08; grinder – -$8.46; stacked code – -$5.02; free mug – -$1.86"
---

To find Shopify orders losing money, open **Analytics > Reports** and run **Profit margin by order** for the days of your sale. It counts what customers paid, product costs and shipping costs. It doesn’t list card fees or packaging, so for the close calls, use the spreadsheet below.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield ran a four-day sale at Ridgeline Roasters: 20% off most things, 25% off grinders and free shipping. Orders doubled. When she paid her carrier and coffee supplier, there was less left than after a normal week.

Nothing in her sales total explained it. She needed to look at single orders.

## Start with Shopify’s profit report

1. Go to **Analytics > Reports** and search for [**Profit margin by order**](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports).
2. Set the dates to your sale.
3. Look at the lowest margins first.

Shopify’s page says this report includes product charges, shipping charges, duties and import taxes your customers paid, plus the product costs, shipping costs, duties and import taxes your store paid.

Three things can make it look better than it was:

- **Missing costs.** Shopify’s profit figures need a cost on the product when it sold.
- **Fees and packaging.** The page doesn’t mention payment fees, boxes or gifts you pack by hand.
- **Labels bought elsewhere.** Shopify’s shipping label reports leave out labels you didn’t buy in Shopify, return labels and adjustments.

### If costs are missing

Open each product, click **Cost per item** in the **Price** section, and fill it in for every variant. The bulk editor and a CSV import work too.

This won’t repair the past. Shopify [records the cost when the order is created](https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item), so for older orders you’ll need the spreadsheet.

## The sum for one order

**Order profit = items after discounts + shipping the customer paid − product cost − label and box − payment fee**

Leave out sales tax.

Here are eight orders from a sale like Dana’s. The figures are illustrative, with a payment fee of 3% plus 30 cents. Use your own rate.

| Order | Items at full price | Discount | Shipping paid | Product cost | Label and box | Fee | Profit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A: 2 bags | $48.00 | $0.00 | $6.00 | $18.00 | $9.00 | $1.92 | $25.08 |
| B: grinder, 25% off | $96.00 | $24.00 | $0.00 | $64.00 | $14.00 | $2.46 | **−$8.46** |
| C: 3 bags, 20% off plus a 10% code, far away | $72.00 | $20.16 | $0.00 | $27.00 | $28.00 | $1.86 | **−$5.02** |
| D: filters, 20% off | $12.00 | $2.40 | $0.00 | $5.00 | $8.50 | $0.59 | **−$4.49** |
| E: 1 bag, 20% off, free mug | $24.00 | $4.80 | $6.00 | $16.00 | $10.00 | $1.06 | **−$1.86** |
| F: 4 bags, 20% off | $96.00 | $19.20 | $0.00 | $36.00 | $11.00 | $2.60 | $27.20 |
| G: filters, full price | $12.00 | $0.00 | $6.00 | $5.00 | $8.50 | $0.84 | $3.66 |
| H: dripper and 2 bags, 20% off | $80.00 | $16.00 | $0.00 | $32.00 | $11.50 | $2.22 | $18.28 |

Together they made $54.39. Without the four losing orders it would have been $74.22, from half the work.

Order B is the surprise. It had the joint-highest full price and lost the most.

## Build the spreadsheet

You need three exports and a cost list.

1. **Orders:** on the **Orders** page, click **Export**, choose **Orders by date**, then [**Export orders**](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).
2. **Labels:** export [**Shipping labels by order**](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/order-reports) from **Analytics > Reports**. New labels can take up to 24 hours to appear.
3. **Fees:** with Shopify Payments, go to **Finance > Payouts > View transactions** and [export by date](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details). The file has **Order** and **Fee** columns. For other providers, use their own report.
4. **Costs:** a list of SKUs and what each one costs you.

Make four tabs with these columns:

| Tab | Columns |
| --- | --- |
| **Lines** | A Name · B Subtotal · C Shipping · D Refunded Amount · E Lineitem quantity · F Lineitem SKU |
| **Costs** | A SKU · B Cost |
| **Labels** | A Order number · B Cost |
| **Fees** | A Order · B Fee |

In **Lines**, put the product cost in G2 and copy it down:

```
=E2*XLOOKUP(F2,Costs!A:A,Costs!B:B)
```

If it shows an error, that SKU has no cost. Fix it before you go on.

Put the order’s profit in H2 and copy it down. The 0.80 is your box and tape:

```
=IF(B2="","",B2+C2-SUMIF(A:A,A2,G:G)-SUMIF(Labels!A:A,A2,Labels!B:B)-SUMIF(Fees!A:A,A2,Fees!B:B)-0.8)
```

Sort column H from low to high. Do this on a copy with the values pasted in, so the formulas don’t shift.

### Four traps in the export

- **Orders with several products take several rows.** Shopify leaves most order-level fields blank after the first row. That’s why the formula skips rows with no subtotal and adds up costs by order name.
- **Check one order by hand.** **Subtotal** should match the items after discounts. If yours doesn’t, find out why first.
- **Match the order names.** `#1042` and `1042` won’t match. Check all three tabs use the same format.
- **Set refunds aside.** Filter out rows with a **Refunded Amount** and look at them separately. A returned item may be back on your shelf, so its cost isn’t lost.

## Match each loss to a fix

| Pattern | In the table | Fix | Same order after the fix |
| --- | --- | --- | --- |
| Low-margin product in a store-wide sale | B | Leave it out, or cap it at 10% off | $5.51 |
| Two discounts stacked | C | Turn off **Combinations** on one | $0.57 |
| Small order with free shipping | D | Add a minimum; customer pays $6 | $1.33 |
| Free gift on a small order | E | Set a higher minimum for the gift | $5.14 without the mug |

Order C still makes only 57 cents after the fix, because the label cost $28. The second fix is to charge real shipping to far zones, or exclude expensive rates from the free shipping discount.

Some losses are fine if you chose them: a first subscription box, or a last clear-out of old stock. Write down which ones you accept, and how many.

What about the orders themselves? Send them. The customer bought at the price you showed.

## Get an alert for the next one

Shopify Flow has a template called **Get notified about large discounts on new orders**, listed on its [order created page](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-created). You can also build it:

1. In Flow, create a workflow with the **Order created** trigger.
2. Add a condition: `order.totalDiscountsSet.shopMoney.amount` is greater than or equal to 25.
3. Add **Add order tags** with `check-margin`.
4. Add **Send internal email** to yourself.
5. Turn it on and test it with one order.

Pick the number from your losing orders. Dana’s would miss order D, whose discount was only $2.40. For those, add a second workflow: `order.subtotalPriceSet.shopMoney.amount` is less than 15.

This is a prompt to look, not a profit check. Flow’s [conditions page](https://help.shopify.com/en/manual/shopify-flow/reference/conditions) doesn’t describe working out percentages or profit in a condition.

## How Dana handles it now

Dana took grinders out of store-wide sales, turned off combinations on her welcome code, and put a $40 minimum on free shipping. The mug now needs a $60 order.

On the second day of each sale, she runs **Profit margin by order** and reads the bottom ten. If they share a cause, she changes the offer while the sale is still on.

## FAQ

### Can Shopify show profit for each order?

Yes, in the **Profit margin by order** report. It relies on the cost recorded on your products, and Shopify’s page doesn’t mention payment fees.

### Does the Shopify orders export include cost per item?

Shopify’s list of export columns doesn’t have one. You need your own list of SKUs and costs to match against it.

### Why is my profit lower than Shopify’s report?

Look at payment fees, packaging, ads, labels bought outside Shopify, and products with no cost.

### Should I cancel an order that loses money?

No, not for that reason. You advertised the price. Send it, then fix the offer.

**Related:** [How Much More Must You Sell to Afford a Discount?](/blog/shopify-discount-break-even-math) · [Reading Your Shopify BFCM Discount Results](/blog/shopify-bfcm-results-discount-report) · [20% Off, Up to $50: Cap a Discount on Shopify](/blog/shopify-maximum-discount-amount-cap) · [Shopify Discount Stacking: Rules, Limits, and Margin](/blog/shopify-discount-stacking)
