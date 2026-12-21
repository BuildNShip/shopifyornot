---
title: "Test Orders and GST Invoice Numbers: Clean Up Before Launch"
description: "Delete test orders Shopify lets you remove, archive the rest, and start your GST invoice series at your first real sale, with a clean-up order that avoids gaps."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Invoice Numbers", "Test Orders", "Store Launch"]
keywords: ["delete test orders shopify", "shopify test order invoice number", "start gst invoice number from 1", "shopify order number reset"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-test-orders-gst-invoice-numbers.webp"
    alt: "Poster reading “Test orders clean up” beside a checklist: test orders – cancel; order number – doesn’t reset; GST series – first real order; gaps – note why"
---

You can delete test orders Shopify recognises as tests, but the order numbers they used don’t come back. If your tests ended at #1012, your first real sale is #1013. That’s fine for GST: you can keep the Shopify number, or start a separate invoice series so your first real order is invoice 1.

Do the clean-up before you set the invoice numbers, and do both before you launch.

For the numbering we use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against Shopify’s pages on [test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders/processing-test-order) and [deleting orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders), and GST Pro’s guide to [starting from a specific order](https://docs.gstproindia.com/docs/start-invoice-numbers-from-a-specific-order-03b6252c-704a-4aa7-9a81-e39be30ed2ac), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao is opening a second Shopify store for Saanjh Cotton Co.’s bed linen. Over two weeks, her team placed 12 test orders: some with Shopify’s test gateway, some COD, and one with a real card. Launch is on Monday. She wants invoice BL/26-27/0001 to go to her first real customer, and she doesn’t want ₹18,000 of pretend sales in her first GST report.

## Which test orders can you delete?

It depends on how the order was paid.

| How you tested | Can you delete it? | What to do |
| --- | --- | --- |
| Shopify’s **Test payment gateway** | Yes | Cancel or archive, then delete |
| **COD** or another manual method | Yes, per Shopify’s list | Cancel, then delete or archive |
| Your gateway’s own test mode | No | Cancel and archive |
| A real card or UPI payment | No | Refund, cancel and archive |
| **Draft order** marked as paid | Yes | Cancel or archive, then delete |

The third row surprises people. Shopify says orders from other gateways, **even in test mode**, don’t count as test orders and can’t be deleted. Shopify also has two pages on this, and only one lists manual payments as deletable. If the button isn’t there on a COD order, archive it.

## How to delete test orders in Shopify

1. In your Shopify admin, go to **Orders** and open the test order.
2. Click **More actions → Cancel order**. Turn off **Send a notification to the customer**, then confirm.
3. If you bought a shipping label for it, void the label.
4. Open the cancelled order, click **Delete order**, and click **Delete order** again to confirm.

An order must be cancelled or archived before you can delete it. To archive, use **More actions** and choose the archive option.

Deleting is permanent, so it suits a store that hasn’t opened. Once real invoices have gone out, archive instead. A deleted order leaves a hole in the sequence that you’ll have to explain later: see [skipped GST invoice numbers](/blog/skipped-gst-invoice-numbers).

## Can you reset the Shopify order number?

No. Shopify starts at 1001 and says you [can’t change that](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-business-settings). You can only change the prefix and suffix, under **Settings → General → Order ID format**.

It doesn’t matter for GST. [Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for a consecutive number of up to 16 characters, unique for the financial year. It doesn’t say the series must begin at 1. Two reasonable choices:

- **Keep the Shopify number** and add a prefix. The first real invoice might be BL/26-27/1013.
- **Run your own series** from 1. Follow the next section.

## Start the GST series at your first real order

GST Pro counts from the first order of the financial year. If your 12 test orders are still there, your first sale is invoice 13, not 1. To fix it, you lower the starting number.

You need a real order to point to, so do this right after your first sale, **before** you send its invoice.

1. Finish deleting test orders first, so the preview works from your final list of orders.
2. In GST Pro, go to **Settings → Invoice number & formatting** and choose **Custom invoice numbers**.
3. Under **Custom format settings**, click **Add**. Choose the financial year and enter your prefix.
4. Turn on **Start with custom number every financial year**.
5. In the **Preview** at the top, click **Select order** and choose your first real order.
6. Look at **Invoice no**. Change **First invoice number** until it shows 1. Negative numbers are allowed.
7. Pick the next order too, if there is one, and check that it shows 2. Then click **Save changes**.

For example, suppose nothing was deleted and tests ran from #1001 to #1012:

| Shopify order | With first number 1 | With first number −11 |
| --- | --- | --- |
| #1001 (test) | 1 | −11 |
| #1012 (test) | 12 | 0 |
| #1013 (first sale) | 13 | **1** |
| #1014 | 14 | 2 |

Test orders get zero or negative numbers. That’s expected. Just don’t issue invoices for them.

**Set it once.** Changing the starting number later changes every invoice in that financial year, including ones customers already have. If you’re already selling, ask your CA before you touch it.

## Keep test orders from sending invoices

A test order can trigger your real automations. Before you test:

- **Turn off automatic emails.** In GST Pro, that’s under **Automation**. Also pause any Flow that sends documents.
- **Use an address ending in `@example.com`** for the test customer, as Shopify suggests.
- **Pause apps that fulfil orders by themselves**, so nobody packs a pretend parcel.
- **Don’t generate an e-invoice or e-way bill** for a test. Those go to a government portal.

### How to place a test order in India

1. Go to **Settings → Payments**.
2. Under **Payment providers**, open the list and search for “Bogus”. Select **Test payment gateway**. It doesn’t appear until you search.
3. Click **Activate**. You have to deactivate your card provider first.
4. At checkout, use “Test payment gateway” as the name, **1** as the card number for a successful payment, any three-digit CVV and any future date.
5. Afterwards, deactivate it and turn your real provider back on.

Do this **before launch only**. While it’s on, customers can’t place live card orders. These orders are also the ones you can delete, so they make the cleanest tests.

The test gateway can’t tell you if your live account works, so place one small real order too, then refund it. Provider fees may not come back.

## Will test orders show up in GST reports?

Don’t assume they won’t. Shopify leaves test orders out of its own sales reports. GST Pro’s docs don’t mention a filter for them, so check.

What the docs do say is how cancelled orders behave:

- A cancelled unpaid order, such as COD, becomes **Voided** and gets a credit note.
- A paid one gets a credit note when you refund it.
- Both stay in the list. The sale and its credit note are separate entries.

After the clean-up, run a report for the test period in **Reports & Filing**. If test orders are still there, tell your CA which ones they are before anything is filed. For a real payment that you refunded, ask how to record it, because money did change hands.

Keep a short note: the numbers used, the dates, who placed them, and that no invoice was given to anyone. If someone asks about #1001 to #1012 in two years, that note is your answer.

## How Ananya handles it now

Seven of the 12 orders used the test gateway, and she deleted those. Four COD orders were cancelled and deleted as well. The card order couldn’t be deleted, so she refunded, cancelled and archived it.

On Monday morning the first real order came in as #1013. With only one test order left in the store, she didn’t work out the number by hand. She picked #1013 in the preview, lowered the first number until it read BL/26-27/0001, and saved. The invoice went out ten minutes later.

## FAQ

### Why can’t I delete a test order in Shopify?

It was probably paid through a gateway that isn’t Shopify’s test gateway, or it isn’t cancelled or archived yet. If **Delete order** still doesn’t show, archive it.

### Does deleting test orders reset my order numbers?

No. The next order carries on from the last number used. Shopify doesn’t let you change the starting number.

### Is it a problem if my first GST invoice isn’t number 1?

Rule 46(b) asks for consecutive numbers that are unique for the year, not for a series that begins at 1. Keep a note of why it starts where it does.

### Can I exclude test orders with a tag?

In part. GST Pro’s bulk ZIP download has a **Leave out orders tagged** option. The docs don’t describe a tag filter for GST reports.

**Related:** [How to Customize GST Invoice Numbers in GST Pro](/blog/gst-pro-invoice-numbers) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers) · [GST Pro Invoice Setup on Shopify: Tax Settings Guide](/blog/gst-pro-setup-guide-shopify) · [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report)
