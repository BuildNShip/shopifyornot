---
title: "How to Fix a Mistake in GSTR-1 After Filing"
description: "GSTR-1 amendment explained: when to use GSTR-1A, how to fix a wrong GSTIN, a wrong State or a missed invoice in a later GSTR-1, and the time limits that apply."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "GSTR-1", "GST Pro"]
keywords: ["gstr-1 amendment", "how to amend gstr 1", "gstr-1a", "wrong gstin in gstr-1"]
readingTime: "8 min read"
cover:
    url: "/blog/amend-gstr-1-gstr-1a.webp"
    alt: "Poster-style cover: “Filed it wrong?” beside rows for a wrong GSTIN, a wrong State and a missed invoice, with November 30 as the last date to fix them"
---

Five days after filing October’s GSTR-1, Ananya found three mistakes in it. A GSTR-1 amendment can fix all three, but not in the same place: some go into GSTR-1A before GSTR-3B is filed, and one has to wait for the next month’s GSTR-1. Here’s which fix goes where, and the deadlines behind them.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her CA filed October 2026’s GSTR-1 on November 11. On November 16 the Kochi boutique called: its wholesale invoice wasn’t showing up on the portal. The boutique’s GSTIN had been mistyped on the order, and the wrong number belonged to another registered business, so nothing flagged it. While checking, her bookkeeper found two more errors. A prepaid kurta order delivered to Kerala was reported under Tamil Nadu, and one invoice to the Pune boutique was missing from the return.

October’s GSTR-3B wasn’t filed yet. She needed to know which mistakes could still be fixed for October, which had to wait, and whether any would cost interest.

## Can you correct GSTR-1 after filing?

Yes. [Section 37(3) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) says a registered person who discovers an error or omission in filed GSTR-1 details must rectify it. If the mistake meant tax was underpaid, they pay the tax and any interest. You can’t refile a GSTR-1; you correct it through one of two routes:

| Route | When | What it can fix |
| --- | --- | --- |
| **GSTR-1A** for the same month | After GSTR-1 is filed, before that month’s GSTR-3B | Add missed records; amend records from that month’s GSTR-1, except the buyer’s GSTIN |
| **Amendment tables** in a later GSTR-1 | Any later month, within the time limit | Records from earlier months, including the buyer’s GSTIN |

## How does GSTR-1A work?

GSTR-1A was added by a proviso to [Rule 59(1) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter8/rule59_v1.00.html) (Notification 12/2024–Central Tax, July 10, 2024). It lets you, at your option, amend or add outward supplies for a tax period after filing GSTR-1 but before filing GSTR-3B for that period. The portal’s [GSTR-1A FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_Creation_of_Outward_Supplies_Return_in_GSTR-1A.htm) adds the working details:

- for monthly filers, it opens on the 11th or the day GSTR-1 is filed, whichever is later, and closes when GSTR-3B for the month is filed;
- it’s optional, and can be filed only once per period;
- the recipient’s GSTIN can’t be amended in it, only in a later GSTR-1;
- the corrected values auto-populate GSTR-3B;
- if you save records in GSTR-1A but don’t file it, the portal won’t let you file GSTR-3B until you file, delete or reset it.

GSTR-1A has mattered more since mid-2025. GSTN’s [advisory on GSTR-3B](https://www.gst.gov.in/newsandupdates/read/606) made the liability auto-populated from GSTR-1, GSTR-1A or IFF non-editable from the July 2025 tax period. So you can no longer quietly correct a wrong figure in GSTR-3B. You fix the outward supply in GSTR-1A first, as our guide to [filing GST returns online](/blog/how-to-file-gst-return-online) explains.

## Which fix goes where for Ananya?

Example: the three errors in Saanjh’s October return, with round taxable values.

| Mistake | Taxable value | Fix | When |
| --- | --- | --- | --- |
| Pune boutique invoice missing | ₹40,000 | Add it to the B2B table in October’s GSTR-1A | Before October’s GSTR-3B |
| Kerala kurta order reported under Tamil Nadu | ₹2,000 | Amend the B2C (Others) rows in October’s GSTR-1A | Before October’s GSTR-3B |
| Kochi boutique invoice under the wrong GSTIN | ₹60,000 | **9A – Amended B2B Invoice** in November’s GSTR-1 | November GSTR-1, due December 11 |

Her CA filed October’s GSTR-1A on November 18 and GSTR-3B on November 19. The missed Pune invoice came into October’s liability on time, so no interest applied. The Kerala fix changed only which State got the IGST, not the amount.

### Why can’t the GSTIN wait for GSTR-1A?

The portal doesn’t allow it. The GSTR-1A FAQ says the recipient’s GSTIN can be amended only through the GSTR-1 of a following tax period. In November’s GSTR-1, her CA opens the **9A – Amended B2B Invoice** tile, picks the financial year, enters the original invoice number and corrects the details. The [GSTR-1 user manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) notes that you pay tax in the amending period only on the differential liability. Here, the tax doesn’t change, only who it’s reported against.

### What happens to the buyer’s credit?

Until the amendment is filed, the Kochi boutique can’t see the invoice or claim the credit. Per GSTN’s [IMS FAQs](https://tutorial.gst.gov.in/userguide/returns/FAQ_IMS_Dashboard.htm), suppliers’ records and their amendments reach buyers through the [Invoice Management System](/blog/gst-invoice-management-system-ims), so the corrected record reaches the boutique once November’s GSTR-1 is filed. The business that wrongly received it should raise it with its own CA.

## What if GSTR-3B is already filed?

Then GSTR-1A is closed for that month, and corrections go into the amendment tables of a later GSTR-1. The [GSTR-1 user manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) lists them:

| Table | Amends |
| --- | --- |
| **9A** | B2B invoices, B2C (Large) invoices and export invoices from earlier periods |
| **9C** | Credit and debit notes, registered and unregistered |
| **10** | B2C (Others) from earlier periods |
| **11A / 11B** | Advances received and their adjustment |

For B2C (Large), the manual says you can’t amend the place of supply of an invoice already furnished. For B2C (Others), you pick the original month and original State, and the portal’s [Table 10 help](https://tutorial.gst.gov.in/contextualhelp/Einv/B2CSA.htm) offers **ADD POS** for a State that wasn’t in the original return. That help page also says the complete details of B2C (Others) can be amended only once. Plan a State correction before entering it.

A missed invoice found after GSTR-3B goes into the next GSTR-1 as a new record with its original date. The manual only bars future dates and dates before registration. If tax was underpaid, Section 37(3) adds interest. Interest under [Section 50](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter10/section50_v1.00.html) runs from the day after the tax was due until it’s paid. Our [late fees and interest guide](/blog/gst-filing-charges-late-fees) covers the rate. B2CL and B2CS mix-ups are covered in [B2CL vs B2CS in GSTR-1](/blog/b2cl-b2cs-gstr1-shopify).

## How long do you have to fix it?

Two time limits apply:

- **Rectification:** under the proviso to Section 37(3), no correction is allowed after November 30 following the end of the financial year, or after you file the annual return, whichever is earlier. For Saanjh’s October 2026 errors, that’s November 30, 2027 at the latest.
- **Filing at all:** [Section 37(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) bars GSTR-1 more than three years after its due date. GSTN’s [advisory](https://www.gst.gov.in/newsandupdates/read/607) says the portal enforces this from the July 2025 tax period. See [GST return due dates](/blog/gst-return-filing-dates).

## How Ananya handles it on Shopify

Shopify calculates tax at checkout but [doesn’t issue GST-compliant invoices or file returns](https://help.shopify.com/en/manual/taxes/india-gst). The corrections themselves happen on the GST portal. Ananya’s job is to make sure her records match what gets filed.

In [GST Pro](https://apps.shopify.com/gst-invoice-pro), she:

1. **Fixed the GSTIN at the source.** GST Pro’s docs describe adding a GST number and company name for a B2B customer under **Customers** with **Add B2B Customer**. She corrected the Kochi boutique’s number there and checked it on the order page. GST Pro builds the invoice fresh each time it’s printed, downloaded or sent, so the next copy carries the corrected number. The PDF she’d already emailed didn’t change, so she asked her CA whether to send the boutique a corrected copy. For future wholesale orders, buyers type their own GSTIN, which GST Pro can collect in the cart drawer, at checkout or on POS ([collecting buyer GSTIN](/blog/gst-pro-collect-gstin-b2b)).
2. **Regenerated October’s reports.** She reran **GSTR 1 B2B** and **GSTR 1 Full Report and Summary** from **Reports & Filing** (**Reports** on older versions) and compared them with the filed return, as in [reconciling Shopify with GSTR-1](/blog/reconcile-shopify-gstr1-excel).
3. **Kept the offline CSV for normal months.** GST Pro’s B2B CSV is built for the regular B2B section of the GST Returns Offline Tool ([how it works](/blog/gstr1-b2b-offline-tool-shopify)). GSTR-1A can only be prepared online or through a GST Suvidha Provider, so her CA keyed the October fixes and the 9A amendment directly on the portal. GST Pro’s [Automatic Filing](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) doesn’t generate amendments either. If a push ever ends **Partially saved**, the docs say to fix the rejected records on the portal, not re-upload the month.

If the invoice itself was wrong, such as the wrong value or tax, the fix starts in her books, usually with a credit or debit note. GST Pro prepares a credit note automatically once the order is refunded, partially refunded or voided in Shopify, and lists it under **Orders → Credit Notes**; see [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).

Whatever your setup, check GSTR-1 against your store’s reports before filing GSTR-3B, while every fix except a GSTIN is still cheap.

## Good to know

- **Verify GSTINs before invoicing:** a one-minute [GSTIN check](/blog/verify-gstin-online) would have caught the typo.
- **Wrong tax head:** if a mistake moved a sale between CGST + SGST and IGST, it isn’t a simple amendment. Ask your CA.
- **Buyer rejections:** if a buyer rejects a record in IMS after you file, you amend or re-report it in GSTR-1A or a later GSTR-1.

A refund isn’t a mistake to amend: see [when a later credit note counts](/blog/credit-note-month-cancelled-orders-gst).

If the sale was never invoiced at all, start with [the backdating question](/blog/backdate-gst-invoice-shopify).

## FAQ

### Can I revise GSTR-1 after filing?

You can’t refile it, but you can correct it: through GSTR-1A before that month’s GSTR-3B, or through the amendment tables of a later GSTR-1.

### How do I correct a wrong GSTIN in GSTR-1?

Through Table 9A of a later month’s GSTR-1. GSTR-1A can’t change the recipient’s GSTIN.

### Is GSTR-1A mandatory?

No. It’s optional, filed at most once per period, and only before that period’s GSTR-3B.

### What is the last date to amend GSTR-1?

November 30 after the end of the financial year, or the date you file the annual return, whichever is earlier.

### Do I pay interest on a missed invoice?

If it’s added through GSTR-1A before GSTR-3B, the tax is paid on time. If it’s reported in a later month, interest under Section 50 applies to the late tax.

**Related:** [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [How to File GST Returns Online: GSTR-1 and GSTR-3B](/blog/how-to-file-gst-return-online) · [GST Invoice Management System (IMS) Explained](/blog/gst-invoice-management-system-ims).
