---
title: "Credit Note Number Same as the Invoice Number?"
description: "The credit note number series GST law asks for is consecutive and unique for the year. What Rule 53(1A), GSTR-1 and GST Pro do, and what to ask your CA."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Credit Notes", "Invoice Numbers", "GST Pro", "GSTR-1"]
keywords: ["credit note number series gst", "credit note number same as invoice number", "rule 53 credit note", "credit note serial number"]
readingTime: "7 min read"
cover:
    url: "/blog/credit-note-number-series-gst.webp"
    alt: "Poster reading “Credit note same number?” beside a checklist: number – consecutive; unique – each year; max – 16 characters; same number? – ask your CA"
---

The credit note number series GST law asks for must be consecutive, no longer than 16 characters and unique for the financial year. The rule doesn’t say whether a credit note may share its invoice’s number, so if yours does, show your CA a sample and get their answer in writing. This guide has the exact rule, where the number turns up in GSTR-1, and the questions to ask.

It matters if you use [GST Pro](https://apps.shopify.com/gst-invoice-pro), because its credit notes carry the same number as the invoice they reverse. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), [Rule 53 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) and the [GST portal’s GSTR-1 guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao’s Saanjh Cotton Co. in Bengaluru sold 12 bedsheets to a boutique in Kochi on invoice SC/26-27/0412. Four came back, so she refunded them in Shopify and sent the credit note. The boutique’s accountant replied with a question: why does the credit note also say SC/26-27/0412? Ananya had assumed that was how it worked. Now she wasn’t sure.

## What the credit note number series GST rule says

[Rule 53(1A)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) lists what a credit or debit note must contain. Clause (c) covers the number. It must be:

- a **consecutive serial number**;
- **16 characters or fewer**;
- made of letters, numbers, hyphens and slashes;
- in **one or multiple series**;
- **unique for a financial year**.

[Rule 46(b)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) uses the same words for tax invoices.

Clause (g) is separate. The note must also show the serial number and date of the invoice it relates to. So the rule asks for two things: the note’s own serial number, and a reference to the original invoice.

Neither rule says in so many words that a credit note needs a different series from your invoices, or that it can reuse an invoice’s number. That gap is what your CA has to fill.

## Where the number shows up

| Place | What the official source says |
| --- | --- |
| GSTR-1, Table 9B | You enter a Debit/Credit Note No., and the [portal’s guide](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) says it should be unique for the financial year |
| Duplicate checks | A [2021 GSTN advisory](https://tutorial.gst.gov.in/downloads/news/advisoryonhsnandgstr1.pdf) says an invoice, credit note or debit note must be unique across a financial year, and a repeated record number is rejected |
| GSTR-1, Table 13 | Documents issued in the period, including credit notes, with total, cancelled and net counts |
| E-invoice portal | The [IRN is built from](https://einv-apisandbox.nic.in/irn.html) your GSTIN, financial year, document type and document number |

Two details help here.

**The document type is recorded separately on the e-invoice portal.** An invoice is INV and a credit note is CRN. The type is part of what makes each IRN, so the portal treats them as different documents. That tells you how the system works, not whether your numbering meets Rule 53(1A).

**Small B2C refunds have no credit note table.** Refunds on ordinary B2C orders are netted into the B2C Small figures, so their note numbers don’t get entered in Table 9B. Notes to buyers with a GSTIN do. If you sell wholesale, start with those.

## What GST Pro does

GST Pro has no separate setting for a credit note series. A credit note uses the same number as its invoice. If the invoice is SC/26-27/0412, so is the credit note.

A few related points come from its [credit notes doc](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443):

- **One credit note covers all the refunds on an order.** Two refunds in different weeks don’t make two notes.
- **It’s created from the payment status.** Refunded, partially refunded and voided orders get one.
- **The invoice is kept.** It isn’t deleted or stamped as cancelled.

We’re not going to tell you this is or isn’t compliant. It depends on how your CA reads “consecutive” and “unique”, and on how your returns are filed.

### Don’t change only the printed number

You could edit the credit note template so it prints “CN-” in front of the number. Don’t do that on its own. The PDF would then show one number while your reports carry another, and your buyer’s records wouldn’t match your GSTR-1. A mismatch is harder to explain than a shared number.

### Check the format while you’re there

If you use Shopify’s order numbers, your documents may be numbered `#1450`. The hash sign isn’t in the list of characters the rules allow. Set a proper format under **Settings → Invoice number & formatting** in GST Pro. The [invoice number doc](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) has the fields, and our guide to [GST Pro invoice numbers](/blog/gst-pro-invoice-numbers) explains starting numbers. Agree any mid-year change with your CA first.

## What to ask your CA

Send one invoice, its credit note and the credit note section of your GSTR-1 report. Then ask:

1. Is it acceptable for our credit notes to carry the invoice’s number, given Rule 53(1A)(c)?
2. Does your answer change for B2B notes, which appear one by one in Table 9B?
3. How should we fill the **Credit Note** row in Table 13? Shared numbers won’t run in order: this month’s could be 0412, 0437 and 0460.
4. If an order is refunded twice, in two different months, how do you want that recorded?
5. If we need a separate series, which system will issue the notes?

GST Pro’s automatic filing [doesn’t generate Table 13](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-1643baef-046b-4486-84d4-1839a7b5cebc), so you or your CA enter it on the portal either way.

## If your CA wants a separate series

GST Pro can’t produce one, so the notes with their own numbers need to come from another system, usually the accounting software your CA already uses. To keep that clean:

1. **Pick one source for credit notes.** The note the buyer receives and the note in GSTR-1 must be the same document with the same number. GST Pro’s reports list its own notes under the invoice’s number, so your CA has to replace those before filing.
2. **Use a short prefix**, such as `CN/26-27/001`. That’s 12 characters.
3. **Quote the original invoice number and date** on every note.
4. **Use GST Pro’s list as the checklist.** **Orders → Credit Notes** shows every refunded, partially refunded and voided order, so you can tick each one off.
5. **Don’t send the customer both versions.** If automatic credit note emails are on, turn them off under **Automation**.
6. **Start on a clean date**, ideally April 1, and leave notes already filed as they are unless your CA says otherwise.

For how the original invoice and refund fit together, see [credit notes for Shopify refunds](/blog/gst-pro-credit-notes-refunds). For which event needs which document, see [revised invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

## How Ananya handles it now

She sent her CA the Kochi invoice, its credit note and November’s report, with the five questions above. Because only a handful of notes a month go to buyers with a GSTIN, the CA chose to issue those from the accounting software with a CN prefix. The CA also decided how the rest would be counted in Table 13.

Ananya turned off automatic credit note emails and told the boutique which document to use. Each month she compares the CA’s list with GST Pro’s **Credit Notes** tab before anything is filed. The written answer sits in her GST folder, ready for next year.

## FAQ

### Can a credit note have the same number as the invoice?

Rule 53(1A) asks for a consecutive number that’s unique for the financial year, and doesn’t mention sharing an invoice’s number. Ask your CA to confirm for your returns.

### Can I set a separate credit note series in GST Pro?

No. There’s no such setting, and a credit note uses its invoice’s number.

### How long can a credit note number be?

Up to 16 characters: letters, numbers, hyphens and slashes. `CN/26-27/001` fits.

### Does the credit note have to mention the original invoice?

Yes. Rule 53(1A)(g) asks for the serial number and date of the tax invoice it relates to.

### Does the credit note series restart every year?

The number has to be unique within a financial year, so many businesses put the year in the prefix and restart on April 1.

**Related:** [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [Revised Tax Invoice and Credit Notes on Shopify](/blog/revised-tax-invoice-credit-note-shopify) · [Skipped GST Invoice Numbers: Are Gaps a Problem?](/blog/skipped-gst-invoice-numbers) · [GST on Exchange Orders: Invoice and Credit Note](/blog/gst-exchange-orders-shopify)
