---
title: "IGST Instead of CGST and SGST on Shopify? Fix It"
description: "Local Shopify order showing IGST instead of CGST and SGST? Check Shopify’s default India tax regions, your home State, draft order addresses and GST Pro settings."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "GST Pro"]
keywords: ["igst instead of cgst sgst shopify", "same state igst charged", "change home state cgst sgst shopify", "shopify india tax regions"]
readingTime: "7 min read"
cover:
    url: "/blog/igst-instead-of-cgst-sgst-shopify.webp"
    alt: "Poster-style cover: “IGST on a local order?” beside a Bengaluru to Bengaluru order expected to carry CGST and SGST but showing IGST"
---

A Bengaluru customer ordered two kurtas from Ananya’s Bengaluru store, and the order showed IGST. Both buyer and seller were in Karnataka, so it should have carried CGST and SGST. When a same-State order shows IGST, or an out-of-State order shows CGST and SGST, the cause is usually in setup: which State Shopify treats as home, the address on the order, or the business details in your invoice app. Here’s how Ananya traced hers.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/) on December 11, 2026, and [Shopify’s India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) and [section 10 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html).**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. A few weeks earlier she had updated her tax rates in Shopify. Then a local order came in: billed and delivered to Bengaluru, with “IGST” on the order where she expected CGST and SGST.

The customer paid the right total, so nobody complained. But her CA reports IGST and CGST + SGST separately, and a local sale booked as IGST lands in the wrong column. She wanted to know whether one order was wrong or every local order since the change.

## What should the order show?

The short version: a sale where your State and the place of supply are the same carries CGST + SGST in equal halves; a sale across a State border carries IGST at the full rate. For goods sold to unregistered buyers, which is most Shopify orders, section 10(1)(ca) of the IGST Act makes the place of supply the buyer’s address recorded on the invoice. If no address is recorded, it’s your own location. Recording just the buyer’s State counts as recording the address.

Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) covers the rules, including what happens when the billing and delivery addresses differ. The rest of this post is about why the setup gets it wrong.

## Cause 1: Shopify’s default regions treat Karnataka as home

Shopify can’t show CGST and SGST as two tax lines. Its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says you can’t set multiple tax line items, so you charge the combined amount for in-State sales instead. Its default setup, which it calls only a starting point, is:

| Shopify tax | Default | Behaviour |
| --- | --- | --- |
| Country tax | CGST 9% | Applies to all orders |
| Every State except Karnataka | IGST 18% | Instead of the 9% federal tax |
| Karnataka | SGST 9% | Added to the 9% federal tax |

So the defaults assume a Karnataka seller. If your business is in Maharashtra, Tamil Nadu or anywhere else and you kept them, every local order shows IGST and every Karnataka order shows CGST + SGST.

**Fix:** in your Shopify tax settings (**Settings > Taxes and duties**), regional rates are set per State under **Regions**. Shopify’s own example, for a Maharashtra seller, sets Maharashtra to SGST “added to” the federal tax and changes Karnataka to IGST “instead of” the federal tax, like every other State. Do the same for your home State, at your own rates.

## Cause 2: your home State’s region was changed

This was Ananya’s cause. When she updated rates, she copied the IGST row across every State, Karnataka included. Karnataka now charged IGST “instead of” the federal tax, like the rest, so Bengaluru orders showed IGST.

**Check:** open your home State’s region. It should be SGST, added to the federal (CGST) tax. Every other State should be IGST, instead of the federal tax.

Also check that no region is set to “compounded on top of”. Shopify’s guide warns that “added to” and “compounded on top of” both increase the tax applied, so on the wrong State they change the amount charged, not just the label.

## Cause 3: the order’s address isn’t what you think

For orders you create yourself, Shopify’s [draft order guide](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) says tax is based on your store’s tax settings and the customer’s shipping address. Without a shipping address, the billing address is used.

That matters for WhatsApp or phone orders you build as draft orders. If you pick a returning customer whose saved address is in another State, the draft order taxes that State, even if this parcel goes to Bengaluru. Before sending the draft order invoice, check the shipping address, especially the State, and correct it.

The same check applies when a customer enters a wrong or missing State at checkout. The State on the order is what both Shopify and your invoice work from.

## Cause 4: billing and delivery in different States

A customer billed in Bengaluru may send a gift to Kochi. An IGST line on that order isn’t necessarily a setup error: which address decides the place of supply when the two differ is a rule, not a setting. Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) explains it with CBIC’s clarification. For B2B orders where a buyer directs delivery elsewhere, see [bill-to-ship-to orders](/blog/bill-to-ship-to-gst-shopify).

## Cause 5: the business details in GST Pro

Shopify’s tax lines are one record; the GST invoice is another. [GST Pro](https://apps.shopify.com/gst-invoice-pro) takes your business details from its own settings. Per its [invoice template docs](https://docs.gstproindia.com/docs/customize-the-invoice-template-and-its-fields-299e5335-11b6-4d9e-911e-47fae415c4fa), your legal name and GST number come from **Settings → General**, and your store address from **Settings → Addresses**.

**Check:** the GSTIN in **Settings → General** belongs to your home State, and the store address in **Settings → Addresses** is in that State. If you invoice from more than one GSTIN, each location needs its own GST number: under **Settings → Locations** (turn on **My store has multiple GST Numbers**) or **Settings → Addresses**, depending on which page your settings show.

When the billing and shipping States differ, **Tax Split Method** in GST Pro’s [tax settings](https://docs.gstproindia.com/docs/tax-settings-242f8448-4268-4faf-9cbf-9e0fea618cb0) decides which one is used. The default is the shipping address. After any change, test both cases yourself (below).

## How Ananya handles it on Shopify

- **Fixed the region:** she set Karnataka back to SGST added to the federal tax, and left every other State on IGST instead of it.
- **Checked GST Pro:** the GSTIN in **Settings → General** and the address in **Settings → Addresses** were both Karnataka.
- **Draft orders:** before sending one, she confirms the shipping State matches where the parcel is going.
- **Two-order test:** she placed a test order to a Bengaluru address and one to Kochi. The first showed CGST + SGST and the second IGST, in Shopify and on the GST invoice.
- **Orders already placed:** she listed the local orders since the rate change and sent them to her CA, who decides how to correct the tax heads already reported.

If your same-State orders show IGST, run the same two-order test after each fix, before month-end.

If the order was collected from your store, see [which GST applies to store pickup](/blog/gst-store-pickup-orders-shopify).

If a buyer in a Union Territory questions the IGST, see [when UTGST applies](/blog/utgst-shopify-orders).

For the rest of the setup, including rate overrides and shipping tax, see [setting up Shopify taxes for India](/blog/shopify-tax-settings-india).

## FAQ

### Buyer and seller are in the same State, but IGST was charged. Why?

Usually Shopify’s tax regions. Its defaults treat Karnataka as the home State, so a seller elsewhere who kept them gets IGST on local orders. Check that your home State is set to SGST added to the federal tax.

### How do I change the home State to CGST and SGST in Shopify?

In **Settings > Taxes and duties**, under **Regions**, set your State to SGST “added to” the federal (CGST) tax, and set the other States, Karnataka included, to IGST “instead of” it.

### Why does a draft order show IGST for a local customer?

Draft orders are taxed on the customer’s shipping address, or the billing address if there’s none. Check that the address on the draft order is in your State.

### Customer’s billing address is local but delivery is in another State. Which tax applies?

That depends on which address decides the place of supply, which CBIC has clarified for this case. Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) covers it with the source.

### Where does GST Pro take my State from?

Your GST number is set in **Settings → General** and your store address in **Settings → Addresses**. Check both are in your home State.
