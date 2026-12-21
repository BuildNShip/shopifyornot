---
title: "Does a GST Invoice Need a Signature?"
description: "Does a GST invoice need a signature? Rule 46 asks for one, except on electronic invoices. What a signature image counts for, and how to add it in GST Pro."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GST Invoice", "Digital Signature", "GST Pro"]
keywords: ["signature on gst invoice", "digital signature on gst invoice", "computer generated invoice signature not required", "gst invoice without signature"]
readingTime: "7 min read"
cover:
    url: "/blog/signature-on-gst-invoice.webp"
    alt: "Poster reading “Signature needed?” beside a checklist: paper – sign it; electronic – exempt; image – not digital; unsure? – ask your CA"
---

A paper GST invoice needs a signature. An electronic invoice issued under the Information Technology Act, 2000 doesn’t. That’s the short answer on the signature on a GST invoice, and both halves come from Rule 46 of the CGST Rules.

The confusing part is the picture of a signature that many stores put on their PDFs. It looks signed, but it isn’t a digital signature.

**Steps checked against [Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html), [Rule 49](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule49_v1.00.html) and [Rule 53](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule53_v1.00.html) of the CGST Rules, the [Controller of Certifying Authorities’ FAQ](https://cca.gov.in/faq.html) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co., Bengaluru, emails a PDF invoice for every order. A hotel in Mysuru bought 40 bedsheets, and its accounts team wrote back: “Invoice is not signed. Please send a signed and stamped copy.”

Her PDF said “This is a computer generated invoice”. She wasn’t sure whether that line settled it, or whether she had to print and sign every invoice from now on.

## What the rule says about a signature on a GST invoice

Rule 46(q) lists the “signature or digital signature of the supplier or his authorised representative” among the details on a tax invoice. So there are two ways to meet it: sign by hand, or sign digitally.

A later proviso to the same rule removes the requirement for an **electronic invoice** issued in line with the Information Technology Act. It was added by [Notification 74/2018](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-74-central-tax-english-2018.pdf).

| Document | Signature in the rule? | Exception for electronic copies? |
| --- | --- | --- |
| Tax invoice | Yes, Rule 46(q) | Yes |
| Bill of supply | Yes, Rule 49(h) | Yes |
| Credit or debit note | Yes, Rule 53(1A)(i) | Not in Rule 53 itself |

The third row is easy to miss. The [GST Council’s flyer on invoices](https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Tax_Invoice_and_other_new.pdf) uses wider words, “electronic invoice, bill of supply, ticket or any such document”, but Rule 53 has no matching line. Ask your CA how they want your credit notes signed.

A stamp or company seal isn’t in the Rule 46 list. A buyer may still ask for one under their own accounts policy.

## Is an emailed PDF an “electronic invoice”?

Many sellers work on that basis. But Rule 46 doesn’t define the term or name file types, so we can’t tell you that a plain PDF always qualifies. It’s a fair question for your CA, along with these:

1. Does our emailed PDF need a signature?
2. What about the copy we print and put in the parcel?
3. Do credit notes need one?

If you hand over paper and have no clear answer, signing it is the simple choice.

### If your invoice has an IRN

“Electronic invoice” in the proviso is not the same phrase as the **e-invoice** you register on the government portal. The portal adds its own digital signature and QR code. On whether you must sign as well, the [GSTN’s e-invoice FAQ](https://www.gstn.org.in/assets/mainDashboard/Pdf/GST%20e-invoice%20System%20-%20FAQs%20-%20Version%201.4%20Dt.%2030-3-2021.pdf) (version 1.4, 2021) says:

- You don’t need your own digital signature certificate to report the invoice.
- For the copy you give the buyer, the signature question is governed by Rule 46.

So the same rule and the same exception apply. Buyers can check the code itself with our guide to [verifying an e-invoice QR code](/blog/e-invoice-qr-code-verification).

## Signature image, digital signature, or signed by hand?

| | What it is | What it proves |
| --- | --- | --- |
| **Signed by hand** | Ink on the printed copy | A person signed that sheet |
| **Digital signature** | Made with a certificate from a licensed Certifying Authority | Who signed, and whether the file changed since |
| **Image of a signature** | A JPG or PNG placed on the PDF | Nothing that software can check |

The Controller of Certifying Authorities, which licenses the issuers, explains the difference in its FAQ. There’s no “specimen” digital signature, because it changes with the content of each document. A picture is the same on every invoice.

That doesn’t make an image useless. It tells the buyer who’s responsible, and some accounts teams accept it. Don’t call it a digital signature, though. If a buyer asks for a “DSC-signed invoice”, an image won’t meet the request.

An image can also be copied from any PDF you send. Use one made for invoices, not the signature you use at the bank.

## Does “computer generated invoice” replace the signature?

Not by itself. That line isn’t in Rule 46, and adding it doesn’t create an exception. What matters is whether the invoice was issued electronically in the way the proviso describes. The line only explains to the reader why there’s no signature.

It’s still worth keeping on unsigned PDFs, because it answers the question before the buyer asks.

## Add a signature in GST Pro

We’re a Shopify agency running stores for Indian brands, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) is the GST invoice app we build and use across them. It prints an image of your signature.

1. Sign on white paper, take a clear photo or scan, and crop it close. Save it as a JPG or PNG **under 1 MB**.
2. In GST Pro, go to **Settings → General**.
3. Under **Signature Image**, click **Upload Image**. If one is already there, remove it first with the red bin button.
4. Go to **Templates**, open the **Invoice** tab and click **Customize** on the active template.
5. Open **Order Totals → Signature** and turn on **Show Signature**.
6. Check the preview and click **Save**.

Uploading isn’t enough. The [signature doesn’t print](https://docs.gstproindia.com/docs/store-details-logo-and-signature-e3fe451b-34d7-49ec-ae3e-b83e11e40c38) until **Show Signature** is on.

Three things to know:

- **The “computer generated” line disappears.** The **Disclaimer Note** in the footer is [hidden automatically](https://docs.gstproindia.com/docs/customize-a-template-without-code-299e5335-11b6-4d9e-911e-47fae415c4fa) when a signature shows.
- **Each document has its own template.** For credit notes, open the **Refund** tab and look for the signature setting there too. Names vary between templates, so use **Search settings**.
- **It’s an image, not a certificate.** GST Pro’s documentation doesn’t describe signing PDFs with a digital signature certificate.

If your company name or GSTIN is missing as well, [fix those first](/blog/company-name-gstin-missing-invoice). A signature won’t make up for them.

### If a buyer insists on a digital signature

1. Get a Digital Signature Certificate from a [licensed Certifying Authority](https://cca.gov.in/faq.html).
2. Download the invoice PDF for that order.
3. Sign the file with PDF software that supports your certificate.
4. Send that signed file, and don’t edit or re-save it afterwards. A changed file no longer matches its signature.

This is manual work, so keep it for the few buyers who need it.

## A reply you can send

> Thanks for checking. This invoice was issued electronically, so it doesn’t carry a handwritten signature. Rule 46 of the CGST Rules doesn’t require one on an electronic invoice issued under the IT Act, 2000. If your process needs a signed copy, tell us whether you need ink or a digital signature and we’ll send it.

Agree the wording with your CA first, since it states your position on your own invoices.

## How Ananya handles it now

She asked the hotel what it really needed. Their policy was a signed copy for any bill above a set amount, so she printed that invoice, signed it and sent it with the next delivery.

Then she turned on **Show Signature** with a signature image made for invoices. It has cut down the queries, and she knows it isn’t a digital signature. Her CA wrote down one rule for the team: emailed invoices go out as they are, and paper invoices for business buyers are signed by hand.

Uploaded one and it doesn’t print? See [logo or signature not showing](/blog/gst-invoice-logo-not-showing).

## FAQ

### Is a GST invoice valid without a signature?

Rule 46 doesn’t require a signature on an electronic invoice issued under the IT Act, 2000. On paper, the signature is one of the listed details. Ask your CA which one your invoices are.

### Is a scanned signature a digital signature?

No. A digital signature is made with a certificate and changes with each document. A scan is only a picture.

### Does an e-invoice with an IRN need a signature?

The GSTN’s FAQ says it’s governed by Rule 46, which has the same exception for electronic invoices. You don’t need your own certificate to register one.

### Do I need a company stamp on a GST invoice?

A stamp isn’t in the Rule 46 list. Some buyers ask for it under their own policy.

### Who can sign a GST invoice?

The supplier or an authorised representative. If a staff member signs, ask your CA how to record that authority.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [Company Name or GSTIN Missing on Your GST Invoice](/blog/company-name-gstin-missing-invoice) · [Verify an E-Invoice QR Code and IRN](/blog/e-invoice-qr-code-verification)
