---
title: "Export Invoice Format: IEC, LUT and AD Code on Shopify"
description: "The export invoice format for Shopify stores in India: what GST Rule 46 requires, where IEC, LUT and AD code fit in, and how to add them to your GST Pro invoice."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Exports", "LUT", "IEC", "Shopify India"]
keywords: ["export invoice format", "iec number on invoice", "ad code on export invoice", "lut number on invoice", "shopify export invoice gst"]
readingTime: "7 min read"
cover:
    url: "/blog/export-invoice-format-iec-lut-ad-code.webp"
    alt: "Poster reading “Export invoice” beside a checklist: IEC – DGFT; LUT – no igst; ad code – your bank; country – destination"
---

A Shopify export invoice under GST is a normal tax invoice plus four things: an export endorsement, the recipient’s name and address, the delivery address, and the destination country. Your IEC, LUT number and AD code aren’t in that GST list, but Customs, your bank or your courier may ask for them, so many exporters print them too.

Below is what each one is, who asks for it, and how to add it to your Shopify invoices with [GST Pro](https://apps.shopify.com/gst-invoice-pro).

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Rules checked against CBIC, DGFT, ICEGATE and GST portal sources, and steps against the [GST Pro documentation](https://docs.gstproindia.com/), on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru. A boutique in Dubai ordered 40 kurtas through her Shopify store. She already had an LUT, and her invoice showed zero GST. The courier still sent it back with a question: where are the IEC and AD code?

Her CA then asked for the LUT details on the same invoice. She didn’t know which of these the law wanted, which the courier wanted, and where to type any of them.

## Export invoice format: what GST requires

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) sets the contents of a tax invoice. For exports it adds an endorsement, and there are two versions:

| How you export | Endorsement on the invoice |
| --- | --- |
| Without paying IGST, under an LUT or bond | “SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF INTEGRATED TAX” |
| With IGST paid | “SUPPLY MEANT FOR EXPORT/SUPPLY TO SEZ UNIT OR SEZ DEVELOPER FOR AUTHORISED OPERATIONS ON PAYMENT OF INTEGRATED TAX” |

It also requires, for an export:

1. the recipient’s name and address;
2. the address of delivery;
3. the name of the destination country.

The usual fields still apply: your name, address and GSTIN, an invoice number of up to 16 characters, the date, HSN, description, quantity, value and tax. Our [GST invoice format guide](/blog/gst-invoice-format) goes through them.

Not sure which route you’re on? Start with [LUT and export invoices](/blog/export-invoice-lut-shopify).

## IEC, LUT and AD code: what each one is

| Detail | What it is | Where you get it | Named in Rule 46? |
| --- | --- | --- | --- |
| **IEC** | Your Importer-Exporter Code | DGFT, online | No |
| **LUT** | Your promise to export without paying IGST | GST portal, Form RFD-11, each financial year | The endorsement is; the number isn’t |
| **AD code** | Identifies the bank branch authorized to handle your foreign exchange | Your bank | No |
| **Port code** | The customs location the goods leave from | Shipping bill or courier | No |

“Not named in Rule 46” doesn’t mean you can ignore it. It means GST isn’t the reason it’s there.

### IEC

India’s [Foreign Trade Policy 2023](https://content.dgft.gov.in/Website/dgftprod/61d61bc2-272e-4880-b96c-c8f685a3b244/Foreign%20Trade%20Policy%202023.pdf), para 2.05, says goods can’t be exported without an IEC unless you’re specifically exempted. It’s a 10-character number, the same as your PAN, issued by DGFT after an online application.

You also have to **update or confirm it online every year between April and June**, even if nothing changed. If you don’t, it’s deactivated until you do. Put it on your calendar.

The [Handbook of Procedures](https://content.dgft.gov.in/Website/dgftprod/38d98f53-86e0-4cf7-98db-834864a08524/HBP2023_Chapter02.pdf), para 2.07, has the exemptions. They include goods for personal use not connected with trade, which a store’s sales aren’t.

### AD code

Your bank gives you this code, and you register it with your account on ICEGATE, the Customs portal. The [ICEGATE manual](https://www.icegate.gov.in/sites/default/files/2024-11/User%20Manual-Bank%20Account%20Management%20v1.0.pdf) puts it under **Bank Account > Foreign Remittance Account (Authorized Dealer Code)**, where you also choose a customs location.

An [October 2026 advisory](https://www.icegate.gov.in/sites/default/files/2026-10/Advisory%20on%20AD%20Code%20and%20Incentive%20Bank%20Account%2001.10.2026_0.pdf) says ICEGATE now checks these details electronically with participating banks. Your name, PAN, IEC, account number, IFSC and AD code must match across ICEGATE, DGFT and the bank. If verification fails, fix the bank’s records first.

If you ship by courier, ask the courier whether you need your own AD code registration for the service you’re using, and at which location.

### Port code and shipping bill

These usually exist only after the goods are handed over, so they aren’t normally on the invoice you print with the order. You need them later, for GSTR-1.

## Add the export details in GST Pro

**First, set GST to zero** if you export without paying IGST. In **Settings → Taxes**, turn on **International / Export orders should have zero GST** and click **Save**. Our [zero GST setup guide](/blog/zero-gst-export-orders-shopify) covers it.

**Then add the text to your invoice template:**

1. Go to **Templates** and open the **Invoice** tab.
2. Click **Customize** on the active template.
3. Type “export” or “bank” in **Search settings**. If your template has an export and bank details section, fill in your IEC, LUT and AD code there.
4. If it doesn’t, open **Notes → Notes** and type them in **Custom Note**. GST Pro’s [export page](https://docs.gstproindia.com/docs/zero-gst-on-international-orders-12ec8488-6f98-42c3-8ac0-4f212458b722) points to **Notes** for LUT text.
5. Pick an international order in the preview and check it, then click **Save**.

A note could look like this, with your own details:

> Supply meant for export under bond or Letter of Undertaking without payment of Integrated Tax.
> IEC: [your IEC] · LUT ARN: [number] for FY 2026-27 · AD code: [code], [bank and branch]

Use the full Rule 46 wording your CA approves, not our short version.

While you’re there, check under **Address** that the shipping block shows the full overseas address and country.

### One catch: the note prints on domestic invoices too

GST Pro has no separate template per country. The active template is used for every invoice, so a fixed export note also prints on an order to Pune. You have three options:

- **Keep the note neutral for daily use.** IEC and AD code are harmless on a domestic invoice. The export endorsement isn’t right there.
- **Ask GST Pro AI** (on paid plans) to show the export note only when the order ships outside India. Preview one domestic and one export order before saving.
- **Switch templates for a batch.** If you export rarely, select an export version, print those invoices, then switch back.

## What GST Pro doesn’t do

- It doesn’t apply for your IEC, file your LUT or register your AD code.
- It doesn’t create a shipping bill, packing list for Customs, or courier KYC documents.
- It doesn’t know your port code, shipping bill number or shipping bill date.

That last one matters at filing time. GST Pro puts export orders in the export table, both in [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc) and in the [offline CSV](https://docs.gstproindia.com/docs/gstr-1-offline-csv-files-6055ebed-2bcf-4b63-a27c-465290c90a2c), but leaves those three fields empty for you to add.

No shipping bill number yet? The GST portal’s [GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) says you can file without it, and add it through the amendment section in the month you receive it.

## How Ananya handles it now

Her invoice template shows the IEC and AD code on every order, and the endorsement with her LUT details only on orders shipping abroad. She previews one Pune order and one Dubai order whenever she edits it.

She keeps two reminders: a fresh LUT before April 1, and the IEC update between April and June. For each export, she saves the shipping bill details next to the order number, so her CA can fill in the export table without chasing the courier.

For what customs needs in the destination country, see [commercial invoices for Shopify orders](/blog/shopify-commercial-invoice-customs).

For the rupee value of a foreign-currency invoice, see [the Rule 34 exchange rate](/blog/export-invoice-exchange-rate-gst).

## FAQ

### Is the IEC number mandatory on an export invoice?

Rule 46 doesn’t list it, so it isn’t a GST requirement. You do need an IEC to export goods, and your courier or customs broker may want it printed.

### Do I have to print my LUT number on the invoice?

Rule 46 asks for the endorsement, not the number. Many CAs like the LUT’s ARN and year on the invoice as well, so ask yours.

### What is an AD code on an export invoice?

It identifies the bank branch that handles your foreign payments. You get it from your bank and register it on ICEGATE for the customs location you use.

### Can I show export details only on international orders?

Not with a per-country template, because GST Pro doesn’t have one. You can ask GST Pro AI to make the note conditional on the shipping country, then test it on both kinds of order.

**Related:** [Shipping Abroad From Shopify: LUT and Export Invoices](/blog/export-invoice-lut-shopify) · [Zero GST on Shopify Export Orders: A Setup Guide](/blog/zero-gst-export-orders-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Customize Your GST Invoice Template in GST Pro](/blog/gst-pro-customize-invoice-template)
