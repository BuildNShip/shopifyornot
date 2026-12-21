---
title: "Store Pickup Orders on Shopify: Which GST Applies?"
description: "GST on store pickup orders in Shopify: when a buyer from another State collects from your shop, is it IGST or CGST and SGST? What the law says and what to check."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Place of Supply", "Store Pickup", "GST Pro"]
keywords: ["gst on store pickup orders", "igst or cgst sgst store pickup", "place of supply customer collects goods", "shopify local pickup gst"]
readingTime: "7 min read"
cover:
    url: "/blog/gst-store-pickup-orders-shopify.webp"
    alt: "Poster reading “Store pickup which GST?” beside a checklist: buyer – other state; collects – at your shop; address – check it; doubt? – ask your CA"
---

GST on store pickup orders is CGST + SGST when the buyer’s address on the invoice is in your State. When a buyer from another State collects from your shop, the answer depends on whether they have a GSTIN and which address the invoice records, and it can be IGST even though the parcel never went to a courier.

The law isn’t fully settled for every pickup case. Below is what it says, where it’s open to reading, and how to check the address Shopify saved before you print the invoice.

**Steps checked against [section 10 of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html), [CBIC Circular 209/3/2024-GST](https://gstcouncil.gov.in/sites/default/files/2024-09/circular-no-209-03-2024.pdf), [Shopify’s pickup in store help](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao of Saanjh Cotton Co. turned on store pickup at her Bengaluru studio. In the first week, two buyers from Kerala used it. One was a shopper visiting Bengaluru, who paid for a kurta online with her Kochi billing address and collected it the same evening. The other was a Kochi boutique with a Kerala GSTIN, whose owner drove over and loaded ten bedsheet sets into a car.

Neither order left Karnataka by courier. Her bookkeeper wanted CGST + SGST on both. Her invoice for the shopper showed IGST.

## GST on store pickup orders: the short table

This assumes your shop and GST registration are in Karnataka.

| Who collects | What the invoice records | Place of supply | Tax |
| --- | --- | --- | --- |
| Karnataka buyer | Karnataka address | Karnataka | CGST + SGST |
| Buyer without a GSTIN | No address or State | Your location | CGST + SGST |
| Buyer without a GSTIN | Only a Kerala address | Kerala, on the plain wording | IGST |
| Kerala buyer with a GSTIN, taking goods home | Kerala GSTIN and address | Kerala, per a CBIC FAQ | IGST |

Take the last two rows to your CA. The buyer pays the same total either way, but the tax goes in a different column on your return.

## Buyers without a GSTIN

Section 10(1)(ca) of the IGST Act covers goods sold to an unregistered person. It overrides the usual rule about where the goods move. The place of supply is:

- the location of the **buyer’s address recorded on the invoice**; or
- **your own location**, if no address is recorded.

Writing only the buyer’s State counts as recording the address.

So the invoice decides it, not the pickup. A Kochi address on the invoice points to Kerala, even if the shopper wore the kurta out of your shop.

### Where it’s open to reading

Circular 209/3/2024 deals with invoices that carry two addresses. It says that when the delivery address differs from the billing address, the **delivery address** decides. Its example is a phone delivered to a home in another State. It doesn’t mention pickup.

Could your shop count as the delivery address on a pickup order? If yes, the place of supply would be your State. If no, the buyer’s Kerala address stands. We haven’t found an official clarification, so ask your CA.

### Can you leave the address off?

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires an unregistered buyer’s name, address, delivery address and State when the taxable value is ₹50,000 or more. Below that, it’s needed if the buyer asks for it. That’s why a walk-in counter bill often has no address.

An online order is different, because you may already hold the billing address. Don’t strip it out to get the tax you prefer. Agree one method with your CA and use it on every pickup.

## Buyers with a GSTIN

Section 10(1)(ca) doesn’t apply here. Section 10(1)(a) does: where a supply involves movement of goods, “whether by the supplier or the recipient”, the place of supply is where that movement ends for delivery to the recipient.

So a boutique collecting in its own car can still be a supply with movement. A [CBIC FAQ from December 2018](https://gstcouncil.gov.in/sites/default/files/2024-02/final-gst-fq-31218.pdf) (chapter 22, question 6) gives almost this case. A Gujarat buyer comes to Mumbai, declares a Gujarat GSTIN, arranges transport and takes the goods home. The FAQ’s answer is that the place of supply is Gujarat.

The FAQ says it’s for training and academic purposes, so don’t treat it as binding. You could also argue that delivery is complete at your counter, which would make it your State. Ask your CA which view to follow, and check with the buyer’s accountant too, since they’ll use your invoice for input credit.

## The invoice is due at collection

Collecting the goods counts as “removal” under [section 2(96) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html), and [section 31](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) wants the tax invoice before or at removal. Have it ready when you hand over the bag.

## What Shopify saves on a pickup order

Shopify’s [pickup page](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store) explains the checkout: the buyer chooses **Pick up**, then a location. It doesn’t say which address is saved as the shipping address, or which one your Indian tax rates are matched to. Test it yourself:

1. Turn on pickup for one location in **Settings > Shipping and delivery > Pickup in store**.
2. Place an order, choose pickup, and enter a billing address in another State.
3. Open the order. Note the shipping address, the billing address and the tax charged.
4. [Export the order](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) and compare **Shipping Province Name** with **Billing Province Name**.

To review past pickups, filter the **Orders** page by **Delivery method** and choose **Pickup in store**.

## What GST Pro does with a pickup order

[GST Pro](https://apps.shopify.com/gst-invoice-pro) can’t use the pickup location as the place of supply. We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

Its **Tax Split Method**, under **Settings → Taxes**, has [two choices](https://docs.gstproindia.com/docs/tax-settings-242f8448-4268-4faf-9cbf-9e0fea618cb0): **Shipping Address** (the default) or **Billing Address**. It applies to all orders, so don’t switch it to fix one pickup.

A second setting matters if your test order had no shipping address. In **Settings → Addresses**, [**Use billing address as shipping address**](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7) fills the gap with the billing address, only on orders that have no shipping address.

### Check each out-of-State pickup before invoicing

1. Open the order in Shopify and read both addresses.
2. Decide the place of supply using the rule your CA gave you.
3. Preview the invoice in GST Pro and check the split.
4. If the split doesn’t match your CA’s answer, ask whether the shipping address on the order should be corrected.

You can [edit an order’s shipping address](https://help.shopify.com/en/manual/fulfillment/managing-orders/editing-orders/customer-details) in Shopify, but not its billing address. On an unfulfilled order, Shopify recalculates tax when you change it, so read the **Summary** card before saving. Only record an address that’s true. Using your shop as the delivery address is a question for your CA, not a shortcut.

For bills made at the till, see [GST invoices on Shopify POS](/blog/gst-invoice-shopify-pos). If your local pickups show IGST too, the cause is more likely your tax regions: see [IGST instead of CGST and SGST](/blog/igst-instead-of-cgst-sgst-shopify).

## What to ask your CA

1. For an unregistered buyer who collects, do we use the billing State or treat our shop as the delivery address?
2. For a registered buyer who takes goods to another State in their own vehicle, is it IGST?
3. What proof of collection should we keep?
4. How do we correct pickups already filed under the other head?

## How Ananya handles it now

Her CA read the shopper’s order on the plain wording: a Kochi address was recorded, so IGST stayed. For the boutique, the CA followed the CBIC FAQ and used IGST as well.

Ananya now filters **Pickup in store** orders each morning. Karnataka addresses go straight through. For any other State, she opens the order, checks the address and previews the invoice before the buyer arrives.

To tell buyers their order is ready, see [the Shopify ready for pickup message](/blog/shopify-ready-for-pickup-notification).

## FAQ

### Is store pickup always CGST and SGST because the goods never left my shop?

No. For a buyer without a GSTIN, the address on the invoice decides. For a buyer with a GSTIN, the CBIC FAQ counts the movement even when the buyer does the moving.

### The buyer gave no address. Which tax applies?

For an unregistered buyer, the place of supply is your location when no address or State is recorded on the invoice, so it’s CGST + SGST.

### Can GST Pro use my pickup location for the tax split?

No. It uses the shipping address or the billing address. Check the address on the order before you invoice.

### Do I need the buyer’s address on a pickup invoice?

Rule 46 requires it for an unregistered buyer when the taxable value is ₹50,000 or more, or when the buyer asks. A registered buyer’s name, address and GSTIN are always needed.

**Related:** [Bill-to-Ship-to Orders Under GST](/blog/bill-to-ship-to-gst-shopify) · [IGST Instead of CGST and SGST on Shopify? Fix It](/blog/igst-instead-of-cgst-sgst-shopify) · [Shopify POS GST Invoice: Add a GSTIN and Print](/blog/gst-invoice-shopify-pos) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained)
