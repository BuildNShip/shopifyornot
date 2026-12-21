---
title: "Customer GSTIN Showing on the Wrong Orders: B2B or B2C?"
description: "Customer GSTIN on the wrong order? It’s saved to the customer, not only the order. See how to fix B2B and B2C mix-ups before and after you file GSTR-1."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTIN", "B2B", "GSTR-1", "Troubleshooting"]
keywords: ["customer gstin on wrong order", "b2c order showing as b2b", "remove gstin from invoice", "b2b or b2c gst invoice"]
readingTime: "8 min read"
cover:
    url: "/blog/customer-gstin-wrong-orders-b2b-b2c.webp"
    alt: "Poster reading “Wrong GSTIN on an order?” beside a checklist: order 1 – with GSTIN; order 2 – no GSTIN; customer – check record; invoice – check again"
---

If you see a customer GSTIN on the wrong order, it’s usually because the number was saved to the **customer**, so it appears on their other orders too. To remove it, edit or delete the GSTIN on the customer’s record, but check first whether any of those orders have already been reported as B2B.

Here’s how it works in [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Shopify’s customer help](https://help.shopify.com/en/manual/customers/manage-customers) and GST portal and CBIC sources on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

A café owner in Chennai ordered 24 aprons and napkins from Ananya Rao’s Saanjh Cotton Co. in Bengaluru, and entered the café’s GSTIN in the cart. Two weeks later the same person bought a kurta as a birthday gift, using the same email.

When Ananya’s bookkeeper checked the month’s B2B list, the kurta was on it, under the café’s GSTIN. So was a bedsheet order from August, when it was printed again. Was that right, and could it be undone?

## Where a customer’s GSTIN can live

| Where it was entered | Where it’s kept |
| --- | --- |
| Cart page, product page, custom cart or POS | On the order, and also on the customer |
| The company field at checkout | Read from the text typed there; check the order’s **Company** line |
| Added by you in GST Pro | On the customer |

GST Pro’s [guide to collecting GSTINs](https://docs.gstproindia.com/docs/ways-to-collect-a-customer-s-gstin-60af0c3b-9fa8-4786-b829-03194331ac92) says the number is saved with the order **and** to the customer, who is then listed as a B2B customer. For one you add by hand, the [B2B customer page](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b) says the details apply to **existing orders as well as new ones**.

That explains both surprises:

- **An old invoice shows it.** GST Pro builds the invoice when you print it, using the customer’s current details.
- **A new personal order shows it.** It belongs to the same customer.

A PDF you’ve already downloaded or emailed doesn’t change.

## Is the order B2B or B2C?

A saved GSTIN tells you the buyer *has* a registration. It doesn’t tell you what this order was for.

- [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the recipient’s name, address and GSTIN when the recipient is registered.
- [Section 16(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) gives a buyer credit for goods used in their business. [Section 17(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) blocks it for personal consumption.

| Order | How to treat it |
| --- | --- |
| Bought for the business, GSTIN given | B2B |
| Bought by the same person for home | Ask them; if it’s personal, usually B2C, so confirm with your CA |
| Company name given, no GSTIN | B2C |
| Older order, GSTIN given later | Ask if it was a business purchase, then see the filing section below |

Don’t guess from the products. Ask the buyer, and keep the reply.

## Fix a customer GSTIN on the wrong order

Before you change anything, note which of the customer’s orders are business and which are personal, and whether each month has been filed.

### The number is wrong, or they never wanted it

1. In GST Pro, go to **Customers** and find the buyer. Use **Search customer name** if the list is long.
2. Click the edit action on their row.
3. Correct the number and click **Submit**, or click **Delete** to remove it.
4. Go to **Orders** and click **Print** on two of their orders. Read the **Bill to** block on each.

Deleting turns them back into a regular B2C customer. It doesn’t delete them from Shopify.

If the number was typed in the cart, it’s also saved with that order. The docs don’t say what an order prints when its own GSTIN and the customer’s record differ, so rely on what you see in step 4.

### They buy for both work and home

GST Pro’s docs don’t describe a switch to turn the GSTIN off for a single order. The clean fix is two customers:

1. Ask the buyer to use a work email for business orders and a personal one for the rest.
2. Keep the GSTIN only on the work profile.
3. **Don’t merge the two profiles** in Shopify. Orders and details would be combined again, and a merge can’t be undone.

This works for future orders only. Shopify doesn’t let you [move an order from one customer to another](https://help.shopify.com/en/manual/customers/manage-customers). If a personal order hasn’t shipped or been invoiced, one option is to cancel it and have them reorder with the personal email. If it has shipped, leave the order alone and ask your CA how to report it.

### Two businesses, one person

GST Pro’s customer form takes one GST number and one company name. A buyer with two GSTINs needs a separate email and customer for each.

### The GSTIN is in the address

If you collect it through the checkout’s company field, the buyer types it beside the company name. A saved or autofilled address can bring that text back on the next order. Check the order’s billing and shipping address in Shopify, and ask the buyer to clear it from their saved details.

## What to do about GSTR-1

GST Pro treats an order with a GSTIN as B2B in its reports. So a change to the customer can move past orders between sections if you generate an old month again.

| Status of that month | What to do |
| --- | --- |
| **Not filed** | Fix the GSTIN, print the affected orders, then generate the report again |
| **Filed as B2B, should be B2C** | Ask your CA. The invoice was reported against the buyer’s GSTIN |
| **Filed as B2C, should be B2B** | Ask your CA. See [a GST invoice after ordering](/blog/customer-wants-gst-invoice-after-order) |
| **Filed as B2B with the wrong GSTIN** | Amend it in Table 9A of a later GSTR-1 |

Once a month is filed, the portal treats the two types differently:

- **[Table 9A](https://tutorial.gst.gov.in/contextualhelp/GSTR1IFF/AMENDED_B2B_INVOICES_-_SUMMARY.htm)** amends B2B invoices one at a time.
- **[Table 10](https://tutorial.gst.gov.in/contextualhelp/Einv/B2CSA.htm)** amends small B2C sales, which are totals. The page says the complete details can be amended only once.
- **[GSTR-1A](https://tutorial.gst.gov.in/userguide/returns/FAQs_Creation_of_Outward_Supplies_Return_in_GSTR-1A.htm)** can’t change a recipient’s GSTIN.

We didn’t find an official page that describes switching a filed invoice straight from B2B to B2C, or back. That’s why it needs your CA. The last date is November 30 after the financial year, or the day you file the annual return if that’s earlier, under [section 37(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html). See [fixing a mistake in GSTR-1](/blog/amend-gstr-1-gstr-1a).

Keep a copy of every report you file from, because a fresh one may not match it.

### If you use e-invoicing

Changing the customer doesn’t change an e-invoice that’s already registered. You can [cancel it within 24 hours](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1). After that, GST Pro’s docs say to issue a credit note.

If **Automatically generate e-invoices** is on, a personal order carrying a GSTIN could be registered before anyone notices. Check repeat B2B buyers’ new orders the same day.

## Stop it happening again

- **Label the field clearly.** For example: “Buying for your business? Add your GSTIN. Leave blank for personal orders.” If a buyer’s GSTIN is already saved, a blank field may not be enough, so use separate emails.
- **Verify the number.** GST Pro can check it on the cart page, on the Business plan and above. Numbers you add by hand aren’t checked, so [verify the GSTIN](/blog/verify-gstin-online) first.

## How Ananya handles it now

November wasn’t filed yet. The buyer confirmed that the kurta was a gift and the August bedsheets were for home. August had been filed as B2C, which was correct, so she left it and didn’t send a new copy.

The kurta had already shipped, so her CA moved it to the B2C figures while preparing the return. The buyer now shops with a personal email, and the café’s GSTIN stays on the work profile. On the 5th of each month, her bookkeeper reads through the B2B list and asks about anything that looks like a personal order.

## FAQ

### Why does an old invoice now show the customer’s GSTIN?

The number was added to the customer after that order. GST Pro applies it to existing orders too, so a reprint shows it. The copy you sent earlier hasn’t changed.

### How do I remove a GSTIN from a customer?

In GST Pro, go to **Customers**, click the edit action on their row and click **Delete**. Then print one of their orders to check.

### Can I change a B2B invoice to B2C after filing GSTR-1?

There’s no simple switch that we could find on the portal. Ask your CA, and act before the November 30 limit.

### Does a company name alone make an order B2B?

No. Without a GSTIN, it’s reported as a sale to an unregistered buyer.

**Related:** [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [Customer Wants a GST Invoice After Ordering?](/blog/customer-wants-gst-invoice-after-order) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a) · [How to Verify a GSTIN Before a B2B Sale](/blog/verify-gstin-online)
