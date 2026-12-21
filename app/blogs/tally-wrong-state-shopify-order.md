---
title: "Tally Shows the Wrong State for a Shopify Order? Fix It"
description: "Tally wrong state on a Shopify order? Compare the order’s shipping address with the voucher and party ledger, correct the right one and reload without copies."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "Tally", "Place of Supply", "Accounting", "Troubleshooting"]
keywords: ["tally wrong state shopify order", "tallyprime buyer consignee state different", "igst instead of cgst in tally", "tally party ledger state change"]
readingTime: "8 min read"
cover:
    url: "/blog/tally-wrong-state-shopify-order.webp"
    alt: "Poster reading “Wrong state in Tally?” beside a checklist: Shopify – Telangana; buyer – check; consignee – check; tax – must match"
---

If Tally shows the wrong state for a Shopify order, start with the order’s shipping address. Vouchers imported with [GST Pro](https://apps.shopify.com/gst-invoice-pro) use that address for both the buyer and the consignee. If the two states in Tally don’t match each other, the voucher or the party ledger was probably changed inside Tally after the import.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them. Not connected yet? See [how to connect GST Pro to Tally](/blog/gst-pro-tally-integration).

**Steps checked against [GST Pro’s Tally guide](https://docs.gstproindia.com/docs/tally-integration-9519b782-dc30-473c-8bb7-9cc026bd18a8), [TallyPrime’s help on GST sales](https://help.tallysolutions.com/tally-prime/gst-regular-sales/gst-sales-tally/) and [section 10 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao sells kurtas and bed linen from Bengaluru as Saanjh Cotton Co. While checking December, her bookkeeper opened a voucher for a kurta order sent to Hyderabad. The consignee said Telangana. The buyer said Karnataka. The tax was CGST and SGST, but the GST invoice the customer received showed IGST.

Was the order wrong, the invoice wrong, or only Tally?

## Compare four places, in this order

Open all four for the same order and write down the state in each.

| Where | What to look at |
| --- | --- |
| 1. Shopify order | State in the shipping address, then the billing address |
| 2. GST Pro invoice | State, and whether tax is IGST or CGST + SGST |
| 3. Tally voucher | State under **Buyer** and under **Consignee**, on the **Party Details** screen |
| 4. Tally party ledger | **State** under **Mailing Details** |

The first place that’s wrong is the one to fix.

| What you find | What it means |
| --- | --- |
| Shopify’s shipping state is wrong | The customer or your team entered it wrongly. Fix the order first |
| Shopify is right, the invoice is wrong | Check GST Pro’s address and tax settings |
| Both are right, but Tally differs | The voucher or ledger was changed in Tally |
| Buyer and consignee differ in Tally | Usually a change in Tally, or an entry typed by hand |
| All four agree, but billing is another state | Nothing may be wrong. Read the bill-to-ship-to section |

If the consignee isn’t on screen, press **F12 (Configure)** in **Party Details** and set **Provide separate Buyer and Consignee details** to **Yes**.

## Which state should it be?

The state decides the tax. If the place of supply is your own state, it’s CGST and SGST. If it’s another state, it’s IGST.

For goods you send to a customer, section 10 of the IGST Act generally points to where delivery ends. For a buyer who isn’t registered for GST, it points to the address recorded on the invoice. So for an ordinary parcel, the delivery state is normally the right one, and that’s GST Pro’s default too. [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained) has worked examples.

## Fix the Shopify order if the address was wrong

1. Open the order in Shopify.
2. In the shipping address section, open the menu and click **Edit shipping address**.
3. Correct the state and PIN code, check the tax shown in the **Summary** card and click **Save**.

Shopify [recalculates tax only on unfulfilled orders](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details), and it doesn’t let you edit the billing address after an order is placed.

If the shipping address is right but the GST invoice has the wrong split, look at **Settings → Addresses** and **Settings → Taxes → Tax Split Method** in GST Pro. [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify) walks through each cause.

## Tally wrong state on a Shopify order: fix it in Tally

If Shopify and the GST invoice agree, leave them alone and correct Tally. Take a backup first.

### Correct the party ledger

Tally fills a voucher’s party details from the ledger you select. An old state there can keep coming back whenever someone reselects the party.

1. Press **Alt+G (Go To)**, then choose **Alter Master → Ledger**.
2. Select the party.
3. Under [**Mailing Details**](https://help.tallysolutions.com/ledgers-in-tallyprime/), correct the **State** and PIN code.
4. Press **Ctrl+A** to save.

Is that ledger shared by many customers, such as one called “Online sales customers”? Then don’t set it to one buyer’s state. Correct the state in the voucher instead, and ask your accountant how the shared ledger should be set up.

### Correct the voucher

1. Open the sales voucher and go to its **Party Details** screen.
2. Fix the state for the buyer, the consignee or both, and check **Place of Supply**.
3. Check the tax ledgers. TallyPrime’s help says to use **CGST and SGST/UTGST for local sales** and **IGST for interstate sales**. Changing the state alone may leave the old tax ledgers in place.
4. Press **Alt+A** to view the tax analysis, and compare the amounts with the GST invoice.
5. Press **Ctrl+A** to save.

For IGST to calculate, Tally’s [FAQ](https://help.tallysolutions.com/india-gst-faq-tally/) says the party’s state must differ from your company’s state, and the tax ledger’s type must be Integrated Tax.

### See who changed it

If **Edit Log** was on, open the voucher or ledger in alteration mode and press **Alt+Q**. The [log lists each version](https://help.tallysolutions.com/edit-log-for-masters-transactions/) with the activity, username, date and time. It only covers changes made after Edit Log was turned on.

## Reload one order without a duplicate

Reload if the Shopify order itself changed, or if you’d rather start from a clean voucher.

1. Back up your Tally data.
2. Find the existing voucher and note its number and amount. Ask your accountant whether to delete it or keep it. GST Pro’s guide doesn’t say that a reload replaces a voucher that’s already there.
3. From the Gateway of Tally, open **GST Pro → Single Loader**.
4. Enter the order name exactly as Shopify shows it, with its prefix, such as `#1042`, and press **Enter**.
5. Search for the order again. You should have **one** sales voucher, plus credit notes only if there was a refund.

Single Loader brings in the credit notes for that order as well, so count those too. For wider gaps, see [Tally not matching Shopify sales](/blog/tally-not-matching-shopify-sales).

**Already filed GSTR-1 for that month?** Stop and check what was reported before you change the books. If the return was right and only Tally was wrong, the books need correcting. If the return was wrong as well, see [fixing a mistake in GSTR-1 after filing](/blog/amend-gstr-1-gstr-1a) and speak to your CA.

## Bill-to-ship-to: when two states are correct

A registered boutique in Pune may ask you to deliver straight to its customer in Goa. Here the buyer’s state and the consignee’s state really are different.

Section 10(1)(b) treats the goods as received by the person who gave the direction. The place of supply is that person’s principal place of business: Maharashtra in this example, not Goa.

Two things need a manual check:

- **The buyer in Tally.** The import uses the shipping address for both parties, so the buyer will show Goa. Your accountant should enter the boutique’s own state and GSTIN under **Buyer**, and keep the delivery address under **Consignee**.
- **The tax.** TallyPrime’s help says the consignee’s place of supply decides whether a sale is local or interstate. For a sale under section 10(1)(b), that can differ from the law. Check **Place of Supply** and the tax ledgers by hand.

GST Pro’s tax split also follows the shipping address by default. Read [bill-to-ship-to orders under GST](/blog/bill-to-ship-to-gst-shopify) before you bill one, and ask your CA to confirm the treatment.

## How Ananya handles it now

Shopify and the GST invoice both said Telangana, so the fault was in Tally. The customer had an older ledger from a Bengaluru address. Someone had reselected that party while fixing a spelling mistake, and the voucher took Karnataka from it.

Her bookkeeper updated the ledger’s state, corrected the buyer in the voucher, switched the tax to the IGST ledger and compared the total with the invoice. GSTR-1 for December hadn’t been filed.

Now nobody retypes parties in imported vouchers. If a detail is wrong, they check the Shopify order first. Before closing the month, they compare IGST and CGST + SGST totals in Tally with GST Pro’s report, because a wrong state shows up there even when total sales agree.

## FAQ

### Which address does GST Pro send to Tally?

The order’s shipping address, for both the buyer and the consignee.

### Why does Tally show CGST and SGST for an interstate order?

The party’s state in the voucher or ledger may match your company’s state, or the local tax ledgers were selected. Correct the state, then select the IGST ledger.

### Can I import the order again to fix the state?

Yes, with **Single Loader**. Check afterwards that the order has only one sales voucher.

### The totals match. Does the wrong state still matter?

Yes. The total can be the same while the tax sits under the wrong head, and IGST is reported separately from CGST and SGST. Ask your CA how to correct anything already filed.

**Related:** [Connect GST Pro to Tally and Import Shopify Sales](/blog/gst-pro-tally-integration) · [Tally Not Matching Shopify Sales? Check These First](/blog/tally-not-matching-shopify-sales) · [Bill-to-Ship-to Orders Under GST](/blog/bill-to-ship-to-gst-shopify) · [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify)
