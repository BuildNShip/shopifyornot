---
title: "Show an Estimated Delivery Date on Shopify"
description: "Show a Shopify estimated delivery date at checkout and on product pages without an app: automated or manual dates, cut-off times, and how to find an honest number."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Shipping", "Delivery Dates", "Checkout", "Product Pages"]
keywords: ["shopify estimated delivery date", "shopify delivery date at checkout", "shopify fulfillment time", "estimated delivery on shopify product page"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-estimated-delivery-date.webp"
    alt: "Poster reading “When will it arrive?” beside a checklist: order – Monday; pack – 1 day; ship – 3 days; arrives – Friday"
---

To show a Shopify estimated delivery date at checkout, go to **Settings > Shipping and delivery > Delivery estimates**, choose **Automated** or **Manual**, set your fulfillment time and click **Save**. No app needed.

Those dates mostly appear at checkout and afterward, not on your product pages. For product pages, add a line of text that says when you ship and how long delivery takes. This guide covers both, and how to work out a number you can keep.

**Steps checked against Shopify’s Help Center on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana sells coffee online. Her shipping rate was called “Fast shipping (2 days)”. Two days was how long she took to pack. The carrier needed another three or four.

So an order placed on Friday afternoon could arrive a week later, while the customer had been watching the door since Sunday. Nothing had gone wrong. The store had only told them half of the wait.

## Delivery time is two waits added together

- **Fulfillment time:** from the order being placed to you [handing the parcel to the carrier](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/understanding-fulfillment-time). It covers picking, packing and printing the label.
- **Transit time:** from the carrier’s first day to the customer’s door.

## Automated or manual dates?

| | Automated | Manual |
| --- | --- | --- |
| **Shows** | One predicted date, such as “Estimated delivery Mon, Jun 30” | A range of dates |
| **Based on** | Your fulfillment history | Your fulfillment time plus the rate’s transit time |
| **Plan** | Basic and up | All plans |
| **Works with** | Orders within eligible countries, including the US, Canada, Australia, New Zealand, the UK and much of Europe | Supported rate types in a shorter list of countries |
| **Also needs** | At least one domestic order fulfilled | Stock above 0, and a transit time on the rate |

Start with **Automated** if you’re eligible. When it can’t predict a date, Shopify [falls back to a manual one](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview), as long as the rate has a transit time.

India isn’t on either list. If you ship from there, or anywhere else that isn’t covered, use the product page text below.

## Set up the Shopify estimated delivery date at checkout

1. Go to **Settings > Shipping and delivery > Delivery estimates**.
2. Select **Automated** or **Manual**.
3. Under **Fulfillment time**, choose same business day, next business day, 2 business days or **Custom**. Custom goes up to 40 business days or 8 weeks.
4. Click **Save**.

Then add a transit time to your flat rates:

1. In **Settings > Shipping and delivery**, open your shipping profile.
2. Click the menu next to the rate, then **Edit shipping option**.
3. Choose a transit time. In the US, **Standard** is 3 to 4 business days and **Economy** is 5 to 8.
4. Click **Done**, then **Save**.

Use the ready-made choices. Rates with your own custom wording [don’t show calculated dates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/transit-time).

Finally, take times like “2 days” out of your rate names. They can contradict the date beside them.

### If no date shows

- The product is out of stock, or it’s digital, a subscription or an app’s pre-order. Automated dates skip all of these.
- The order ships to another region, such as from the US to Canada.
- The rate comes from a third-party app, which [manual dates don’t support](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/manual-delivery-dates).
- One rate in the list isn’t eligible. With manual dates, that hides the dates on the others too.
- The date is missing only from your order confirmation. If you’ve edited that email’s code, you need to add the snippet from Shopify’s guide.

## How weekends and the noon cut-off work

With manual dates, Shopify’s business day ends at **12 pm** where you ship from. Weekends and holidays don’t count toward your fulfillment time.

Here’s a store with a 2-business-day fulfillment time and 3 to 4 days in transit. An order comes in on Thursday at 3 pm:

| Day | What happens |
| --- | --- |
| Thursday | After noon, so it doesn’t count |
| Friday | Fulfillment day 1 |
| Saturday, Sunday | Don’t count |
| Monday | Fulfillment day 2, parcel handed over |
| Tuesday to Friday | Transit days 1 to 4 |
| **Estimate** | **The next Thursday or Friday** |

We worked this out by hand, following Shopify’s published example. Check what your own checkout shows.

## Find your real number in the last 30 orders

Don’t guess your fulfillment time. Measure it.

1. In **Orders**, export your recent orders and open the file in a spreadsheet.
2. Keep one row per order for 30 shipped orders. The export has [a **Created at** and a **Fulfilled at** column](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders).
3. If **Created at** is in column B and **Fulfilled at** is in column C, put this in a new column:

```text
=NETWORKDAYS(DATEVALUE(LEFT(B2,10)),DATEVALUE(LEFT(C2,10)))-1
```

4. Sort the results from low to high and read the 27th.

Nine in ten orders shipped within that many business days. Use it, not the average, which hides the customers who waited longest.

The formula counts Monday to Friday and doesn’t know about holidays. If you mark orders fulfilled when you print the label, add the days before the carrier collects.

For transit, open the tracking on the same 30 orders and note the days from pickup to delivery.

## Put the date on the product page

Shopify doesn’t show regular delivery dates on every product page. Eligible US stores with [Shop Promise](https://help.shopify.com/en/manual/fulfillment/setup/shop-promise) can get a badge, but only on products that qualify.

Plain text works everywhere:

> Orders placed by 12 pm ET ship within 2 business days, Monday to Friday. US delivery takes another 3–4 business days.

If every product ships at the same speed, add that as a text block in the theme editor. If some take longer, use a metafield:

1. Open any product and go to **Metafields > Add definition**.
2. Name it “Ships in” and choose **Single line text**. Click **Save**.
3. Fill it in on the slower products, such as “Roasted to order. Ships within 5 business days.”
4. In the theme editor, open your product page and add a text block.
5. Click the **Connect dynamic source** icon on the text setting and pick **Ships in**.
6. Click **Save**, then check one product with a value and one without.

To show a default when the field is empty, use a **Custom Liquid** section on the product template instead:

```liquid
{% comment %} Shows the product's own shipping line, or a default. {% endcomment %}
{% assign ships_in = product.metafields.custom.ships_in.value %}
{% if ships_in != blank %}
  <p>{{ ships_in }}</p>
{% else %}
  <p>Ships within 2 business days, Monday to Friday.</p>
{% endif %}
```

Check that your metafield’s namespace and key are `custom.ships_in`. We haven’t run this on a live store, so try it on a copy of your theme with one product first.

### Be careful with “Order in the next 2 hours”

It’s tempting to have Liquid work out the time left before your cut-off. But Shopify says the [time in Liquid](https://shopify.dev/docs/api/liquid/filters/date) is the moment the page was last rendered, which may not be when the shopper opens it. A saved copy could promise “today” after the van has left.

A fixed sentence with the time and time zone avoids that. For a live countdown, ask a developer for one that runs in the shopper’s browser and uses your store’s time zone.

## Holidays, pre-orders and late parcels

- **Holidays:** raise your fulfillment time before the rush, and add a last order date to the product page. Remember to change both back.
- **Pre-orders:** give the ship date in the product description, not a delivery promise. See [pre-order ship dates](/blog/shopify-preorder-shipping-mixed-cart).
- **Late orders:** write before the customer does. Our [“Where is my order?” guide](/blog/shopify-where-is-my-order-emails) has a reply you can adapt.

In the US, the [FTC’s mail and internet order rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) says you need a reasonable basis for any shipping time you state. If you state none, you should reasonably expect to ship within 30 days. If you can’t ship in time, you have to offer the choice of waiting or cancelling for a prompt refund. The guide lists the details and exceptions.

## How Dana handles it now

Dana measured 30 orders. She’d been telling people “2 days”, but nine in ten left within 2 business days and then spent 3 or 4 in the mail. She renamed the rate “Standard shipping”, set its transit time and turned on automated dates.

Her product pages now say “Ships within 2 business days, then 3–4 days in the mail”. Decaf, which she roasts once a week, has its own line. She repeats the 30-order check before the holidays.

## FAQ

### Can Shopify show delivery dates without an app?

Yes. Turn on **Automated** or **Manual** under **Delivery estimates** for checkout dates. For product pages, use a text block or a metafield.

### Why isn’t my Shopify estimated delivery date showing at checkout?

Check stock, the country you ship from and to, and whether the rate has a transit time. With manual dates, one ineligible rate hides the dates on all of them.

### Is fulfillment time the same as shipping time?

No. Fulfillment time ends when the carrier has the parcel, and transit time starts there. Customers care about the total.

### Are Shopify’s delivery dates guaranteed?

No. Shopify calls them estimates based on your history. If an order is late, it’s your store that has to put it right with the customer.

**Related:** [Cut “Where Is My Order?” Emails on Shopify](/blog/shopify-where-is-my-order-emails) · [Pre-Order Ship Dates, Mixed Carts and Delays](/blog/shopify-preorder-shipping-mixed-cart) · [How to Choose a Free-Shipping Threshold for Shopify](/blog/shopify-free-shipping-threshold)
