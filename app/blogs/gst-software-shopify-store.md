---
title: "GST Software for a Shopify Store: What It Should Do"
description: "What GST software for a Shopify store should do: invoices, return data, filing and books, what a GST Suvidha Provider is, API access, and a checklist to use."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GST Software", "GST Pro"]
keywords: ["gst software for shopify store", "gsp registration", "what is gsp in gst", "gst portal api access"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-software-shopify-store.webp"
    alt: "Poster-style cover: the four layers of GST software: invoices, return data, filing and books"
---

Three friends told Ananya to “get GST software”, and each meant something different: one meant an invoicing app, one meant a filing tool, one meant accounting software. “GST software” is a loose label for tools that do different jobs, so when you choose GST software for a Shopify store, the right question isn’t which one is best, but which layer of the work each one covers.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru. Her CA files her returns monthly, and a part-time bookkeeper keeps her books. At a founders’ meetup, one friend swore by a billing app, another by a return-filing tool “with GSP access”, and a third said her accounting software “does GST”.

She went home with a vague sense she was missing something. Did she need one tool or three? And did “GSP registration” mean she had to register for something else on the GST portal?

## What does “GST software” actually cover?

Most products sold as GST software fall into one or more of these layers:

| Layer | What it does | Who uses it at Saanjh |
| --- | --- | --- |
| **Invoicing** | Turns each sale into a GST invoice or credit note, with HSN, rates and the right tax split; produces sales reports | Ananya, for every order |
| **Return preparation and filing** | Builds GSTR-1 and GSTR-3B data and submits it to the GST portal | Her CA |
| **Accounting** | Keeps the books: sales, purchases, settlements, stock, tax ledgers and input tax credit | Her bookkeeper |
| **E-invoicing connection** | Sends invoice data to the Invoice Registration Portal (IRP) and gets back an IRN and QR code | Only sellers who must e-invoice |

Some products cover several layers, some one. Knowing which layer a tool covers tells you what it replaces and what it doesn’t.

## Does she need software to file at all?

No. The [GST portal’s GSTR-1 FAQ](https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm) lists three ways to prepare GSTR-1:

1. Online entry on the GST portal.
2. Uploading data with the government’s **Returns Offline Tool**.
3. A third-party application from an **Application Service Provider (ASP)**, working through a **GST Suvidha Provider (GSP)**.

The first two are the government’s own. Filing software is a convenience for volume, not a requirement. For a store with a handful of B2B invoices a month, the portal plus the offline tool is often enough. Our [offline tool guide](/blog/gstr1-b2b-offline-tool-shopify) shows how.

## What is a GSP, and does Ananya need “GSP registration”?

GSTN’s [GSP ecosystem page](https://www.gstn.org.in/gsp-ecosystem) explains the idea. Besides its own portal, the GST system lets taxpayers use third-party applications that connect to it through secure APIs. The providers of that connection are called GST Suvidha Providers. The app provider and the GSP can be the same company, or the app can connect through a separate GSP.

GSTN selects GSPs itself. Its page says the selection ran in batches and evaluated applicants’ financial ability and IT capability, and it lists the empanelled GSPs.

So **GSP registration is for software companies that want a direct connection to the GST system**, not for sellers. Ananya doesn’t register as anything. If she or her CA uses a tool that files through a GSP, the tool’s provider handles that relationship.

Don’t confuse a GSP with a **GST Suvidha Kendra**, a facilitation centre for in-person registration checks. See [GST Suvidha Kendra: Biometric Check for Registration](/blog/gst-suvidha-kendra-biometric).

## How does a filing tool reach her GST account?

Through a permission Ananya controls. Per the portal’s [Manage API Access FAQ](https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Manage_API_Access.htm):

- To use any ASP or GSP service, the taxpayer must allow API access on the GST portal.
- The session can stay active from **6 hours up to 30 days**, without a fresh OTP in that time.
- She can switch it off at any time by choosing **No** under **Enable API Request**.

E-invoicing works the same way. NIC’s [e-invoice API onboarding page](https://einv-apisandbox.nic.in/onboarding.html) says taxpayers who use the APIs through a GSP or ERP choose that provider on the e-invoice portal and create their own username and password.

Whoever files, [Section 48(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section48_v1.00.html) keeps responsibility for what’s filed with the registered person. Our [GST portal login guide](/blog/gst-portal-login-guide) covers keeping your own access.

## What does a Shopify seller need at each layer?

**Invoices.** Shopify calculates tax at checkout, but it doesn’t issue GST-compliant invoices. This is the layer every Shopify seller has to fill. Each invoice needs the fields in [Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html). See [what a GST invoice must show](/blog/gst-invoice-format).

**Returns.** The figures in GSTR-1 come from those invoices. That matters more since GSTN’s [June 2025 advisory](https://www.mahagst.gov.in/public/uploads/gstnadvisory/1760596521_352%20Advisory%20regarding%20non-editable%20of%20auto-populated%20liability%20in%20GSTR-3B.pdf) (copy hosted by Maharashtra GST): from the July 2025 tax period, the liability auto-filled into GSTR-3B can’t be edited there. A wrong invoice has to be fixed through GSTR-1A, so mistakes made at the invoice layer carry through.

**Books.** [Section 35](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section35_v1.00.html) asks for accounts of sales, purchases, stock and tax. Purchase credit, gateway settlements and the GSTR-2B check live here. See [accounting software for a Shopify store](/blog/accounting-software-shopify-india).

## A checklist for choosing GST software

Ananya used this list for the invoicing layer and asked her CA about the rest:

| Check | Why it matters for her |
| --- | --- |
| **Place-of-supply split** | CGST + SGST for Karnataka orders, IGST for other States, using the delivery address on B2C invoices per [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf). See [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained). |
| **HSN per product** | At least 4 digits on B2B invoices for turnover up to ₹5 crore, per [Notification 78/2020–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf) |
| **Rates you can update** | Rates change, as they did on September 22, 2025. See [GST rate changes for Shopify](/blog/gst-rate-changes-2025-shopify). |
| **Buyer GSTIN for B2B** | Her Kochi and Pune boutiques need it on the invoice to claim credit |
| **Credit notes** | Refunds and returns go through credit notes under [Section 34](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html), not deleted invoices |
| **Invoice numbering per financial year** | Unique, consecutive, up to 16 characters (Rule 46(b)) |
| **GSTR-1-ready exports** | B2B invoice-wise, B2C totals, HSN summary, documents issued |
| **E-invoicing, if needed** | Only once turnover has crossed ₹5 crore in any year, per [Notification 10/2023–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf). Not her case yet. |
| **Full data export** | Records must be kept for 72 months under [Section 36](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html), whatever happens to the tool |

For filing tools, add: does it need API access to your account, and for how long? For accounting tools, see the checklist in our accounting software guide.

## What about tools for CAs and GST practitioners?

Those tools are built for CAs and GST practitioners filing for many clients. Their needs differ from a seller’s: many GSTINs, client-wise deadlines and bulk filing. That’s her CA’s choice to make. What Ananya can do is send clean, consistent reports so any tool her CA uses gets the same numbers.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant invoices or file returns. So she set up one tool per layer.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) is her invoicing and report layer:

- A GST invoice for every Shopify order, split into CGST+SGST or IGST by place of supply.
- [HSN codes and rates per product](/blog/gst-pro-hsn-codes-gst-rates), set one by one, by bulk edit or by CSV, plus price-based rates for clothing.
- Buyer GSTIN and company name [collected for B2B orders](/blog/gst-pro-collect-gstin-b2b) at the cart drawer, checkout or POS.
- [Invoice numbers](/blog/gst-pro-invoice-numbers) customizable per financial year, and credit notes created automatically when an order is refunded or voided.
- Under **Reports & Filing** (**Reports** on older versions): **GSTR 1 Full Report and Summary**, **GSTR 1 B2B**, **GSTR 1 B2C** and **GSTR 3B Supply Summary**, plus a **Custom Report** for orders or refunds. See [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).
- A GSTR-1 B2B CSV for the Returns Offline Tool.
- E-invoices through the IRP, if she ever needs them. See [e-invoicing setup](/blog/gst-pro-e-invoice-setup).
- On the current version (V2): [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc), which saves a monthly GSTR-1 to the portal as a draft; e-way bills from the order; and a [Purchases section](/blog/gst-pro-purchases-input-tax-credit) with a GSTR-3B Table 4 summary of input tax credit.
- A [Tally integration](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) that imports sales and credit note vouchers into Tally Prime.

GST Pro is the app we build, and its own site, [gstproindia.com](https://gstproindia.com/), covers its plans and features.

What GST Pro doesn’t do: it doesn’t file returns (the GSTR-1 draft still needs filing on the portal), keep accounts, reconcile GSTR-2B, or calculate payment gateway fees. Her CA files on the GST portal, and her bookkeeper keeps the books in accounting software.

Before you buy anything called GST software, write down which layer you’re missing, and pick a tool that covers it.

## Good to know

- **Switching invoicing tools mid-year:** keep numbering unique across the year. See [switching GST invoice apps](/blog/switch-gst-invoice-app-shopify).
- **Shop counter:** if you also sell in person, see [GST billing with Shopify POS](/blog/gst-billing-software-shopify-pos).
- **Old API sessions:** if you stop using a filing tool, set **Enable API Request** to **No** so its access ends.
- **Checking the numbers:** see [reconciling Shopify sales with GSTR-1](/blog/reconcile-shopify-gstr1-excel).

## FAQ

### Is GST software mandatory for filing returns?

No. You can file on the GST portal directly or with the government’s Returns Offline Tool. Third-party software through a GSP is optional.

### What is GSP registration?

It’s GSTN’s empanelment of companies that connect software to the GST system through APIs. Sellers don’t need it.

### Is a Shopify invoicing app the same as filing software?

Not usually. An invoicing app creates invoices and reports from your orders; filing happens on the GST portal or through a filing tool.

### Can GST Pro file my GST returns?

No. GST Pro creates invoices, credit notes and GSTR-1 and GSTR-3B reports, and on V2 it can save GSTR-1 to the portal as a draft. Your CA or you still file on the GST portal.

### How long can a filing tool access my GST account?

Between 6 hours and 30 days per API session, as you choose on the portal. You can end it early.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Accounting Software for a Shopify Store in India](/blog/accounting-software-shopify-india) · [What Is a GST Return? A Guide for Shopify Sellers](/blog/what-is-gst-return).
