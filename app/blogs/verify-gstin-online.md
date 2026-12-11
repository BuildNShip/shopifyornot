---
title: "How to Verify a GSTIN Before a B2B Sale"
description: "GST search made simple: check a buyer’s GSTIN on the GST portal, read its status and filing record, understand the GSTIN format, and avoid ITC problems."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GSTIN", "GST Pro"]
keywords: ["gst search", "master gst search", "gstin verification", "gst number check", "gstin format"]
readingTime: "8 min read"
cover:
    url: "/blog/verify-gstin-online.webp"
    alt: "Poster-style cover: the parts of a 15-character GSTIN: state code, PAN, entity code and check digit"
---

A new boutique in Hyderabad sent Ananya its GSTIN along with a large first wholesale order, and she wanted to check it before invoicing. The quickest GST search is the GST portal’s free **Search Taxpayer** tool: enter the GSTIN, and it shows whose number it is, whether it’s active and which returns they’ve filed, with no login needed. Running that check before you invoice a business buyer catches the typos and stale numbers that cause trouble later.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru. A few boutiques already buy wholesale from her with a GSTIN, including one in Kochi and one in Pune. Then a new boutique in Hyderabad emailed a large first order, with its company name and GSTIN, and asked for a GST invoice so it could claim credit.

A wrong number could put her invoice against someone else’s GSTIN, and her CA might have to correct it. Her question: how does she check that the GSTIN is real, active and actually this boutique’s, before the invoice goes out?

## What should a GSTIN look like?

Ananya started with the number itself. A GSTIN has 15 characters. [Rule 10 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule10_v1.00.html) sets out its parts:

| Characters | What they are |
| --- | --- |
| 1–2 | State code |
| 3–12 | PAN of the business (or TAN, for tax deductors) |
| 13–14 | Entity code |
| 15 | Checksum character |

In practice the 13th character counts registrations on the same PAN within a State, and the 14th is usually “Z”. The rule itself only calls them the entity code, so don’t reject a GSTIN for those two characters alone.

Two quick checks you can do by eye:

- **The State code** should match the buyer’s State. A boutique claiming to be in Telangana with a GSTIN that starts with another State’s code is worth a question.
- **Characters 3–12** should match the buyer’s PAN, if they’ve shared it.

A correctly shaped GSTIN can still be wrong. It may belong to a different business, or it may have been cancelled. Only the portal can tell you that.

## How does she search the GSTIN on the GST portal?

The [portal’s Search Taxpayer manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm) describes the steps without logging in:

1. Go to [gst.gov.in](https://www.gst.gov.in) and open the **Search Taxpayer** menu on the homepage.
2. Enter the GSTIN in the **GSTIN/UIN of the Taxpayer** field, type the captcha and click **SEARCH**.
3. Read the details shown.
4. Click **SHOW FILING TABLE**, pick a financial year and click **SEARCH** to see which returns were filed.

You can also search from the [direct search page](https://services.gst.gov.in/services/searchtp). People sometimes call this a “master GST search”. The official tool is simply Search Taxpayer.

## What does the search show?

Per the [portal’s FAQ](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer.htm), without logging in you see:

- the legal name and trade name;
- the GSTIN status and taxpayer type;
- the effective date of registration, and of cancellation if there is one;
- the constitution of business;
- the principal place of business;
- the nature of business activities and goods and services dealt in;
- details of returns filed.

Logged in, you also see names of the proprietor, directors or promoters, contact details, e-way bill history, a compliance rating, annual aggregate turnover and the percentage of tax paid in cash.

What Ananya compared against the Hyderabad boutique’s email:

- **Legal or trade name** matches the company name they gave her.
- **Status** is active.
- **State and address** match where they say they are, and where she’s shipping the order.
- **Return filing** looks regular. This doesn’t affect whether you can invoice them, but it tells you something about the business you’re dealing with.

## Can you search GST numbers by PAN?

Yes. The [Search by PAN manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Manual_pan.htm) describes **Search Taxpayer > Search by PAN** on the homepage. Enter the PAN and captcha, and the portal lists the GSTINs registered on that PAN. Click one to open its full details.

This is useful when a buyer has registrations in several States and you need the one for the State you’re billing. The same page also lets you report a GSTIN that someone registered on your PAN without your knowledge.

## Why does the boutique care about the GSTIN too?

The boutique asked for a GST invoice because its credit depends on it. Under [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), an invoice to a registered buyer must show their name, address and GSTIN. The GSTIN also drives what happens after the invoice:

1. You report B2B invoices in GSTR-1 against the buyer’s GSTIN. Ananya’s CA does this for her every month. See [filing GSTR-1 B2B with the offline tool](/blog/gstr1-b2b-offline-tool-shopify).
2. Those details reach the buyer through their auto-generated GSTR-2B statement, under [Rule 60](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule60_v1.00.html).
3. [Section 16(2)(aa) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) makes the buyer’s input tax credit depend on you furnishing the invoice details and those details being communicated to them.

If the GSTIN is wrong, the invoice can land against someone else’s number. Your buyer may not see the credit, and you’ll likely need to correct the invoice and your GSTR-1. Corrections are possible within time limits, but they take back-and-forth with your CA and the buyer. A one-minute search beforehand is cheaper.

## What if the GSTIN is cancelled or suspended?

The search shows the status, and the [manual](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm) notes that an auto-suspended GSTIN is displayed with its effective date. Ananya’s rule for any buyer whose GSTIN isn’t active:

- Don’t print it on the invoice as if it were valid.
- Ask the buyer for their current GSTIN. They may have a new registration, or one in a different State.
- If they don’t have an active one, ask your CA whether to invoice the sale as B2C.

A cancelled or suspended GSTIN is a situation for your CA, not something to settle at checkout.

## How Ananya handles it on Shopify

Shopify’s checkout has no GSTIN field of its own, and its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills. Ananya uses [GST Pro](https://apps.shopify.com/gst-invoice-pro) for invoices, and it collects the buyer’s GSTIN and company name in several places:

- **Cart page:** turn on the app embed in your theme. On the Business plan and above, you can also switch on **Verify GSTINs against the GST registry** under **Customers → Collect GST Number**.
- **Cart drawer:** add the fields with a short code snippet. See [collecting GSTIN in a cart drawer](/blog/collect-gstin-shopify-cart-drawer).
- **Checkout:** use Shopify’s company field at checkout.
- **POS:** collect it at the counter. See [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos).
- **By hand:** use **Add B2B Customer** for buyers who email their details after ordering, like the Hyderabad boutique.

Our guide to [collecting GSTIN for B2B](/blog/gst-pro-collect-gstin-b2b) has the steps for each. Once captured, the GSTIN and company name print on the invoice.

GST Pro can [check a GSTIN against the GST registry](https://docs.gstproindia.com/docs/verify-customer-gstins-on-the-cart-page-91bc337c-ea5a-4a01-b945-e2d1c81882a8), but only on the cart page and only on the Business plan and above. The customer sees the registered legal name, and a cancelled or suspended GSTIN can’t be saved. GSTINs from the cart drawer, checkout, POS or **Add B2B Customer** aren’t checked against the registry. A cart-drawer field can check the format, but not whether the number is real, active or belongs to that buyer. So for large B2B orders, Ananya runs the Search Taxpayer check herself before the invoice goes out. Ananya doesn’t e-invoice her own sales; if you do, see our [e-invoicing setup guide](/blog/gst-pro-e-invoice-setup) for how GST Pro shows the errors to fix before pushing to the IRP.

If you sell wholesale the same way, make the portal check a fixed step between getting a buyer’s GSTIN and sending the first invoice.

## Good to know

- **Check once, then on change:** for repeat buyers, check when you first add them and again if their name, address or State changes.
- **Name mismatch:** small differences between trade name and legal name are normal. A completely different business name isn’t.
- **Your own GSTIN:** search it too. It’s how buyers will see you.
- **Invoice fields:** see [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### Is there an official free GSTIN check?

Yes. The Search Taxpayer tool on gst.gov.in is free and works without logging in.

### How many characters does a GSTIN have?

Fifteen: a 2-digit State code, the 10-character PAN, a 2-character entity code and a checksum character.

### Can I find a company’s GSTIN from its PAN?

Yes. Use **Search Taxpayer > Search by PAN** on the GST portal to list the GSTINs on that PAN.

### What happens if I put the wrong GSTIN on a B2B invoice?

The invoice may be reported against the wrong number, so your buyer may not get the input tax credit until it’s corrected. Fix it with your CA as soon as you notice.

### Does GST Pro verify GSTINs automatically?

Only on the cart page, on the Business plan and above. There it checks the GSTIN against the GST registry and won’t save a cancelled or suspended one. GSTINs collected anywhere else aren’t checked, so verify large B2B orders manually.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to Collect Customer GSTIN on Shopify with GST Pro](/blog/gst-pro-collect-gstin-b2b) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
