---
title: "Customer Phone Numbers Missing a Country Code on Shopify"
description: "Shopify phone number country code missing? See why WhatsApp and SMS reach the wrong number, where Shopify keeps each phone and how to fix old numbers in bulk."
date: "2026-12-22"
author: "Team ShopifyOrNot"
category: "Store Playbooks"
tags: ["Customers", "WhatsApp", "Cash on Delivery", "Shopify Flow", "Store Setup"]
keywords: ["shopify phone number country code", "shopify customer phone format", "whatsapp number without country code", "bulk update customer phone shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-phone-number-country-code.webp"
    alt: "Poster reading “+91 or wrong number” beside a checklist: +91 98765 43210 – right; 9876543210 – ok in India; 919876543210 – 91 twice; 09876543210 – wrong"
---

When a customer’s Shopify phone number has no country code, a WhatsApp or SMS tool has to guess it, and the guess is sometimes wrong. Fix it by storing every number in full international format, a plus sign, the country code, then the number (+91 98765 43210), and by checking which phone field your messaging app reads.

Most numbers survive the guess. A stray 0 in front or a 91 without the plus doesn’t, and you may only notice when a cash on delivery order comes back.

We’re a Shopify agency, and we don’t build Wavy. Where this guide mentions it, it’s an independent walkthrough based on [Wavy’s public documentation](https://wavy.rldocs.com/).

**Steps checked against the Shopify Help Center, Meta’s WhatsApp Cloud API docs and the Wavy docs on December 22, 2026.**

## A Pune planter shop’s missing confirmations

*Tanvi is a fictional composite, not a real client: we invented her to show a problem many Indian Shopify stores run into.*

Tanvi sells terracotta planters from Pune, and most of her orders are cash on delivery. She sends a WhatsApp message asking buyers to confirm before she packs. A few customers each week never got it. When she looked at their orders, the phone numbers were stored as 09876543210, 919876543210 or with a space in odd places. Some came from an old spreadsheet she imported when she moved to Shopify.

## Why a number without a country code reaches the wrong person

Meta’s [phone number formats guide](https://developers.facebook.com/docs/whatsapp/cloud-api/reference/phone-numbers) for the WhatsApp Cloud API says it strongly recommends sending both the plus sign and the country calling code. When the plus is missing, WhatsApp adds the sender’s own country code to the front. Meta’s own example is a US number sent by an India-based business, which ends up as a likely wrong +91 number.

Here’s what that rule does to the numbers Tanvi found, sent from her Indian business number exactly as stored:

| Stored on the order | What WhatsApp reads | Result |
| --- | --- | --- |
| +91 98765 43210 | +919876543210 | Right |
| 9876543210 | +919876543210 | Right, only because shop and buyer are both in India |
| 919876543210 | +91919876543210 | Wrong: the 91 is added twice |
| 09876543210 | +9109876543210 | Wrong: the leading 0 stays in |
| 415 555 0123 (a US buyer) | +914155550123 | Wrong country |

WhatsApp’s [international format help](https://faq.whatsapp.com/1294841057948784) gives the same rule from the other side: a plus sign, the country code, then the number, with leading zeros removed.

Your app may not send the number exactly as stored. Wavy, for example, says in its [sending rules](https://wavy.rldocs.com/docs/when-wavy-sends-messages-5a3ad6ba-cfbc-4187-b203-4b8ceb9bf024) that a number without a country code gets the code of the address’s country. That helps a 10-digit Indian number with an Indian address. It can’t fix a number that’s wrong in other ways, so clean data is still the real fix.

## Where Shopify keeps phone numbers

An order can carry more than one phone number, and apps don’t all read the same one. These are the places to check:

| Where | What it is | How to change it |
| --- | --- | --- |
| Customer profile | The customer’s own phone | Customer page > **Manage** > **Edit contact information** |
| Default address | A phone saved with the customer’s address | Customer page, address section |
| Order contact details | The phone used as contact on that order | Order page > **Edit contact details** |
| Shipping address | The phone typed in the delivery form at checkout | Order page, shipping address |
| Billing address | The phone on the billing address | Can’t be edited after the order |

Shopify’s guide to [editing customer details on an order](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details) says you can change an order’s phone without touching the customer profile, or update both at once. Deselect **Update customer profile** if you only want to fix that order. The same page says the billing address can’t be edited after the order is placed.

Wavy reads the shipping address phone first, then the customer’s phone, the order’s phone and the billing address phone. If your app works the same way, fixing the customer profile alone won’t change what it sends for an order that already exists.

## Make checkout collect a number

Start with new orders. In **Settings > Checkout**, Shopify’s [checkout form options](https://help.shopify.com/en/manual/checkout-settings/checkout-form-options) give you two settings:

- **Customer contact method:** **Phone number or email**, or **Email** only.
- **Shipping address phone number:** **Don’t include**, **Optional** or **Required**.

You can’t require both email and phone as the contact method. To get a phone number on every order, set **Shipping address phone number** to **Required**. Shopify suggests this when your payment provider or courier needs a phone, which is usually true for cash on delivery.

The Help Center doesn’t document how checkout formats the number it saves, so check a few new orders after you change the setting.

## Fix the Shopify phone number country code on old customers

1. Go to **Customers** and click **Export**. Choose all customers and a CSV file.
2. Open the file in Google Sheets. Format the **Phone** and **Default Address Phone** columns as plain text first, so the plus sign isn’t stripped.
3. Add a helper column and paste the formula below, pointing it at the phone cell.
4. Replace the old phone values with the results. Fix every row marked CHECK by hand.
5. Make a test file with three rows and import it from **Customers** > **Import**, with **Overwrite existing customers that have the same email or phone** ticked.
6. Open those three profiles and check the numbers. Then import the rest.

Shopify’s [import and export guide](https://help.shopify.com/en/manual/customers/import-export-customers) warns that overwriting replaces all of a customer’s data, including tags. So import full rows from your export, not a file with only names and phones. Our [customer CSV import guide](/blog/shopify-import-customers-csv) covers the other columns.

This formula is for an Indian store. It changes 10-digit numbers, 11-digit numbers starting with 0 and 12-digit numbers starting with 91 into +91 format, keeps numbers that already start with a plus, and marks anything else CHECK:

```
=LET(
  raw, TRIM(TO_TEXT(A2)),
  digits, REGEXREPLACE(raw, "[^0-9]", ""),
  IF(raw = "", "",
  IF(LEFT(raw, 1) = "+", "+" & digits,
  IF(AND(LEN(digits) = 12, LEFT(digits, 2) = "91"), "+" & digits,
  IF(AND(LEN(digits) = 11, LEFT(digits, 1) = "0"), "+91" & RIGHT(digits, 10),
  IF(LEN(digits) = 10, "+91" & digits,
  "CHECK"))))))
```

A 10-digit number from a foreign customer would wrongly get +91, so filter by the **Default Address Country Code** column and leave non-Indian rows out. We checked this logic on sample numbers, not on a live store: run it on a copy of your export first.

For a handful of customers, edit them one by one instead. Shopify’s [customer management page](https://help.shopify.com/en/manual/customers/manage-customers) lists phone in the bulk editor, but the import guide says phone needs an individual edit or a CSV. Check what your admin shows.

## Flag bad numbers on new orders with Flow

You can catch numbers without a plus sign before you pack. In Shopify Flow:

1. Choose the **Order created** trigger.
2. Add a condition: **Order / Shipping address / Phone** **Does not start with** `+`.
3. On the true branch, add **Add order tags** with the tag `check-phone`.
4. Turn on the workflow.

**Does not start with** is one of Flow’s [condition operators](https://help.shopify.com/en/manual/shopify-flow/reference/conditions). Filter orders by `check-phone` each morning and fix the shipping phone before your confirmation goes out, or call the customer. Test the workflow on one order first. To tag orders that already exist, see [Run a Shopify Flow on Past Orders](/blog/shopify-flow-past-orders).

## FAQ

### Should I store Indian numbers with +91 or 0?

With +91 and no leading 0. WhatsApp’s format help says to remove leading zeros after the country code.

### Will fixing the customer profile update their old orders?

The Help Center doesn’t say it does. Edit the order’s contact details or shipping address for orders still to be shipped.

Tanvi now has **Shipping address phone number** set to **Required**, a cleaned customer list and a `check-phone` tag to look at before packing.

**Related:** [Confirm COD Orders on WhatsApp in Shopify](/blog/shopify-whatsapp-cod-confirmation) · [Wavy WhatsApp Messages Not Sending? Fixes](/blog/wavy-messages-not-sending) · [Import Customers to Shopify With a CSV, Without Mistakes](/blog/shopify-import-customers-csv)
