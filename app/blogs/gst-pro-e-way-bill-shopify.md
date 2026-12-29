---
title: "Generate E-Way Bills from Shopify Orders in GST Pro"
description: "Part 11 of our GST Pro series: create an e-way bill API user, connect your GSTIN, generate an e-way bill from a Shopify order, and fix common validation errors."
date: "2026-12-10"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Way Bill", "Shipping", "B2B", "Tutorial"]
keywords: ["GST Pro e-way bill", "Shopify e-way bill", "generate e-way bill from order", "e-way bill API user"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-e-way-bill-shopify.webp"
    alt: "Poster-style cover: “E-way bills from orders” beside an e-way bill slip with the order, transporter ID, a generated EWB number and validity"
---

An e-way bill is the electronic record GST requires before goods worth more than ₹50,000 move. GST Pro, the app we build, can generate one for a Shopify order from the Orders page. It reuses the invoice number, addresses, HSN codes and tax values already on your GST invoice, and gives you an e-way bill (EWB) number and a printable Form GST EWB-01. E-way bills are available to all stores on the current version of GST Pro (V2), at no extra cost, but you need at least one location with a GSTIN.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026.** This is part 11 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A Bengaluru apparel brand sells mostly small D2C parcels on Shopify. A few boutiques in other states buy in bulk with their GSTINs. One boutique order comes to more than ₹50,000, and the courier asks for an e-way bill number before pickup. Until now, someone retyped the invoice into the e-way bill portal by hand.

What we do in a case like this: create an API user for the brand’s GSTIN on the e-way bill portal once, connect it in GST Pro, and fix the invoice number format if it uses a **#**. After that, the e-way bill comes from the order itself. We enter the courier’s GSTIN as the **Transporter ID**, and the courier completes the vehicle details at pickup.

## When an e-way bill is needed

For the full rules, read our guide to [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders). The short version, from [Rule 138 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html):

- **Threshold:** a registered person who causes goods with a consignment value over ₹50,000 to move must furnish Part A of Form GST EWB-01 before the movement starts.
- **What counts:** consignment value includes the CGST, SGST, IGST and cess on the invoice, and excludes exempt goods on the same invoice.
  Example: an order of ₹46,000 plus ₹4,600 GST has a consignment value of ₹50,600, so it crosses the limit.
- **Couriers:** a courier agency or e-commerce operator may furnish Part A on the consignor’s authorization.
- **Within a state:** each state has its own GST rules, and Rule 138(14)(d) refers to areas a state notifies where no e-way bill is needed for movement within it. Check your state’s rules for local deliveries.

**Validity** under Rule 138(10) depends on distance. For normal cargo, it is one day for up to 200 km, plus one day for every further 200 km or part of it. Validity counts from when the bill is generated.
Example: 650 km by road gives four days (200 + 200 + 200 + 50 km).

**Cancelling and extending.** Under Rule 138(9), a bill can be cancelled on the portal within 24 hours of generation, unless it has been verified in transit. Under Rule 138(10), validity can be extended within eight hours of expiry.

## Before you start

- GST Pro on the current version (V2).
- At least one location with a GSTIN, set under **Settings → Addresses**. Generating e-way bills has no extra cost on GST Pro V2, but editing location GSTINs needs the **Locations** feature, which is on the **Business** plan and above. If the **E-Way Bill portal** card shows **No GSTINs found on your locations**, add a GSTIN to a location first.
- HSN codes on every product. See [HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
- E-invoicing is not required. If an order has an IRN, the e-way bill shows it.

## Step 1: Create an API user on the e-way bill portal

GST Pro connects to the NIC e-way bill system through a GSP (GST Suvidha Provider). You need an API user for each GSTIN. This is separate from your normal portal login.

1. Sign in at [ewaybillgst.gov.in](https://ewaybillgst.gov.in/).
2. Go to **Registration → For GSP** and confirm with the OTP sent to your registered mobile.
3. Click **Add/New** and select the GSP **BVM IT Consulting Services India Private Limited**.
4. Create an API username and password, and note them down.

The same steps appear in GST Pro under the **Setup guide** button on the E-Way Bill card.

## Step 2: Connect the GSTIN in GST Pro

1. Go to **Settings → Integrations** and find the **E-Way Bill portal** card.
2. Click **Connect** next to the GSTIN.
3. Enter the **EWB username** and **EWB password** from step 1, and click **Connect**.

GST Pro checks the credentials with the portal before saving them, encrypts them, and marks the GSTIN **Connected**. If the portal later rejects the credentials, the row shows **Reconnect needed** with the portal’s reason. The trash icon disconnects the GSTIN and removes the stored credentials.

## Step 3: Generate the e-way bill

E-way bills are generated from the **Orders** page, not from the B2B & E-Invoicing page.

1. Open **Orders** in GST Pro and find the order.
2. Click the **⋮** menu on the order row and choose **e-Way Bill** under the **E-Way Bill** heading.
3. Fill in the **Generate e-Way Bill** dialog:
   - **Bill from:** the GSTIN the invoice was raised from. The first connected GSTIN is preselected.
   - **Transport mode:** Road, Rail, Air or Ship.
   - **Vehicle number:** fill this in if you deliver with your own transport.
   - **Transporter ID:** fill this in if a courier is picking up. It is the courier’s 15-character GSTIN. Leave the vehicle number blank, as the courier adds vehicles at pickup. Quote the e-way bill number when you book.
   - **Distance (km):** leave it empty to let the portal work it out from the pincodes, or enter a whole number. If the portal comes back with error 721, enter it yourself.
4. Click **Generate e-Way Bill**.

You must fill in either **Vehicle number** or **Transporter ID**. GST Pro fills everything else from the order and your invoice settings: document type (tax invoice), invoice number and date, dispatch and delivery addresses, buyer GSTIN (or URP for unregistered buyers), line items with HSN and tax rates, and totals.

## What you get

The dialog turns into a waybill slip. It shows the **e-Way Bill No.**, a barcode, the status, the **Valid till** date, the vehicle (if any) and, where there is one, the **Linked e-Invoice (IRN)**. Use the copy icon to copy the EWB number.

| Status | What it means |
| --- | --- |
| **Generated** | A full bill with vehicle details. |
| **Part-B pending** | You gave a Transporter ID only. Part A is assigned to the courier, who completes Part B on the portal at pickup. |
| **Expired** | The validity date has passed. |

Click **Print e-Way Bill** to open the PDF. It follows the official Form GST EWB-01 layout, with Part A, Part B, a QR code and the EWB barcode, and picks up your invoice branding.

In the Orders list, a truck icon next to the order name marks orders with an e-way bill. A grey truck means the bill was generated. An orange truck means the outcome is unknown, so open the order and check before shipping.

### If the outcome is unknown

If the portal times out during generation, GST Pro shows **e-Way bill outcome unknown** and blocks another attempt for that order. This stops a duplicate bill being raised. Search the e-way bill portal for the order’s invoice number, or contact GST Pro support to match up the record.

## Common validation messages

GST Pro checks the order before anything reaches the portal. Fix the cause and try again.

| Message | What to do |
| --- | --- |
| Provide a vehicle number (own transport) or a transporter ID (courier). | Fill in one of the two fields. |
| Transporter ID must be exactly 15 characters | Enter the courier’s GSTIN, or clear the field. |
| HSN code missing for: … | Set HSN codes on those products under **Products & HSN**. |
| The dispatch location has no valid 6-digit pincode | Add the pincode to the location address. |
| The delivery address has no valid 6-digit pincode | Correct the shipping address on the order. |
| The invoice number "#1001" doesn't fit the portal's document-number rules | Use only letters, digits, / and -, at most 16 characters. Change your [invoice number format](/blog/gst-pro-invoice-numbers) under Settings. |
| The selected e-way bill GSTIN doesn't match this order's invoice supplier GSTIN | Pick the GSTIN the invoice was raised from. |
| This order shipped in multiple parcels | Per-parcel e-way bills are not available yet. Generate only for single-shipment orders. |
| Order already has an active e-way bill | Open the existing bill from the same menu. |

Errors from the portal itself appear in plain language with the NIC error code, for example "(NIC 620)".

**NIC 721: distance between the pincodes isn’t available.** The portal couldn’t work out the distance on its own. Check both pincodes, type the road distance in **Distance (km)** as a whole number (no “km”), and click **Generate e-Way Bill** again.

## What it doesn’t do

- **One bill per order,** for single-consignment shipments only.
- **Cancel, update Part B or extend** on the e-way bill portal. GST Pro doesn’t do these yet, and a cancelled bill can’t be printed from GST Pro.
- **No legal check.** GST Pro doesn’t decide whether an order needs a bill. You apply the ₹50,000 threshold and your state’s rules.
- **Some fields aren’t collected:** vehicle type (regular or ODC), transporter name and transport document number.
- **E-invoice is separate.** If you need both, register the [e-invoice](/blog/gst-pro-e-invoice-setup) first, then generate the e-way bill. Both carry the same invoice number, and the IRN shows on the slip.

Made a mistake on one you’ve already generated? See [how to fix a wrong transporter ID on an e-way bill](/blog/fix-e-way-bill-wrong-transporter-id).

## FAQ

### Do I need e-invoicing to generate e-way bills in GST Pro?

No. E-way bills work on their own. If the order has an IRN, the e-way bill shows it.

### Which GSP do I choose on the e-way bill portal?

**BVM IT Consulting Services India Private Limited**, under **Registration → For GSP**.

### What if a courier is picking up the parcel?

Enter the courier’s 15-character GSTIN as the **Transporter ID** and leave the vehicle number blank. The bill shows **Part-B pending** until the courier adds the vehicle at pickup.

### Can I cancel an e-way bill from GST Pro?

Not yet. Cancel it on the e-way bill portal, within 24 hours of generation under Rule 138(9).

**Next:** [Record purchases and track input tax credit](/blog/gst-pro-purchases-input-tax-credit).
