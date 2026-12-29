---
title: "Company Name or GSTIN Missing on Your GST Invoice"
description: "Company name not showing on your GST invoice, or your GSTIN is blank? Check store details, the address source, location settings and template blocks in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST Invoice", "GSTIN", "Troubleshooting"]
keywords: ["company name not showing on gst invoice", "gstin missing on invoice", "wrong seller address on invoice", "logo not showing on invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/company-name-gstin-missing-invoice.webp"
    alt: "Poster reading “Your GSTIN is missing?” beside a checklist: company name – settings; GSTIN – settings; address – check source; template – turn block on"
---

If your company name is not showing on a GST invoice, either the **Legal name of business** field is empty, the invoice is reading its seller details from a Shopify location instead, or the line is hidden in the template. In [GST Pro](https://apps.shopify.com/gst-invoice-pro), check **Settings → General** first, then **Settings → Addresses**, then the template, in that order.

This guide is about your own details, the seller’s. If it’s the buyer’s company or GSTIN that’s missing, [skip to that section](#is-it-the-customer-s-company-name-that-s-missing).

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao sells kurtas and bed linen as Saanjh Cotton Co. in Bengaluru. When she moved her stock to a third-party warehouse nearby, she wanted its address on her invoices, so she changed one switch in her address settings.

The address updated. But the seller’s name now read “Warehouse 2”, her name for that location in Shopify, and the GSTIN was blank. A wholesale buyer’s accountant sent the invoice back.

## Why the seller’s name and GSTIN must be there

The first item in [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) is the supplier’s name, address and GSTIN. An invoice without them is missing required details, whoever the buyer is. See [the full list](/blog/gst-invoice-format).

## Match what you see to the cause

| What’s wrong | Where to look |
| --- | --- |
| Name or GSTIN blank on every invoice | **Settings → General** |
| A warehouse or shop name prints as the seller | **Settings → Addresses**, location settings |
| GSTIN blank on orders from one location | That location’s **GST Number** |
| Old address still printing | **Settings → Addresses** |
| New GSTIN saved, but the old one still prints | Multiple locations switched on in **Settings → Addresses** |
| Details saved, but a line doesn’t print | **Supplier Details** in the template |
| Logo or signature missing | Upload it, then check the template switch |
| IGST where you expect CGST and SGST | The **State** in your address |

## Step 1: Fill in your store details

1. In GST Pro, go to **Settings → General**.
2. Under **Store details**, enter the **Legal name of business**. Use the name on your GST registration.
3. Enter the **GST number of the business**, plus your phone and email.
4. Click **Save**.

These details are [used on every invoice, credit note, packing slip and estimate](https://docs.gstproindia.com/docs/store-details-logo-and-signature-e3fe451b-34d7-49ec-ae3e-b83e11e40c38), so don’t type them into the template.

Your address isn’t on this page. It’s under **Settings → Addresses**, where you enter the address, city, PIN code, state and country.

## Step 2: Check where the seller address comes from

On **Settings → Addresses**, look at **Override supplier address from Shopify**. The name is easy to read the wrong way round:

| Switch | Seller name and address | Seller GSTIN |
| --- | --- | --- |
| **On** (default) | Your store details and the store address in GST Pro | **Settings → General** |
| **Off** | Each Shopify location’s name and address | The **GST Number** set for that location |

**One GSTIN and one address?** Leave it on. Every document then uses the details you saved in step 1. If you changed your GSTIN in **Settings → General** and invoices still show the old one, check this switch first: with it off, GST Pro reads the GSTIN saved on the location instead. On a one-location store, turn it back on. If you e-invoice, reconnect your IRP credentials for the new GSTIN too.

**Registered in more than one state?** Turn it off and give each location its own number. Location addresses and GSTINs need the Business plan or above. See [two GSTINs on one store](/blog/multiple-gstin-shopify-store).

## Step 3: Fix a location that prints the wrong name

With the switch off, GST Pro prints what Shopify holds for that location. A location called “Delhi Warehouse” prints as the seller, and on e-invoices it’s sent as your legal name too.

1. On **Settings → Addresses**, click the pencil next to the location.
2. Enter its **GST Number**.
3. Turn on **Override Location**.
4. Enter the **Business Name** exactly as on your GST registration, then the address, state and phone.
5. Click **Save**.

Fill in every field. While **Override Location** is on, a field you leave empty prints empty; GST Pro [doesn’t fill it in from Shopify](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7). Nothing changes in Shopify itself.

**Moved from the earlier version of GST Pro?** Location addresses you entered there aren’t applied automatically. The **Locations** list shows a warning naming them. Open each one and enter the details again.

## Step 4: Check the template

If the details are saved but don’t print, the line may be hidden.

1. Go to **Templates**, open the **Invoice** tab and click **Customize** on the active template.
2. Open **Address → Supplier Details**. Each line, including name, address, phone, email and GSTIN, can be shown or hidden.
3. Turn on what’s missing, check the preview and click **Save**.

Section names vary between templates, so use **Search settings** if you can’t find it.

If the **Code Editor** switch is on, your template is an edited copy, and the GSTIN line may have been removed or typed in by hand. **Reset** restores the original design, but it discards all your template changes and can’t be undone.

## Step 5: Add the logo and signature

Both are uploaded under **Settings → General** as a JPG or PNG under 1 MB.

- **Logo:** it prints as soon as it’s uploaded, unless **Show Logo** is off under **Overview → Logo** in the template. If **Upload logo** is greyed out, remove the old logo first with the red bin button.
- **Signature:** it doesn’t print until you turn on **Show Signature**, under **Order Totals → Signature**.

## The name is right, but the tax is wrong

Your seller address has a second job. GST Pro compares its **State** with the place of supply: same state gives CGST and SGST, a different state gives IGST. The state should match the first two digits of your GSTIN, which is 29 for Karnataka.

So after any address change, check the tax split as well as the name. If it’s off, work through [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify).

## Is it the customer’s company name that’s missing?

That comes from the order or the customer record, not from your settings. Add it under **Customers → Add B2B Customer** with the company name and GST number, then reprint. If it’s saved but not printing, turn on **Show GSTIN** under **Address → Billing Details** in the template. To collect it up front, see [B2B GST invoices on Shopify](/blog/gst-pro-collect-gstin-b2b).

## After you fix it

New details apply to every document you print or download from then on, including ones for older orders. Two things don’t update:

- **PDFs you already sent.** Send a fresh copy, especially to business buyers.
- **E-invoices and e-way bills already generated.** They keep the old details. Ask your accountant whether any need cancelling or correcting.

## How Ananya handles it now

Ananya had turned **Override supplier address from Shopify** off, so her invoices were reading from the warehouse location. She opened that location, entered her GST number, turned on **Override Location** and typed her registered business name, the warehouse address and Karnataka as the state.

Before reprinting, she asked her CA whether the warehouse was listed on her GST registration, since [adding a godown](/blog/gst-registration-amendment-add-godown) is a separate step on the portal. Then she sent the buyer a corrected invoice.

Now, whenever she changes an address setting, she prints one order from each location and reads the seller block from top to bottom: name, address, state, GSTIN.

If it’s the buyer’s details that are blank, see [customer name or address missing](/blog/customer-name-missing-gst-invoice). For the signature, see [whether a GST invoice needs one](/blog/signature-on-gst-invoice).

If the address is the part that’s out of date, see [updating it after a move](/blog/change-business-address-gst-invoice).

## FAQ

### Why is my GSTIN not showing on the invoice?

Check **GST number of the business** under **Settings → General**. If **Override supplier address from Shopify** is off, the app uses the location’s **GST Number** instead, so fill that in.

### Why does my invoice show the warehouse name instead of my company?

The invoice is using your Shopify location’s name. Either turn **Override supplier address from Shopify** on, or turn on **Override Location** for that location and enter your registered name.

### Should the invoice show my brand name or legal name?

GST Pro’s docs say to use the name on your GST registration. Your logo can carry the brand. If you want a trade name in text as well, ask your CA how to show it.

### Do I need to change my Shopify store name?

No. The seller name comes from GST Pro’s settings, or from the Shopify location if you use location addresses.

### Will old invoices show the corrected name?

Yes, when you print or download them again. Copies you’ve already sent, and e-invoices already generated, don’t change.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Selling From Two States: Two GSTINs on One Store](/blog/multiple-gstin-shopify-store) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template) · [B2B GST Invoice on Shopify: Collect Customer GSTIN](/blog/gst-pro-collect-gstin-b2b)
