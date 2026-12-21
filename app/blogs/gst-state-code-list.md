---
title: "GST State Code List, and Fixing “POS Code Is Invalid”"
description: "The full GST state code list from 01 to 38 plus 97, checked against the official portals, and how to fix “POS code is invalid” on a Shopify order’s e-invoice."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "E-Invoicing", "GST Pro"]
keywords: ["gst state code list", "pos code is invalid", "gst state code", "place of supply code", "gstin first two digits"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-state-code-list.webp"
    alt: "Poster reading “GST state code list” beside a checklist: Karnataka – 29; Maharashtra – 27; Delhi – 07; Ladakh – 38"
---

A GST state code is the two-digit number for a State or Union territory, such as 29 for Karnataka or 27 for Maharashtra. It’s the first two digits of every GSTIN, and it’s also how the place of supply is sent to the government portals. If you see “POS code is invalid”, POS means place of supply here, not point of sale: the State on the order didn’t turn into a valid code, so fix the State on the order and try again.

Below is the full GST state code list, the old codes that cause trouble, and the fix on Shopify.

**Codes checked against the [e-invoice portal’s master codes](https://einvoice1.gst.gov.in/Others/MasterCodes) and the [e-way bill system’s state code list](https://docs.ewaybillgst.gov.in/apidocs/state-code.html). Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru crossed ₹5 crore in turnover last year, so its wholesale orders now need e-invoices. A buyer in Hyderabad ordered 60 kurtas, and the e-invoice came back with a State error. The buyer’s GSTIN began with 36. The order’s address said Andhra Pradesh, whose code is 37. Which one was right, and where should she fix it?

## GST state code list

| Code | State or Union territory | Code | State or Union territory |
| --- | --- | --- | --- |
| 01 | Jammu and Kashmir | 20 | Jharkhand |
| 02 | Himachal Pradesh | 21 | Odisha |
| 03 | Punjab | 22 | Chhattisgarh |
| 04 | Chandigarh | 23 | Madhya Pradesh |
| 05 | Uttarakhand | 24 | Gujarat |
| 06 | Haryana | 26 | Dadra and Nagar Haveli and Daman and Diu |
| 07 | Delhi | 27 | Maharashtra |
| 08 | Rajasthan | 29 | Karnataka |
| 09 | Uttar Pradesh | 30 | Goa |
| 10 | Bihar | 31 | Lakshadweep |
| 11 | Sikkim | 32 | Kerala |
| 12 | Arunachal Pradesh | 33 | Tamil Nadu |
| 13 | Nagaland | 34 | Puducherry |
| 14 | Manipur | 35 | Andaman and Nicobar Islands |
| 15 | Mizoram | 36 | Telangana |
| 16 | Tripura | 37 | Andhra Pradesh |
| 17 | Meghalaya | 38 | Ladakh |
| 18 | Assam | 97 | Other Territory |
| 19 | West Bengal | | |

The portals print single digits without the zero (1, not 01). In a GSTIN, the zero is there: a Delhi number starts with 07.

### The codes that trip people up

- **25 and 26.** Daman and Diu used to be 25. After it merged with Dadra and Nagar Haveli, its taxpayers got [new GSTINs with code 26 from August 1, 2020](https://gstcouncil.gov.in/sites/default/files/2024-06/circular-168-2021-gst.pdf), and the [GST portal’s FAQ](https://tutorial.gst.gov.in/userguide/loginanddsc/First-time_login.htm) says the old numbers are marked as cancelled. The e-invoice portal’s list still shows 25 as a separate line, so don’t take that as a sign a 25 GSTIN is current.
- **28 and 37.** Andhra Pradesh is 37. Code 28 is on neither portal’s list, though it’s Andhra Pradesh’s number in the [2011 census codes](https://censusindia.gov.in/nada/index.php/catalog/42648), so older spreadsheets may still use it.
- **36 and 37.** Telangana is 36 and Andhra Pradesh is 37. Hyderabad is in Telangana.
- **01 and 38.** Ladakh has its own code, 38. It’s no longer part of 01.
- **Outside India.** This code depends on the system. The e-invoice portal’s error messages ask for 96 (Other Country), while the e-way bill list uses 99.

## Where the code shows up on an order

- **The GSTIN.** The first two digits are the State of registration.
- **Place of supply.** The State where the goods are delivered, in the usual case. It decides CGST + SGST or IGST. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).
- **The invoice.** For an unregistered buyer, [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the State name **and its code** when the taxable value is ₹50,000 or more.
- **E-invoices, e-way bills and GSTR-1.** The portals read the code, not the State’s name.

## “POS code is invalid” and related errors

These come from the e-invoice portal’s [error code list](https://einvoice1.gst.gov.in/others/geterrorcodes/INV):

| Error | Message | What to check |
| --- | --- | --- |
| 2243 | POS code is invalid | The State on the order is missing or isn’t a real code |
| 2242 | Recipient POS is incorrect for transaction type | An Indian sale was sent with the “other country” code |
| 2260 | The recipient state code is invalid | The buyer’s billing State |
| 2258 | Supplier GSTIN state code does not match | Your own address State and GSTIN |
| 2265 | Recipient GSTIN state code does not match | The buyer’s billing State and GSTIN |

For other rejections, see [GST Pro e-invoice errors](/blog/gst-pro-e-invoice-errors).

## How to fix a wrong State on a Shopify order

1. **Read the GSTIN.** Find its first two digits in the list above.
2. **Confirm it.** Look the number up on the GST portal. See [how to verify a GSTIN](/blog/verify-gstin-online).
3. **Open the order.** In Shopify, go to **Orders** and open it.
4. **Edit the shipping address.** Open the menu in the shipping address section, click **Edit shipping address**, pick the right State and save.
5. **Check the tax.** Shopify [recalculates tax for unfulfilled orders only](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details). A changed total may leave money to collect or refund.
6. **Print the invoice again** and check the State and the tax split.

**You can’t edit the billing address** on a Shopify order. If that’s the part that’s wrong, correct it while making the e-invoice.

### In GST Pro

[GST Pro](https://apps.shopify.com/gst-invoice-pro) uses the order’s addresses for its invoices and e-invoices. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

- **Billing State on an e-invoice.** In **Step 1, Verify details**, you can edit **Bill to**, or click **Fetch official buyer details** to fill it from the GSTIN. Then push again. The steps are in the [e-invoice doc](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1).
- **Your own State.** Check **Settings → Addresses**. It should match the first two digits of your GSTIN.
- **GSTR-1.** If a month’s return stops with “missing or unresolved Indian place of supply”, the message names up to five of the orders. Correct the customer’s address on each, then [generate it again](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc).
- **Numbers or letters.** Some templates print MH, others 27. To change it, ask **GST Pro AI** to show the numeric GST state code.

## When the codes differ and nothing is wrong

A buyer registered in Maharashtra (27) can ask for delivery in Goa (30). The GSTIN’s code and the delivery State differ, and that’s fine. Don’t change the address to match the GSTIN. For which State counts, see [bill-to-ship-to orders](/blog/bill-to-ship-to-gst-shopify).

Change an address only when it’s wrong, never to get a different tax split.

## How Ananya handles it now

The GSTIN was right. The boutique’s staff had picked Andhra Pradesh out of habit, but the shop is in Hyderabad, which is Telangana, 36. She corrected the shipping State in Shopify, used **Fetch official buyer details** for the billing side and pushed the e-invoice again.

It was IGST either way, because both States are outside Karnataka. Next time it might not be. So she now compares the first two digits of every new wholesale buyer’s GSTIN with the State on the order before anything ships.

For which Union Territories use which tax, see [UTGST explained](/blog/utgst-shopify-orders).

## FAQ

### What does POS mean on a GST invoice?

Place of supply: the State whose tax applies. It has nothing to do with a shop’s point of sale.

### Are the first two digits of a GSTIN always the State code?

Yes. The first two digits show the State or Union territory where that registration is held.

### What is GST state code 97?

“Other Territory”, the label both portals give it, separate from the listed States and Union territories. An ordinary Shopify delivery shouldn’t need it.

### Is Andhra Pradesh 28 or 37?

37 for GST. Code 28 isn’t on the e-invoice or e-way bill lists.

### Why does my invoice show IGST after I fixed the State?

If the State is right and it’s still wrong, the cause may be your store’s own address or tax regions. See [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify).

**Related:** [How to Verify a GSTIN Before a B2B Sale](/blog/verify-gstin-online) · [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify) · [GST Pro E-Invoice Errors: HSN Rejected and More](/blog/gst-pro-e-invoice-errors)
