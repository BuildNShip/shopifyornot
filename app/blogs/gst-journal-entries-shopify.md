---
title: "GST Journal Entries for Shopify Sales and Refunds"
description: "GST payable entry examples for Shopify sellers: output tax on sales, input tax credit, gateway fees, refunds, the monthly set-off and the cash payment."
date: "2026-12-08"
updated: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Accounting", "GST Pro"]
keywords: ["gst payable entry", "gst journal entries", "output tax", "gst set off entry", "input tax credit entry"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-journal-entries-shopify.webp"
    alt: "Poster-style cover: a GST sales journal entry with output CGST and SGST"
---

Ananya’s new bookkeeper asked her a simple question: how should Shopify sales, refunds, gateway fees and the month-end GST payment be posted? The answer starts with the GST payable entry, which records the tax you owe on sales as a liability, and ends with the set-off entry that clears it against input tax credit and cash. Below are the double-entry examples they worked through.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co. from Bengaluru, Karnataka, selling cotton kurtas, T-shirts and bed linen on Shopify. Orders come in prepaid through her payment gateway, which settles them net of its fee, and some go out as cash on delivery. A few boutiques, in Kochi and Pune, buy wholesale. Her CA files the returns; a part-time bookkeeper keeps the books.

The bookkeeper had kept books for shops, but never for an online store. Her list: which ledgers to open, how a gateway-paid sale looks, how to reverse a refund, and how to post the month-end GST payment. Ananya needed one set of examples they could both use.

These are standard illustrations. Your accountant’s chart of accounts and ledger names may differ, and many stores post sales in summary rather than per order.

## Which ledgers does she need? Output tax vs input tax

- **Output tax** is GST you charge on your sales. It’s a liability until you pay it, so it sits in ledgers such as *Output CGST*, *Output SGST* and *Output IGST*.
- **Input tax** is GST you pay on business purchases: stock, packaging, gateway fees, apps and services. If you’re eligible, you claim it as **input tax credit (ITC)**, so it sits as an asset in *Input CGST*, *Input SGST* and *Input IGST*.

Each month, output tax is set off against input tax credit, and whatever remains is paid in cash through GSTR-3B.

So the bookkeeper opened separate ledgers for each tax head. The law restricts which credit can pay which liability, so a single “GST payable” account hides the information you need at month-end.

All examples below use **round figures and an illustrative 18% rate**. That’s for easy arithmetic, not the rate for any particular product, Ananya’s kurtas included. Look up your product’s rate by its HSN code; see [HSN codes for common Shopify products](/blog/hsn-codes-shopify-products).

## 1. A sale within Karnataka (CGST and SGST)

Example: a customer in Bengaluru, in Ananya’s own state, buys goods worth ₹1,000 plus GST.

```
Dr  Payment gateway / Debtor      1,180
    Cr  Sales                         1,000
    Cr  Output CGST                      90
    Cr  Output SGST                      90
```

## 2. A sale to another state (IGST)

Example: the same order shipped to a customer in Kerala.

```
Dr  Payment gateway / Debtor      1,180
    Cr  Sales                         1,000
    Cr  Output IGST                     180
```

Whether a sale is intra- or inter-state depends on the place of supply. Her GST invoice should already show the right split, so the bookkeeper posts what it shows. The rules behind the split are in [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

## 3. A purchase with input tax credit

Example: Ananya buys packaging worth ₹500 from a supplier in another state.

```
Dr  Purchases (packaging)           500
Dr  Input IGST                       90
    Cr  Supplier                        590
```

Before claiming the credit, check the supplier’s invoice appears in your **GSTR-2B**, the auto-drafted ITC statement the portal prepares each month (described in [CBIC Circular 143/13/2020-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular_refund_143_11_2020.pdf)).

## 4. When the gateway settles net of its fee

The bookkeeper’s first question, since settlements never match order totals.

Example: the gateway settles the ₹1,180 order from entry 1, deducting a ₹20 fee plus ₹3.60 GST. The fee and its GST are illustrative; your gateway’s invoice shows the actual figures.

```
Dr  Bank                          1,156.40
Dr  Payment gateway charges          20.00
Dr  Input IGST                        3.60
    Cr  Payment gateway / Debtor      1,180.00
```

Whether the GST on the fee is IGST or CGST+SGST depends on the gateway’s invoice. To claim it, you generally need the gateway’s invoice issued to your GSTIN. More in [GST on payment gateway fees](/blog/gst-on-payment-gateway-charges-shopify).

## 5. A refund with a credit note

Example: the Bengaluru customer from entry 1 returns the goods and Ananya refunds in full, issuing a credit note.

```
Dr  Sales returns                 1,000
Dr  Output CGST                      90
Dr  Output SGST                      90
    Cr  Bank                          1,180
```

The credit note reduces your output tax in the period you report it. For a partial refund, reverse only the refunded value and its tax. When and how to issue credit notes is in [revised tax invoices and credit notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify).

## 6. The month-end GST set-off entry

The bookkeeper found this hardest, because the order in which credit can be used is fixed by law. Under Section 49 of the CGST Act and Rule 88A of the CGST Rules, as [CBIC Circular 98/17/2019-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular-98-17-2019-gst.pdf) explains:

| Credit on account of | Can pay | Rule |
| --- | --- | --- |
| IGST | IGST first, then CGST and SGST in any order and proportion | IGST credit must be fully used before any CGST or SGST credit |
| CGST | CGST, then IGST | Can’t pay SGST |
| SGST | SGST, then IGST | Can’t pay CGST |

Example: at month-end, Saanjh’s ledgers show these balances.

| Head | Output tax | Input tax credit |
| --- | --- | --- |
| IGST | ₹800 | ₹1,000 |
| CGST | ₹500 | ₹200 |
| SGST | ₹500 | ₹100 |
| **Total** | **₹1,800** | **₹1,300** |

Step by step:

1. IGST credit of ₹1,000 pays IGST output of ₹800. ₹200 of IGST credit remains.
2. The remaining ₹200 IGST credit pays CGST and SGST in any proportion. Here, ₹100 each.
3. CGST credit of ₹200 pays CGST: ₹500 − ₹100 − ₹200 leaves ₹200 to pay in cash.
4. SGST credit of ₹100 pays SGST: ₹500 − ₹100 − ₹100 leaves ₹300 to pay in cash.

```
Dr  Output IGST                     800
    Cr  Input IGST                      800

Dr  Output CGST                     100
Dr  Output SGST                     100
    Cr  Input IGST                      200

Dr  Output CGST                     200
    Cr  Input CGST                      200

Dr  Output SGST                     100
    Cr  Input SGST                      100
```

After the set-off, ₹500 is payable in cash: ₹200 CGST and ₹300 SGST. Splitting the ₹200 IGST credit differently would change the CGST and SGST cash figures but not the ₹500 total in this example.

## 7. Paying the balance through the electronic cash ledger

Cash is deposited into your **electronic cash ledger** on the GST portal with a challan in **Form GST PMT-06**, then used to pay the balance when you file GSTR-3B.

Example: depositing the ₹500 from step 6.

```
Dr  Electronic cash ledger          500
    Cr  Bank                            500
```

Then, when GSTR-3B is filed and the liability is paid:

```
Dr  Output CGST                     200
Dr  Output SGST                     300
    Cr  Electronic cash ledger          500
```

QRMP filers deposit tax through PMT-06 by the 25th for the first two months of a quarter, per [Circular 143/13/2020-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular_refund_143_11_2020.pdf). Monthly filers pay when filing GSTR-3B, due by the 20th. See [GST return due dates](/blog/gst-return-filing-dates) for the full calendar. Interest and late fees, if any, are separate entries.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but it [doesn’t create a GST-compliant bill or file your taxes](https://help.shopify.com/en/manual/taxes/india-gst). It also isn’t an accounting system, so these entries live in her bookkeeper’s books.

[GST Pro](https://apps.shopify.com/gst-invoice-pro), our app, isn’t accounting software either. If her bookkeeper uses Tally Prime 3.0 or above, its [Tally integration](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8) imports sales and credit note vouchers for a date range, or one order at a time. Otherwise it gives her bookkeeper the figures to post from:

- a GST invoice for every Shopify order, with **CGST+SGST or IGST** split by place of supply, which feeds entries 1 and 2;
- credit notes and refund data, which feed entry 5;
- the **GSTR 1 Full Report and Summary** and **GSTR 3B Supply Summary** under **Reports & Filing** (**Reports** on older versions), which give monthly output tax totals by head for the set-off;
- a **Custom Report** (order or refund report) for any date range, if the bookkeeper prefers to post summary entries.

Input tax credit (entries 3 and 4) comes from her purchase bills and GSTR-2B. If she records those bills in GST Pro’s [Purchases](https://docs.gstproindia.com/docs/purchases-record-vendor-bills-and-track-input-tax-credit-89c2a56f-d244-4225-b9ab-8e5e68c36826) section, it adds a month-wise ITC summary and a purchase register CSV to post from. Before posting, Ananya checks the totals; see [reconciling Shopify sales with GSTR-1 in Excel](/blog/reconcile-shopify-gstr1-excel) and [GSTR-1 and GSTR-3B reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you sell the same way, hand your bookkeeper these seven patterns and the monthly reports, and let your CA confirm the ledgers and the credit you can claim.

## Good to know

- Not every input tax is claimable. Some purchases may not qualify for ITC, so check with your CA before posting to an *Input* ledger.
- Shipping charged to customers is part of the sale and carries GST; see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify).
- Export orders without GST need different entries; see [zero GST on export orders](/blog/zero-gst-export-orders-shopify).

## FAQ

### What is a GST payable entry?

It records the output tax on a sale as a liability: debit the customer or gateway, credit Sales and the Output CGST, SGST or IGST ledgers.

### What is the order of GST set-off?

IGST credit is used first, against IGST and then CGST and SGST in any order, and must be fully used before CGST or SGST credit. CGST credit can’t pay SGST, and SGST credit can’t pay CGST.

### How do I record GST on a Shopify refund?

Reverse the sale with a credit note: debit Sales returns and the output tax ledgers, and credit the bank or customer.

### Can I claim GST on payment gateway fees?

Generally yes, if the gateway’s invoice carries your GSTIN and appears in GSTR-2B. Your CA should confirm eligibility.

### Does GST Pro post journal entries?

Not into its own books. GST Pro issues invoices and credit notes and produces GSTR-1 and GSTR-3B reports. Its Tally integration can import sales and credit note vouchers into Tally Prime; otherwise your accountant posts the entries from those figures.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [GST Return Due Dates for Online Sellers in India](/blog/gst-return-filing-dates) · [GST on Payment Gateway Fees for Shopify Stores](/blog/gst-on-payment-gateway-charges-shopify).
