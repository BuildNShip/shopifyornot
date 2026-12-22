---
title: "How to Set Up E-Invoicing on Shopify with GST Pro"
description: "Part eight of our GST Pro series: who needs e-invoicing, how to connect IRP credentials, generate an IRN for Shopify B2B orders, and handle refunds."
date: "2026-12-07"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "IRN", "B2B", "Tutorial"]
keywords: ["GST Pro e-invoice", "Shopify e-invoicing India", "Shopify IRN e-invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-e-invoice-setup.webp"
    alt: "Poster-style cover: an e-invoice with IRN generated and a signed QR code"
---

E-invoicing means reporting each B2B invoice to the government’s Invoice Registration Portal (IRP), which returns an Invoice Reference Number (IRN) and a signed QR code for the invoice. GST Pro, the app we build, connects to the IRP so you can do this from Shopify orders. E-invoicing is on the Business plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 22, 2026.** This is part 8 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A brand crosses ₹5 crore turnover and its B2B orders now need e-invoices. It sells from two warehouses in different states, with a GSTIN for each. The first e-invoice attempts fail at the IRP, even though the credentials validated.

What we do in a case like this: start with the two settings people skip: the right GSTIN on each location, and **Override supplier address from Shopify** turned off. Most first failures come from supplier details, not credentials. Then we clear the errors GST Pro highlights in the preview, usually a missing HSN code or a buyer GSTIN with a typo, and turn on **Automatically generate e-invoices** so new orders do not wait until month-end.

## Who needs e-invoicing

Per the [GST e-invoice overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf):

- **Threshold:** businesses whose aggregate turnover has exceeded ₹5 crore in any financial year from 2017-18 onward, from August 1, 2023.
- **Covered:** B2B invoices, exports, SEZ supplies, and deemed exports, plus credit and debit notes against them.
- **Not covered:** B2C invoices.

**The 30-day rule.** Since April 1, 2025, businesses with turnover of ₹10 crore or more cannot report an e-invoice more than 30 days after its date, per the [GSTN advisory](https://www.gst.gov.in/newsandupdates/read/543). Generate e-invoices as orders come in, not at month-end.

## Before you start

- GST Pro on the Business plan or above.
- B2B customers’ GSTINs on their orders. See [collecting GSTIN](/blog/gst-pro-collect-gstin-b2b).
- HSN codes of 6 or 8 digits on every product. See [HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
- Invoice numbers of at most 16 characters: capital letters, digits, `/` and `-`, not starting with `0`, `/` or `-`.
- Access to the e-invoice portal to create API credentials.

## Step 1: Enable e-invoicing

Go to **GST Pro → Settings → Integrations**. Under **GST compliance**, click **E-Invoicing**, turn on **Enable e-Invoicing** and click **Save**.

![V1 screen: the Integrations page in GST Pro settings with the Enable e-invoicing toggle.](/blog/gst-pro/how-to-setup-e-invoice-1.webp)

## Step 2: Turn on locations and supplier address

E-invoices are filed for each GSTIN, so each location you invoice from needs its GST number, and the seller details must match it.

1. Go to **GST Pro → Settings → Addresses**.
2. Turn off **Override supplier address from Shopify** and click **Save**.
3. Under **Locations**, click the pencil next to a location, enter its **GST Number** and click **Save**. Repeat for each location you invoice from.

**On the earlier version (V1)**, where the settings show a **Locations** page: turn on **My store has multiple GST Numbers** under **Settings → Locations** and set each GST Number, then tick **Use supplier address from Shopify** under **Settings → General**.

![V1 screen: the Locations page in GST Pro settings with the My store has multiple GST Numbers checkbox.](/blog/gst-pro/how-to-setup-e-invoice-2.webp)

## Step 3: Connect your IRP credentials

1. On the [e-invoice portal](https://einvoice1.gst.gov.in), go to **API Registration** → **User Credentials** → **Create API User**. Choose **Through GSP** and pick **BVM IT Consulting Services India Private Limited**. A user made under another GSP won’t connect. GST Pro’s [e-invoice docs](https://docs.gstproindia.com/docs/set-up-and-generate-e-invoices-37874fe7-0845-4b24-a1bc-98fce2e375b1) include a step-by-step file.
2. Copy the API username (it starts with `API_`) and password.
3. In **GST Pro → Settings → Integrations → E-Invoicing**, click **Connect** on the GSTIN in the e-invoicing table, and enter the **Username** and **Password**.

   ![V1 screen: GST Pro’s e-invoicing integration listing a GSTIN with a Connect button.](/blog/gst-pro/how-to-setup-e-invoice-4.webp)

4. Click **Save and Validate**. GST Pro checks the credentials before connecting to the IRP.

   ![The Enter IRP Credentials dialog in GST Pro with username and password fields and a Save and Validate button.](/blog/gst-pro/how-to-setup-e-invoice-5.webp)

5. Check that the GSTIN shows **Connected**. If it shows **Not connected**, the portal rejected the credentials: check them and the GSP, then click **Connect** again. Once connected, **Test** checks the credentials and **⋮** → **Edit** changes them.

You do this once for each GSTIN.

## Step 4: Generate an e-invoice

1. Go to **GST Pro → B2B & e-Invoicing** and open the **Orders** tab.
2. Find the order and click **Generate e-Invoice**.

   ![V1 screen: GST Pro’s B2B orders and e-invoicing page with a Generate e-invoice button on each order.](/blog/gst-pro/how-to-setup-e-invoice-6.webp)

3. **Verify details.** Check the seller, bill-to, item and value details. You can edit the **Bill to details** here, and use **Edit HSN & GST** to correct an item’s HSN code or GST rate. Fix any errors shown, then click **Proceed to Step 2**.
4. **Preview & push to IRP.** Click **Push to IRP**. If the portal returns an error, click **Go Back & Make Changes**, fix it and push again.
5. **Download e-Invoice.** The IRN, Ack No. and Ack Date are shown. Click **Print** to print or download the e-invoice.

   ![A generated e-invoice in GST Pro with its QR code, ready to print.](/blog/gst-pro/e-invoice-onboarding-7.webp)

To generate e-invoices automatically for new domestic B2B orders, turn on **Automatically generate e-invoices** under **Automatic e-invoices** in **Settings → Integrations → E-Invoicing**.

## Refunds and returns

**Within 24 hours** of generating an e-invoice, you can cancel it: on the order, open the **⋮** menu and choose **Cancel**. After 24 hours it can no longer be cancelled, so issue a credit note instead.

For a refund, order matters:

1. Generate the e-invoice for the original order first, as above.
2. Then refund the order in Shopify.
3. Open the **Credit Notes** tab on **B2B & e-Invoicing** and click **Generate Credit Note**. It follows the same three steps and is pushed to the IRP as a credit note.

The credit note has to reference an invoice the IRP already knows. Doing it the other way round leaves a credit note with nothing to point to. For how GST Pro handles credit notes on all orders, see [credit notes and cancelled orders](/blog/gst-pro-credit-notes-refunds). Credit notes also have a deadline under [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html): November 30 after the financial year ends, or the annual return date if earlier.

## Common errors

- **Invalid GSTIN.** Check the buyer’s GSTIN on the GST portal and correct it under **Customers** → **Add B2B Customer**.
- **Missing HSN.** Use **Edit HSN & GST** in step 1, then check **Products & HSN → Products → With Missing HSN’s** so the next order is right.
- **Wrong supplier details.** Check the location’s GSTIN under **Settings → Addresses**, and that **Override supplier address from Shopify** is off. On V1, check that **Use supplier address from Shopify** is on.
- **Too late.** For turnover of ₹10 crore or more, invoices older than 30 days are rejected. Speak to your CA about the correct treatment.

For buyers abroad without a GSTIN, see [e-invoices for export orders](/blog/e-invoice-export-orders-shopify).

Before your first push, check your [product names against the portal’s limits](/blog/e-invoice-product-name-too-long).

At month-end, [match your e-invoice list to GSTR-1](/blog/e-invoice-irn-list-gstr1-match) before your CA files.

## FAQ

### Do Shopify B2C orders need e-invoices?

No. E-invoicing covers B2B invoices, exports, and SEZ supplies, not B2C.

### What is the e-invoicing turnover limit?

₹5 crore aggregate turnover in any financial year from 2017-18, from August 1, 2023.

### How do I connect GST Pro to the IRP?

Create API credentials on the e-invoice portal, click Connect on your GSTIN under Settings → Integrations → E-Invoicing, enter them, and click Save and Validate.

### How do I e-invoice a refund?

Generate the original order’s e-invoice first, refund the order in Shopify, then click Generate Credit Note on the Credit Notes tab under B2B & e-Invoicing. Within 24 hours of generating the e-invoice, you can cancel it instead.

**Next:** [Generate GSTR-1 and GST reports](/blog/gst-pro-gstr1-reports).
