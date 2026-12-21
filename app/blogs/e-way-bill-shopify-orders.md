---
title: "E-Way Bills for Shopify Orders: When You Need One"
description: "E-way bill rules for Shopify orders: the ₹50,000 limit and how value is counted, Part A and Part B, who generates it, validity by distance and cancellation."
date: "2026-12-08"
updated: "2026-12-10"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "E-Way Bill", "GST Pro"]
keywords: ["e-way bill", "e way bill for ecommerce", "e way bill limit", "billing software for distributors"]
readingTime: "8 min read"
cover:
    url: "/blog/e-way-bill-shopify-orders.webp"
    alt: "Poster-style cover: the parts of an e-way bill: Part A, Part B, validity by distance and who generates it"
---

A Pune boutique placed Ananya’s biggest wholesale order yet, and her courier refused to pick it up without an e-way bill. An e-way bill is the electronic record GST requires before goods worth more than ₹50,000 move, and online orders get no special pass. Here’s when a Shopify order needs one, who creates it and how long it lasts.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. Most of her orders are small parcels. Then a boutique in Pune, Maharashtra, ordered bed linen in bulk with its GSTIN, and her courier asked for an e-way bill number before pickup.

She had never made one. Did this order need it, who should make it, and what if the parcel takes a week?

## When does an order need an e-way bill?

[Rule 138(1) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) applies to every registered person who causes goods to move with a **consignment value exceeding ₹50,000**:

- in relation to a supply (a sale, B2B or B2C);
- for reasons other than supply (such as moving stock to your own pop-up); or
- because of an inward supply from an unregistered person.

The trigger is value, not whether the buyer is a business, so a large order from a shopper with no GSTIN counts too.

## How is the ₹50,000 limit counted?

Explanation 2 to Rule 138(1) defines the consignment value as the value on the invoice, bill of supply or delivery challan, **including** the CGST, SGST/UTGST, IGST and cess charged on it. Exempt goods on the same invoice are left out.

Example: the Pune order’s invoice shows a taxable value of ₹48,000 and IGST of ₹2,400. The consignment value is ₹50,400, which exceeds ₹50,000, so an e-way bill is needed.

Example: a Kochi boutique’s order comes to ₹30,000 including tax. No e-way bill is required, though the proviso to Rule 138(3) lets the seller or transporter generate one anyway.

**Check your State for local movement.** Each State’s own GST rules govern e-way bills for movement within that State, and Rule 138(14)(d) exempts movement within areas a State notifies. Limits and exemptions can differ, so for an order from Bengaluru to Mysuru, check Karnataka’s current rule with your CA. Orders that cross a State border, like Pune, follow the ₹50,000 rule above.

## What are Part A and Part B?

The e-way bill is [FORM GST EWB-01](https://docs.ewaybillgst.gov.in/Documents/GST_EWB_01.pdf), filed on the [e-way bill portal](https://ewaybillgst.gov.in/) in two parts:

| Part | What it holds | Who usually fills it |
| --- | --- | --- |
| **Part A** | Recipient GSTIN, delivery PIN code, invoice or challan number and date, value, HSN code, reason for transport, transport document number | The seller (or the courier, on her authorization) |
| **Part B** | The vehicle number | Whoever moves the goods: the seller with her own vehicle, or the transporter |

Filing Part A gives a unique number, and Rule 138(4) makes the e-way bill number (EBN) available to the supplier, recipient and transporter. The bill isn’t valid for road movement until Part B is filed (Explanation 2 to Rule 138(3)), with two short-haul exceptions. Where goods go up to 50 km within the State from the seller to the transporter’s place, Part B can wait. The same applies on the last leg, up to 50 km from the transporter to the buyer. The Part A number stays valid for 15 days for Part B to be added (second proviso to Rule 138(9)).

## Who generates it: Ananya or her courier?

The registered person causing the movement is responsible. The rule gives her three routes:

1. **She generates it herself** before the goods move: Part A, and Part B if she carries the goods in her own vehicle (Rule 138(1) and (2)).
2. **Her courier fills Part A** on her authorization. The second proviso to Rule 138(1) allows this for goods supplied through a courier agency or e-commerce operator.
3. **She fills Part A and hands over to the transporter**, who completes the e-way bill on that basis (Rule 138(3)).

A registered buyer can also generate it when the buyer arranges the movement.

Rule 138 has no exemption for courier or e-commerce shipments. It only lets the courier do the paperwork for you.

## How long does an e-way bill last?

Rule 138(10) sets validity by distance:

| Distance | Validity (normal cargo) |
| --- | --- |
| Up to 200 km | 1 day |
| Every further 200 km or part of it | 1 more day |

Validity runs from the time the bill is generated, and each “day” ends at midnight of the day after generation.

Example: if the road distance from her godown to the Pune boutique is 850 km, the first 200 km give 1 day and the remaining 650 km add 4 more (650 ÷ 200 is 3.25, rounded up), so the e-way bill is valid for 5 days.

If a shipment is delayed by something exceptional, such as trans-shipment, the validity can be extended after updating Part B, within eight hours of expiry. A [GSTN advisory on e-way bill updates](https://docs.ewaybillgst.gov.in/Documents/Advisory_on_Updates_to_EWB-updated.pdf) caps extensions at 360 days from generation, and bars generating an e-way bill against an invoice dated more than 180 days earlier. Both changes took effect on January 1, 2025.

## What if she makes a mistake?

The [e-way bill portal’s FAQ](https://docs.ewaybillgst.gov.in/html/faq.html) says a generated e-way bill can’t be edited, apart from updating Part B. If the details are wrong, or the goods don’t move, Rule 138(9) lets her **cancel it within 24 hours** of generation and create a new one. Once an officer has verified it in transit, it can’t be cancelled.

A registered buyer can accept or reject the e-way bill, and is deemed to accept after 72 hours or on delivery, whichever is earlier (Rule 138(11) and (12)).

## What travels with the parcel?

Under [Rule 138A](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138a_v1.00.html), the person in charge of the vehicle carries the invoice (or bill of supply or delivery challan) and a copy of the e-way bill, or its number in electronic form.

For e-invoiced sales, Rule 138A lets the QR code with the IRN be shown electronically instead of a paper invoice, and Part A is auto-populated from the invoice uploaded to the IRP. Ananya’s turnover is under ₹5 crore, so she isn’t required to e-invoice, but if she ever does, Part A comes pre-filled. See [verifying an e-invoice QR code](/blog/e-invoice-qr-code-verification).

## When isn’t an e-way bill needed?

Rule 138(14) lists exemptions. The ones a Shopify seller is most likely to meet:

- goods moved by a **non-motorised conveyance**;
- movement treated as **no supply** under Schedule III;
- goods in the rule’s Annexure, such as used personal and household effects;
- goods exempt from tax under the notifications the rule names; and
- movement within areas a State has notified.

None covers Ananya’s taxable cotton goods, so the value test decides.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill or file your taxes; it doesn’t mention e-way bills. The invoice comes first, because the e-way bill quotes its number, date and value.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) creates a GST invoice for every Shopify order, with IGST for Pune and CGST+SGST within Karnataka. The Pune boutique’s GSTIN, collected at checkout (see [collecting GSTIN for B2B](/blog/gst-pro-collect-gstin-b2b)), goes on the invoice and into Part A. GST Pro also generates the e-way bill from the order itself, using the invoice’s number, addresses and HSN codes. On the current version (V2) there’s no extra cost, but it needs a location with a GSTIN, and editing location GSTINs needs the Business plan or above. It makes one e-way bill per order, for single-shipment orders only. See [e-way bills in GST Pro](/blog/gst-pro-e-way-bill-shopify) for the setup.

Her routine for big orders:

1. Check the invoice total, tax included, against ₹50,000.
2. Generate the e-way bill before the courier arrives, and share the number with them.
3. Send the invoice and e-way bill number with the parcel.
4. If the order is cancelled before dispatch, cancel the e-way bill within 24 hours. In GST Pro, cancelling, updating Part B and extending validity are done on the e-way bill portal, and a cancelled bill can’t be printed from the app ([GST Pro docs](https://docs.gstproindia.com/docs/generate-e-way-bills-from-orders-dfbdcf2c-d1e0-4cba-a142-33ea57c577f1)).

If you sell wholesale like a distributor, make the e-way bill a step in your billing routine for every high-value order.

## Good to know

- **Two-factor login:** the GSTN advisory made multi-factor authentication mandatory on the e-way bill portal for all taxpayers from April 1, 2025. Keep your registered mobile number current; see the [GST portal login guide](/blog/gst-portal-login-guide).
- **Inter-State job work:** goods sent to a job worker in another State need an e-way bill whatever the value.
- **Stock transfers:** moving stock to your own locations can need one too. See [delivery challans and stock transfers](/blog/stock-transfer-delivery-challan-shopify).
- **Penalties:** goods moved in breach of the rules can be detained under [Section 129 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter19/section129_v1.00.html) until a penalty is paid.
- **Invoice basics:** see [what a GST invoice must show](/blog/gst-invoice-format).

If the courier panel makes its own invoice, see [which invoice number to use](/blog/shiprocket-invoice-vs-gst-invoice).

For the paper that travels with the goods, see [GST invoice copies explained](/blog/gst-invoice-copies-original-duplicate-triplicate).

## FAQ

### What is the e-way bill limit?

₹50,000 of consignment value under Rule 138, counting tax and leaving out exempt goods. Movement within a State follows that State’s rules, so check yours.

### Is an e-way bill required for e-commerce orders?

Yes, if the consignment value exceeds ₹50,000. A courier or e-commerce operator can fill Part A on the seller’s authorization.

### How long is an e-way bill valid?

One day for up to 200 km, plus a day for every further 200 km or part of it, for normal cargo.

### Can an e-way bill be cancelled?

Yes, within 24 hours of generation, unless it has been verified in transit. It can’t be edited, so cancel and regenerate.

**Related:** [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format) · [CGST, SGST and IGST: How GST Splits on Your Orders](/blog/cgst-sgst-igst-explained).
