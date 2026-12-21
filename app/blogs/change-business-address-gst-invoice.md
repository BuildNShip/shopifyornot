---
title: "Moved Office? Update the Address on Your GST Invoices"
description: "How to change the business address on your GST invoice after a move: amend your registration first, save old PDFs, then update GST Pro, Shopify and e-way bills."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Business Address", "GST Registration", "Invoices"]
keywords: ["change business address on gst invoice", "gst address change reg-14", "principal place of business change", "update store address shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/change-business-address-gst-invoice.webp"
    alt: "Poster reading “Moved office? new address” beside a checklist: GST portal – first; old PDFs – save them; GST Pro – update; courier – update"
---

Need to change business address on GST invoice PDFs after a move? Update your GST registration first, then change the address in your invoice app and in Shopify. Save PDFs of your past invoices before you edit anything, because a reprint can pick up the new address.

This order keeps your certificate, invoices and e-way bills saying the same thing. The invoice steps use [GST Pro](https://apps.shopify.com/gst-invoice-pro). We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against [Rule 19 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule19_v1.00.html), the [GST portal manual](https://tutorial.gst.gov.in/userguide/registration/Core_Fields_Manual.htm), the [GST Pro documentation](https://docs.gstproindia.com/) and the Shopify Help Center on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao is moving Saanjh Cotton Co. from a small office in Jayanagar to a bigger one in Whitefield. Both are in Bengaluru. The old office is the main address on her GST certificate, and it’s on every invoice for her kurtas and bed linen.

Her first thought was to type the new address into her invoice settings on moving day. Then she wondered whether November’s invoices would change too, and whether the GST office had to agree first.

## Change the business address on your GST invoice: the order of work

| Step | Where | Why it’s in this place |
| --- | --- | --- |
| 1 | GST registration | The invoice should follow the certificate |
| 2 | Download past invoices | Keeps copies with the old address |
| 3 | GST Pro | Changes the invoice |
| 4 | Shopify | Four separate addresses |
| 5 | E-way bill portal and courier | Pickups and dispatch details |
| 6 | Other licences and records | FSSAI, bank, stationery |

## Step 1: Amend your GST registration

Your main office is your **principal place of business**. Rule 19 says you must apply in **FORM GST REG-14** within **fifteen days** of the change.

For most taxpayers, this change goes to an officer. The rule gives the officer fifteen days to approve it or ask for more details, and the amendment takes effect **from the date of approval**. If the officer does nothing in that time, the certificate is deemed amended. People registered under Rule 14A are treated differently: their change goes through after online checks.

On the portal:

1. Go to **Services > Registration > Amendment of Registration Core Fields**.
2. Open **Principal Place of Business** and click **EDIT**.
3. Find the new address on the map, click **Confirm**, and check each address field.
4. Upload the proof the screen asks for.
5. In **Verification**, sign and submit with DSC or EVC.

After approval, download the amended certificate. [Rule 18](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule18_v1.00.html) asks you to display it at your premises, with your GSTIN on the name board.

**Keeping the old office?** Adding the new one as an *additional* place of business is a different change, and it needs no officer. See [adding a godown with REG-14](/blog/gst-registration-amendment-add-godown).

**Moving to another State?** You can’t amend your way there. The [portal’s FAQ](https://tutorial.gst.gov.in/userguide/registration/Amendment_of_Registration_-_Core_Fields.htm) says to apply for a fresh registration in the new State and cancel the old one. If you’ll operate in both, read [two GSTINs on one store](/blog/multiple-gstin-shopify-store).

### Which address goes on invoices while you wait?

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the supplier’s name, address and GSTIN. It doesn’t say what to do between the move and the approval.

Since the amendment counts from the approval date, one cautious approach is to keep the registered address until then. Ask your CA before you decide, especially if goods already leave from the new place.

## Step 2: Save your old invoices first

GST Pro builds a document when you print or download it. Its [address guide](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7) says that after you save an address override for a location, every document you print uses the new details, **including documents for earlier orders**.

Expect the same with the main store address: a reprint of November’s invoice may show an office you hadn’t moved to yet. So keep the originals.

1. In GST Pro, go to **Orders** and click **Bulk download as ZIP**.
2. Choose the dates, up to 2,000 orders for each export.
3. Tick **Invoices** and **Credit notes**, enter your email, and click **Send bulk zip**.
4. Download the files within three days, before the links expire.

Our [ZIP guide](/blog/bulk-download-gst-invoices-zip) covers longer periods. PDFs you’ve already emailed don’t change.

## Step 3: Change the address in GST Pro

First check which address your invoices use. Go to **Settings → Addresses** and look at **Override supplier address from Shopify**.

**If it’s on** (the default), GST Pro uses one address for everything:

1. Under **Store address**, enter the new address, city, PIN code, state and country.
2. Click **Save**.

**If it’s off**, each document takes its address from a Shopify location:

1. If the location has no override, change the address in Shopify (step 4).
2. If it has one, click the pencil next to the location and edit the fields under **Override Location**.
3. Click **Save**. Fill in every field, because an empty one prints empty.

Then check three more places:

- **Settings → General**, if your phone number or email changed too.
- **Notes and footer** in each template, if you ever typed your address there by hand.
- **State.** It decides CGST + SGST or IGST, so make sure it matches your GSTIN.

Print one invoice, one credit note and one packing slip to check. If the company name looks wrong as well, see [name or GSTIN missing on an invoice](/blog/company-name-gstin-missing-invoice).

## Step 4: Change it in Shopify

Shopify keeps several addresses, and editing one doesn’t change the rest.

| Address | Where | What it affects |
| --- | --- | --- |
| Store address | **Settings > General > Store contact details** | [Marketing emails, packing slips and policy pages](https://help.shopify.com/en/manual/your-account/manage-orgs-and-stores/manage-store-details) |
| Business entity | **Settings > General > Business details** | [Your legal business record](https://help.shopify.com/en/manual/your-account/business-entities) |
| Billing address | **Settings > Billing > Billing profile** | [Shopify’s bills to you](https://help.shopify.com/en/manual/your-account/manage-billing/paying-your-bills/managing-payments/billing-address), from the next bill on |
| Location | **Settings > Locations** | [Where you ship from](https://help.shopify.com/en/manual/inventory-and-locations/locations/setup) |

Only change the location if stock moves too. Also look at pages where you typed the address yourself: Contact, the footer, and your returns policy.

## Step 5: E-way bills, e-invoices and pickups

- **E-way bill portal.** It takes your address from the GST portal. Its [FAQ](https://docs.ewaybillgst.gov.in/html/faq.html) says a change shows up within a day, or at once if you use **Update My GSTIN**.
- **E-invoices.** In GST Pro, seller details come from the location’s address or its override. E-invoices and e-way bills already generated don’t change.
- **Courier.** Add the new pickup address in your courier’s panel, and check orders that already have a label. Those may still be booked from the old place.
- **Returns.** Ask the courier where undelivered parcels go, and move that address too.

## Step 6: Food licence and everything else

If you sell food, your FSSAI licence is tied to the premises. FSSAI’s [licensing FAQ](https://fssai.gov.in/upload/uploadfiles/files/FAQs_Licensing_Registration_21_12_2022.pdf) (question 129) says you can keep the same number after a move by applying for a modification on the FoSCoS portal, with the fee that applies. Ask before you start work at the new unit.

Then tell your bank, payment gateway and suppliers. Your purchase bills carry your address as well.

## How Ananya handles it now

Ananya filed REG-14 in the week she got the new keys. While she waited, her CA advised her to leave the registered address on invoices.

On the day of approval she downloaded April to December as ZIPs, one month at a time. She changed the store address in GST Pro, then the four in Shopify, and printed one test invoice. The next morning she checked the address on the e-way bill portal.

She also keeps a short note of the date the invoice address changed. If anyone asks why two invoices from one month look different, the answer is written down.

## FAQ

### Will my old GST invoices show the new address?

If you reprint them in GST Pro after the change, they can. Copies you’ve downloaded or emailed stay as they were, so save PDFs first.

### How many days do I have to update my address in GST?

Fifteen days from the change, using FORM GST REG-14.

### Can I use the new address on invoices before GST approval?

The amendment takes effect from the approval date for most taxpayers. Ask your CA which address to print in between.

### Do I need a new GSTIN if I move within the same State?

No. You amend the registration you have. A move to another State needs a fresh registration there.

### Should my Shopify store address match my GST address?

They’re separate settings, and Shopify doesn’t check one against the other for you. Keeping them the same avoids confusion for customers and couriers.

**Related:** [Add a Godown to Your GST Registration (REG-14)](/blog/gst-registration-amendment-add-godown) · [Bulk Download GST Invoices as a ZIP From Shopify](/blog/bulk-download-gst-invoices-zip) · [Company Name or GSTIN Missing on Your GST Invoice](/blog/company-name-gstin-missing-invoice) · [Selling From Two States: Two GSTINs on One Store](/blog/multiple-gstin-shopify-store)
