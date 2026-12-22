---
title: "GST on Custom Stitching and Alterations"
description: "GST on tailoring services for Shopify sellers: when stitching is a garment sale, when alterations are a service, the SAC, the 5% rate and place of supply."
date: "2026-12-08"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Tailoring Services", "GST Pro"]
keywords: ["gst on tailoring services", "gst on stitching charges", "made to measure garments gst", "gst on alteration charges"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-custom-stitching-alterations.webp"
    alt: "Poster-style cover: “Stitched to measure” beside rows asking whether made-to-measure is goods, alterations a service, and which HSN or SAC applies"
---

Ananya is adding two things to her store: kurtas stitched to each customer’s measurements, and a paid alteration service for kurtas customers already own. GST on tailoring services works differently from GST on a kurta, so the first question is which of the two she’s selling in each case. The answer decides the code, the rate and the place of supply on every invoice.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Her new made-to-measure line lets a customer pick a fabric from her stock and send measurements, and her team stitches the kurta. Her alteration service works the other way round: customers courier in their own kurtas, some bought from Saanjh and some from elsewhere, and she shortens, takes in or re-hems them and ships them back.

Is each one a sale of goods or a service? Which code and rate go on the invoice, and does a free alteration with a new kurta change anything?

## Is a made-to-measure kurta goods or a service?

When the fabric is hers, our reading is that she is selling goods: a finished kurta. The stitching is how it’s made, not a separate supply.

Even if you look at it as fabric plus stitching, the [CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) points the same way. Section 2(30) defines a **composite supply** as two or more supplies naturally bundled together in the ordinary course of business, one of which is the principal supply. [Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter3/section8_v1.00.html) taxes a composite supply as its principal supply. Here, that’s the kurta. See [GST on bundles](/blog/gst-bundles-gift-hampers-shopify).

So the kurta takes the apparel rate. Under [Notification 9/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010436/ENG/Notifications), from September 22, 2025, apparel of sale value up to ₹2,500 per piece is in the 5% schedule, and above ₹2,500 it’s 18%. Our post on [clothing and footwear slabs](/blog/gst-pro-clothing-footwear-gst-slabs) walks through the threshold.

Example: a made-to-measure kurta sells for ₹2,000, stitching included. GST is 5%, or ₹100. A ₹3,000 kurta is above ₹2,500, so GST is 18%, or ₹540.

**Don’t split it to change the rate.** Showing “fabric ₹1,800” and “stitching ₹900” as two lines doesn’t turn a ₹2,700 kurta into a cheaper fabric sale plus a service. In our reading the customer still buys one kurta worth ₹2,700, which puts it in the 18% slab. If your made-to-measure offer is set up differently, for example selling unstitched fabric and stitching as separate, optional purchases, ask your CA how to treat it.

## Are alterations on a customer’s own kurta a service?

Yes. [Schedule II of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/scheduleii_v1.00.html), paragraph 3, says any treatment or process applied to another person’s goods is a supply of services. The kurta belongs to the customer, whether it came from Saanjh or another brand, and Ananya only works on it. The same goes for stitching fabric a customer sends in.

## Which SAC and rate apply to alterations?

The services rate notification lists **tailoring services** under Heading 9988 (manufacturing services on physical inputs owned by others). [Notification 15/2025–Central Tax (Rate)](https://taxinformation.cbic.gov.in/view-pdf/1010453/ENG/Notifications) rewrote that entry from September 22, 2025, and kept tailoring services at 2.5% central tax. The [matching IGST notification](https://taxinformation.cbic.gov.in/view-pdf/1010456/ENG/Notifications) sets 5% IGST. The October 2026 amendment to the services list left this entry alone.

| Supply | What it is | Rate |
| --- | --- | --- |
| Made-to-measure kurta from her fabric | Goods (apparel) | 5% up to ₹2,500 per piece, 18% above |
| Alteration on a customer’s kurta | Tailoring service, Heading 9988 | 5% (2.5% CGST + 2.5% SGST, or 5% IGST) |
| Stitching a customer’s own fabric | Tailoring service, Heading 9988 | 5% |
| Other treatment or process on another person’s goods | Service, Heading 9988 | 18% |

The notification doesn’t define “tailoring services.” Alterations fit the everyday meaning, but embroidery, dyeing or other processing on customers’ goods may fall under the 18% residual entry. Check each service with your CA.

For the six-digit code, searching “tailoring” on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac) returns SAC 998822, wearing apparel manufacturing services. The portal also lists 998729 for repair of other goods. Confirm with your CA which code fits your work.

[Rule 46 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) asks for the code “for goods or services” on a tax invoice, so the SAC goes in the same place as the HSN on a kurta. See [HSN codes for Shopify products](/blog/hsn-codes-shopify-products).

## Where is an alteration taxed: Karnataka or the customer’s State?

Services follow different place-of-supply rules from goods. Under [Section 12(2) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section12_v1.00.html):

- **To a registered buyer:** the buyer’s location.
- **To an unregistered buyer:** the buyer’s location if an address is on record, otherwise Ananya’s location.

Section 12(4) uses the place of performance for services such as personal grooming and beauty treatment, but tailoring isn’t listed. Every alteration order carries the customer’s address, so the customer’s State decides. See [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained).

Example: a customer in Pune pays ₹400 to shorten a kurta. The place of supply is Maharashtra, so IGST at 5% is ₹20. The same alteration for a Bengaluru customer carries ₹10 CGST and ₹10 SGST.

## What if the alteration is free with a new kurta?

If a customer buys a Saanjh kurta with a free hem adjustment, our reading is that the alteration is part of the kurta sale, with no separate price and no separate tax. The invoice shows the kurta at its price and rate.

A paid alteration months later on a kurta bought from her is a fresh supply of a tailoring service, with its own invoice at the service rate. If a free alteration is offered on its own, without a purchase, ask your CA how to treat it.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t issue GST-compliant invoices or file returns.

Ananya lists each offer as a product. Shopify’s help center on [selling services](https://help.shopify.com/en/manual/products/digital-service-product/selling-services-or-digital-products) says to turn off the **Physical product** setting in a product’s **Shipping** section for a service, and to explain in the email template how the service works. Her alterations do involve shipping the kurta back, so she decides whether to charge for that at checkout (see [GST on shipping charges](/blog/gst-on-shipping-charges-shopify)).

Then [GST Pro](https://apps.shopify.com/gst-invoice-pro) turns each order into a GST invoice, split into CGST+SGST or IGST by place of supply. Her setup:

- **Codes and rates:** in GST Pro 2.0, the rate belongs to the HSN code. Under **Products & HSN → All HSN’s**, she keeps her kurta codes, and adds the alteration’s service code at 5%, typed straight into **HSN Code**. A collection rule or a manual override assigns each product its code. See [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates). The docs call the field an HSN code, so she placed a test order to check how the SAC prints.
- **Price-based slabs:** made-to-measure kurtas switch between 5% and 18% by price because their HSN has **GST rate varies with selling price** turned on. The alteration’s code leaves it off, so it stays at a flat 5% at any price. She checked a test order at a few prices, since the docs don’t cover service products.
- **Custom items:** if she adds an alteration as a custom item on an order, it takes the **Apply Default HSN** set on the **Collection Rules** tab, or 18% if none is set ([GST Pro docs](https://docs.gstproindia.com/docs/default-hsn-and-custom-items-18e579d4-185a-45b7-91ec-248fee02ad7b)). Her default is her kurta code, so she uses **Edit HSN & GST** on the order’s print page to give that one line the service code. On the earlier version (V1), where the menu shows **Products**, custom items take the **Default GST Rate** from **Settings → Taxes** instead.
- **Reports:** her CA gets the **GSTR-1 Full Report** from **Reports & Filing** each month. See [GSTR-1 reports in GST Pro](/blog/gst-pro-gstr1-reports).

If you add a service to a goods store, decide first whether each offer is goods or a service, then give every product the code and rate that matches.

## Good to know

- **Boutique wholesale stitching:** if a registered boutique sends its own fabric for stitching, that’s job work, and the rate entry for textiles is also 5%. See [job work under GST](/blog/gst-job-work-itc-04-shopify).
- **Invoice fields:** a service invoice needs the same Rule 46 details as a goods invoice. See [what a GST invoice must show](/blog/gst-invoice-format).
- **Refunds on alterations:** if a customer cancels after paying, the usual credit note rules apply. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Rate changes:** for what moved in September 2025, see [GST rate changes in 2025](/blog/gst-rate-changes-2025-shopify).

E-invoicing a stitching line? See [service items on an e-invoice](/blog/e-invoice-product-name-too-long).

## FAQ

### What is the GST rate on tailoring services?

Tailoring services carry 5% (2.5% CGST plus 2.5% SGST, or 5% IGST) under the services rate notification as amended from September 22, 2025.

### Is a made-to-measure garment taxed as a service?

With the seller’s own fabric, in our reading it’s a garment sale at the apparel rate for its price. Stitching a customer’s own fabric is a tailoring service.

### Which SAC should I use for alterations?

The GST portal’s search returns 998822 for “tailoring,” and 998729 covers repair of other goods. Confirm the code for your work with your CA.

### Do I charge IGST on an alteration for an out-of-state customer?

Usually yes. For services to unregistered buyers, the place of supply is the address on record, so a customer in another State means IGST.

### Is a free alteration with a new kurta taxable separately?

In our reading, no: it’s part of the kurta sale and covered by the kurta’s price and rate.

**Related:** [Job Work Under GST: Sending Fabric to a Tailor](/blog/gst-job-work-itc-04-shopify) · [GST on Bundles and Gift Hampers on Shopify](/blog/gst-bundles-gift-hampers-shopify) · [Clothing and Footwear GST by Price in GST Pro](/blog/gst-pro-clothing-footwear-gst-slabs).
