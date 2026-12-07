---
title: "How to Set Up E-Invoicing on Shopify with GST Pro"
description: "Part eight of our GST Pro series: who needs e-invoicing, how to connect IRP credentials, generate an IRN for Shopify B2B orders, and handle refunds."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "E-Invoicing", "IRN", "B2B", "Tutorial"]
keywords: ["GST Pro e-invoice", "Shopify e-invoicing India", "Shopify IRN e-invoice"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-pro-e-invoice-setup.webp"
    alt: "A laptop showing a document with a QR code beside a brass key and a printed invoice."
---

E-invoicing means reporting each B2B invoice to the government’s Invoice Registration Portal (IRP), which returns an Invoice Reference Number (IRN) and a signed QR code for the invoice. GST Pro, the app we build, connects to the IRP so you can do this from Shopify orders. E-invoicing is on the Business plan and above.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. The steps below are the ones we follow on our clients’ stores.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 7, 2026.** This is part 8 of our [GST Pro setup series](/blog/gst-pro-setup-guide-shopify).

## A typical case

*A typical case, not a single client: this is a composite of a situation we see often on Indian Shopify stores.*

A brand crosses ₹5 crore turnover and its B2B orders now need e-invoices. It sells from two warehouses in different states, with a GSTIN for each. The first e-invoice attempts fail at the IRP, even though the credentials validated.

What we do in a case like this: start with the two settings people skip: multiple locations with the right GSTIN on each, and **Use supplier address from Shopify**. Most first failures come from supplier details, not credentials. Then we clear the errors GST Pro highlights in the preview, usually a missing HSN code or a buyer GSTIN with a typo, and set a rule to generate e-invoices daily rather than at month-end.

## Who needs e-invoicing

Per the [GST e-invoice overview](https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf):

- **Threshold:** businesses whose aggregate turnover has exceeded ₹5 crore in any financial year from 2017-18 onward, from August 1, 2023.
- **Covered:** B2B invoices, exports, SEZ supplies, and deemed exports, plus credit and debit notes against them.
- **Not covered:** B2C invoices.

**The 30-day rule.** Since April 1, 2025, businesses with turnover of ₹10 crore or more cannot report an e-invoice more than 30 days after its date, per the [GSTN advisory](https://www.gst.gov.in/newsandupdates/read/543). Generate e-invoices as orders come in, not at month-end.

## Before you start

- GST Pro on the Business plan or above.
- B2B customers’ GSTINs on their orders. See [collecting GSTIN](/blog/gst-pro-collect-gstin-b2b).
- HSN codes on every product. See [HSN codes and GST rates](/blog/gst-pro-hsn-codes-gst-rates).
- Access to the e-invoice portal to create API credentials.

## Step 1: Enable e-invoicing

Go to **GST Pro → Settings → Integrations** and turn on e-invoicing.

![The Integrations page in GST Pro settings with the Enable e-invoicing toggle.](/blog/gst-pro/how-to-setup-e-invoice-1.webp)

## Step 2: Turn on locations and supplier address

E-invoices need the correct supplier details for each registration. Two settings are essential:

1. **GST Pro → Settings → Locations:** turn on multiple locations, and set the GSTIN for each location.

   ![The Locations page in GST Pro settings with the My store has multiple GST Numbers checkbox.](/blog/gst-pro/how-to-setup-e-invoice-2.webp)

2. **GST Pro → Settings → General:** turn on **Use supplier address from Shopify**.

   ![The Use supplier address from Shopify checkbox in GST Pro’s general settings.](/blog/gst-pro/how-to-setup-e-invoice-3.webp)

If you are registered in one state only, you still need these on, with your one location set up.

## Step 3: Connect your IRP credentials

1. Create API credentials for GST Pro on the e-invoice portal. GST Pro’s documentation includes a step-by-step file for this.
2. Copy the credentials.
3. In **GST Pro → Settings → Integrations**, paste them in.

   ![GST Pro’s e-invoicing integration listing a GSTIN with a Connect button.](/blog/gst-pro/how-to-setup-e-invoice-4.webp)

4. Click **Save & validate**. GST Pro checks the credentials before connecting to the IRP.

   ![The Enter IRP Credentials dialog in GST Pro with username and password fields and a Save and Validate button.](/blog/gst-pro/how-to-setup-e-invoice-5.webp)

## Step 4: Generate an e-invoice

1. Go to **GST Pro → B2B & E-invoicing**.
2. Find the order and click **Generate E-invoice**.

   ![GST Pro’s B2B orders and e-invoicing page with a Generate e-invoice button on each order.](/blog/gst-pro/how-to-setup-e-invoice-6.webp)

3. **Verify details.** Review the order, and edit the **Bill to** details if needed.
4. **Preview and push to IRP.** GST Pro highlights any errors, such as a missing HSN code or an invalid GSTIN. Go back, fix them, and continue.
5. **Print.** Once the IRP accepts it, print the e-invoice with its IRN and QR code.

   ![A generated e-invoice in GST Pro with its QR code, ready to print.](/blog/gst-pro/e-invoice-onboarding-7.webp)

## Refunds and returns

Order matters here. If an order needs a refund:

1. Generate the e-invoice for the original order first, as above.
2. Then issue the refund in Shopify.
3. Push the refund to the IRP by generating its e-invoice too.

The credit note has to reference an invoice the IRP already knows. Doing it the other way round leaves a credit note with nothing to point to. Credit notes also have a deadline under [section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html): November 30 after the financial year ends, or the annual return date if earlier.

## Common errors

- **Invalid GSTIN.** Check the buyer’s GSTIN on the GST portal and correct it under Add B2B Customer.
- **Missing HSN.** Filter GST Pro’s Products page for products missing HSN.
- **Wrong supplier details.** Check the location’s GSTIN and that Use supplier address from Shopify is on.
- **Too late.** For turnover of ₹10 crore or more, invoices older than 30 days are rejected. Speak to your CA about the correct treatment.

## FAQ

### Do Shopify B2C orders need e-invoices?

No. E-invoicing covers B2B invoices, exports, and SEZ supplies, not B2C.

### What is the e-invoicing turnover limit?

₹5 crore aggregate turnover in any financial year from 2017-18, from August 1, 2023.

### How do I connect GST Pro to the IRP?

Create API credentials on the e-invoice portal, paste them under Settings → Integrations, and click Save & validate.

### How do I e-invoice a refund?

Generate the original order’s e-invoice first, issue the refund, then generate the refund’s e-invoice.

**Next:** [Generate GSTR-1 and GST reports](/blog/gst-pro-gstr1-reports).
