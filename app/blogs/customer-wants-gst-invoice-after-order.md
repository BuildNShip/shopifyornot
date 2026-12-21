---
title: "Customer Wants a GST Invoice After Ordering?"
description: "A customer wants a GST invoice after the order is placed? Verify the GSTIN, add it in GST Pro, resend the invoice, and know what to do if GSTR-1 is filed."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GSTIN", "B2B", "GSTR-1"]
keywords: ["customer wants gst invoice after order", "add gstin after order shopify", "change b2c invoice to b2b", "gst invoice with company name"]
readingTime: "7 min read"
cover:
    url: "/blog/customer-wants-gst-invoice-after-order.webp"
    alt: "Poster reading “GST invoice after order?” beside a checklist: ask – name + GSTIN; verify – GST portal; add – B2B customer; reprint – invoice"
---

When a customer wants a GST invoice after the order is placed, check their GSTIN on the GST portal, add it to the customer in your invoice app, and send the invoice again. It’s simple if you haven’t filed GSTR-1 for that month. If you have, ask your CA before you send anything, because the sale has already been reported as B2C.

Here’s how it works in [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) and GST portal and CBIC sources on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

A design studio in Pune bought 30 cotton T-shirts from Ananya Rao’s Saanjh Cotton Co. for an event. The order went through in the founder’s own name. On December 14 the studio’s accountant emailed a company name and GSTIN, and asked for “the proper GST invoice”. The order was from November 24, and Ananya’s CA had filed November’s GSTR-1 on December 10.

## Should you agree to it?

If the buyer is registered and bought for the business, the request is reasonable. [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) says a tax invoice must show the recipient’s name, address and GSTIN if they’re registered.

It also affects their money. Under [section 16(2)(aa) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html), the buyer’s input tax credit depends on you reporting the invoice and those details reaching them. **So a new PDF alone isn’t enough.** The sale also has to appear against their GSTIN in your GSTR-1.

If they want only a company name on the invoice and have no GSTIN, it stays a B2C sale.

## Customer wants a GST invoice after the order: what to do

**1. Ask for the details in writing.** You need the legal or trade name, the GSTIN and the registered address.

**2. Verify the GSTIN.** Look it up with the GST portal’s free [taxpayer search](https://services.gst.gov.in/services/searchtp). Check that the status is active and the name matches. GST Pro doesn’t check numbers you type in by hand. See [how to verify a GSTIN](/blog/verify-gstin-online).

**3. Find out whether that month’s GSTR-1 is filed.** If it is, read the next section before going on.

**4. Add the GSTIN to the customer.** Per the [GST Pro guide](https://docs.gstproindia.com/docs/add-a-b2b-customer-manually-9c90a820-dbcf-418f-8ce8-6fd8ac61a97b):

1. Go to **Customers** and click **Add B2B Customer**.
2. Search for the customer by name and select them. They must already exist in Shopify.
3. Enter the **GST number** and **Company name**.
4. Click **Submit**.

Adding a GSTIN by hand works on every GST Pro plan.

**5. Check the invoice.** In **Orders**, click **Print** on the order. The company name and GSTIN should appear under **Bill to**. Check the address as well, because adding a GSTIN doesn’t correct the address on the order.

**6. Send it again.** Use **⋮ → Preview & send** (Startup plan or above), or download the PDF and share it. The copy they already have doesn’t change, so ask them to discard it.

## What changes depending on your GSTR-1

| Where you are | What to do |
| --- | --- |
| GSTR-1 for that month not filed | Add the GSTIN, then generate the report. The order is now treated as B2B |
| GSTR-1 filed, GSTR-3B not filed | Ask your CA. GSTR-1A can’t be used to change a recipient’s GSTIN |
| Both filed | Ask your CA about amendments in a later GSTR-1 |
| After November 30 following the financial year, or after your annual return | Corrections to that year are closed |

### Why you can’t simply “convert” it on the portal

- **GSTR-1A isn’t the route.** The portal’s [GSTR-1A FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_Creation_of_Outward_Supplies_Return_in_GSTR-1A.htm) says the recipient’s GSTIN can be amended only through the GSTR-1 of a later period.
- **Table 9A (Amended B2B Invoice) amends B2B records.** The [portal’s help page](https://tutorial.gst.gov.in/contextualhelp/GSTR1IFF/AMENDED_B2B_INVOICES_-_SUMMARY.htm) describes it for invoices already reported in the B2B tables. It fits a wrong GSTIN on a B2B invoice.
- **Small B2C sales aren’t listed one by one.** They’re reported as totals in Table 7, so there’s no single invoice to amend. Those totals are corrected in [Table 10](https://tutorial.gst.gov.in/contextualhelp/Einv/B2CSA.htm).

We didn’t find an official page that sets out a direct B2C-to-B2B change. What you can ask your CA about is reducing the B2C figure through Table 10 and reporting the invoice as B2B, so the same sale isn’t taxed twice. Before they do, point out that the help page says the complete details of B2C (Others) can be amended only once. Our guide to [fixing a mistake in GSTR-1](/blog/amend-gstr-1-gstr-1a) covers the tables.

**The last date.** [Section 37(3)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) allows no correction after November 30 following the end of the financial year, or after the annual return is filed, whichever is earlier. The buyer’s own credit has a matching deadline in section 16(4). For a November 2026 sale, that’s November 30, 2027 at the latest.

## The GSTIN is saved on the customer, not the order

This is the part that surprises people. In GST Pro the GSTIN belongs to the customer, so it shows on **all** their invoices, including older ones when you reprint them.

That’s handy for a regular wholesale buyer. It needs care in these cases:

- **The person also shops for themselves.** Their personal orders will print with the company’s GSTIN too. Ask them to use a separate email, and so a separate customer, for business orders.
- **You regenerate an old report.** Reports come from the same orders and customer details as your invoices, so an earlier month may no longer match what was filed. Keep the file you filed from.
- **You typed it wrong.** Edit it under **Customers**, or click **Delete** to turn them back into a regular B2C customer. That doesn’t delete them from Shopify.

## If you use e-invoicing

Once the customer has a GSTIN, the order is a B2B sale. If your business is covered by e-invoicing, it needs an IRN, which you generate from **B2B & e-Invoicing**.

Businesses with an aggregate turnover of ₹10 crore and above can’t report documents older than 30 days, per the [GSTN advisory](https://gstcouncil.gov.in/sites/default/files/2025-01/november_2024_newsletter.pdf). So a GSTIN that arrives six weeks late may be too late for an e-invoice on the original date. If an order already has an e-invoice with the wrong GSTIN, changing the customer doesn’t update it. You can cancel it within 24 hours, or issue a credit note after that.

## A reply you can send

> Thanks for the details. We’ve checked the GSTIN and can update the invoice. Please confirm the company name and billing address below are exactly as on your GST registration. If the order is from a month we’ve already filed, our accountant will confirm the correction and when it will reach your GST records.

Don’t promise a date for their credit. It shows only after your return with the correct details is filed.

## Stop it happening next time

- **Ask before checkout.** GST Pro can [collect the GSTIN](/blog/gst-pro-collect-gstin-b2b) in the cart, on the product page, at checkout or on POS. Storefront collection needs the Business plan or above.
- **Say it on the cart page:** “Need a GST invoice? Add your company GSTIN before you order.”
- **Set a cut-off.** Tell buyers to send their GSTIN by month-end, before you file.

## How Ananya handles it now

She verified the studio’s GSTIN, then asked her CA before resending anything. Because November’s GSTR-1 was filed, her CA decided how to correct it in a later return. Ananya sent the updated invoice once that was settled and told the studio when to expect it.

She also added the GSTIN fields to her cart, with a line saying late requests are accepted until the 5th of the next month. Her bookkeeper clears those requests before the CA files.

For repeat buyers, see [customer GSTIN showing on the wrong orders](/blog/customer-gstin-wrong-orders-b2b-b2c).

## FAQ

### Can I add a GSTIN to a Shopify order after it’s placed?

Yes. In GST Pro, add it to the customer with **Add B2B Customer**, then print or send the invoice again.

### Can a B2C invoice be changed to B2B after GSTR-1 is filed?

Not with a simple edit. The portal’s guides describe amending B2B invoices and B2C totals separately, so your CA has to decide the correction, within the November 30 limit.

### Will the customer get input tax credit from the new PDF?

Not from the PDF alone. The sale also has to be reported against their GSTIN in your GSTR-1.

### Why do the customer’s old invoices show the GSTIN as well?

GST Pro saves the GSTIN on the customer, so every invoice you reprint for them carries it.

### The customer gave a company name but no GSTIN. Is it B2B?

No. Without a GSTIN it’s reported as a sale to an unregistered buyer.

**Related:** [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b) · [How to Verify a GSTIN Before a B2B Sale](/blog/verify-gstin-online) · [How to Fix a Mistake in GSTR-1 After Filing](/blog/amend-gstr-1-gstr-1a)
