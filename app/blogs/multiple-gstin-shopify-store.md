---
title: "Selling From Two States: Two GSTINs on One Store"
description: "Two GSTINs, one Shopify store: which GSTIN goes on each invoice, why each needs its own series and returns, split orders, and setting it up in Shopify and GST Pro."
date: "2026-12-11"
updated: "2026-12-22"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "GSTIN", "Multi-Location", "GST Pro"]
keywords: ["multiple gstin shopify", "two gstin one store", "gst registration each state", "invoice series per gstin"]
readingTime: "6 min read"
cover:
    url: "/blog/multiple-gstin-shopify-store.webp"
    alt: "Poster-style cover: “Two states, two GSTINs” beside Karnataka and Maharashtra GSTINs, an invoice series per GSTIN, and the ship-from location deciding"
---

Ananya’s Maharashtra warehouse went live with its own GSTIN. In the first week, a Pune order shipped from Bengaluru because the warehouse had run out of one size, and its invoice carried the Maharashtra GSTIN. Wrong supplier, wrong tax head. With two GSTINs on one Shopify store, every order needs one answer: which registration is supplying it?

**Rules checked against CBIC and GST portal sources on December 11, 2026, plus the [GST Pro documentation](https://docs.gstproindia.com/) and [Shopify’s location fulfilment guide](https://help.shopify.com/en/manual/inventory-and-locations/locations/fulfillment).**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She now also stocks a fulfilment warehouse near Mumbai, registered under a Maharashtra GSTIN. Customers still see one store, one checkout and one order number.

Behind that, she has two suppliers in GST terms. Her questions: which GSTIN goes on which invoice, does each need its own invoice numbers, and what happens when one order ships from both places?

Why she needed the second registration, and how stock moves between them, is covered in [shipping from a warehouse in another State](/blog/gst-warehouse-another-state-shopify). This post is about running both day to day.

## Two GSTINs, two suppliers

[Section 25(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section25_v1.00.html) requires registration in every State where a person is liable under [Section 22](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter6/section22_v1.00.html), which ties liability to the State “from where” taxable supplies are made. Section 25(4) then treats each registration of the same person as a **distinct person**.

So Saanjh-Karnataka and Saanjh-Maharashtra share a PAN and a Shopify store, but each is its own supplier. The one that ships the goods is the one that supplies them, and its GSTIN goes on the invoice.

(Within one State the rules are different: Section 25(2) gives a single registration per State, with an option for separate registrations per place of business under [Rule 11](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule11_v1.00.html). Ananya’s godown in Bengaluru stays on her Karnataka GSTIN.)

## Which GSTIN and which tax, order by order

The tax head follows the supplier’s location and the place of supply. Under [Section 10(1)(a) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section10_v1.00.html), where goods move, the place of supply is where the movement ends for delivery. Same State is intra-State ([Section 8](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section8_v1.00.html)); different States is inter-State ([Section 7](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapteriv/section7_v1.00.html)).

| Ships from | Delivers to | GSTIN on invoice | Tax |
| --- | --- | --- | --- |
| Bengaluru | Bengaluru | Karnataka | CGST + SGST |
| Bengaluru | Pune | Karnataka | IGST |
| Mumbai warehouse | Pune | Maharashtra | CGST + SGST |
| Mumbai warehouse | Bengaluru | Maharashtra | IGST |

Ananya’s first-week mistake was row two invoiced as row three. Where the parcel leaves from decides the GSTIN, not where the customer is. Our guide to [CGST, SGST and IGST](/blog/cgst-sgst-igst-explained) covers the place-of-supply rules, including billing and delivery addresses in different States.

## Does each GSTIN need its own invoice series?

[Rule 46](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html) requires every tax invoice to show the supplier’s name, address and GSTIN, and a consecutive serial number of up to 16 characters, “in one or multiple series”, unique for a financial year.

The rule doesn’t literally say “one series per GSTIN”. But each GSTIN is a distinct person that reports its own outward supplies under [Section 37](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section37_v1.00.html) and files its own returns under [Section 39](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter9/section39_v1.00.html). In practice, that means a separate series for each, so each GSTIN’s GSTR-1 shows a clean consecutive run. A prefix per State, such as `KA/26-27/0001` and `MH/26-27/0001`, keeps them apart. Confirm the format with your CA.

## What if one order ships from both places?

Shopify’s [location fulfilment guide](https://help.shopify.com/en/manual/inventory-and-locations/locations/fulfillment) says that if no single location can fulfil an order, it’s split across locations, or the highest-priority location oversells. Its [fulfilment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) groups the items in each fulfillment by location.

A split across Bengaluru and Mumbai means two suppliers on one Shopify order. Each part is supplied by a different GSTIN, so each part needs its own invoice from that GSTIN. Ask your CA to confirm how to handle them.

Shopify also lets you [change the location of a fulfillment](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) for unfulfilled orders. If you change it after an invoice was issued from the other GSTIN, the invoice now names the wrong supplier. Correct it before dispatch, with your CA’s advice on cancelling or issuing a credit note.

To avoid splits, Shopify’s guide suggests [order routing rules](https://help.shopify.com/en/manual/fulfillment/setup/order-routing) such as **Minimize split fulfillments**, and a **Ship from closest location** rule if you want proximity to count. By default, locations aren’t prioritised by distance to the customer.

## How Ananya handles it on Shopify

**Shopify.** Both places are [locations](https://help.shopify.com/en/manual/inventory-and-locations/locations/setup) under **Settings > Locations**, each with its own address. She added the **Minimize split fulfillments** and **Ship from closest location** routing rules, so Pune orders go to Mumbai when it has stock.

**GST Pro.** [GST Pro](https://apps.shopify.com/gst-invoice-pro)’s docs cover several multi-GSTIN settings:

- **GST number per location.** Per GST Pro’s [locations and GSTINs guide](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7), go to **Settings → Addresses**, turn off **Override supplier address from Shopify**, then click the pencil next to each location and enter its **GST Number**. Each order then uses its location’s address, so it matches that location’s GSTIN. On V1, this was **Settings → Locations** (**My store has multiple GST Numbers**). Location addresses you typed in V1 aren’t carried into 2.0: the **Locations** list shows a warning naming them. Open each one, turn on **Override Location**, enter the business name, address and **State** again, and save. Fill in every field, because an empty one stays empty on the invoice.
- **Plan.** The [plans page](https://docs.gstproindia.com/docs/gst-pro-plans-eligibility-billing-and-cancellation-649578cb-a420-4e4c-a540-8e90934e9c98) lists multiple locations on the Business plan and above.
- **E-way bills.** The [e-way bill guide](https://docs.gstproindia.com/docs/generate-e-way-bills-from-orders-dfbdcf2c-d1e0-4cba-a142-33ea57c577f1) asks you to pick the GSTIN the invoice was raised from, and shows an error if it doesn’t match the order’s invoice supplier GSTIN. Orders shipped in multiple parcels aren’t supported yet. See [e-way bills in GST Pro](/blog/gst-pro-e-way-bill-shopify).
- **GSTR-1 filing.** The [automatic filing guide](https://docs.gstproindia.com/docs/push-gstr-1-to-the-gst-portal-automatic-filing-1643baef-046b-4486-84d4-1839a7b5cebc) says stores with multiple GSTINs get one filing per GSTIN.

If one order is split between two locations, the whole invoice uses one of them: the first location that still has items to fulfil, per the [locations and GSTINs guide](https://docs.gstproindia.com/docs/store-address-locations-and-multiple-gstins-f82250e6-c39f-4bc0-a610-709860848ee7). When two GSTINs supply one order, see [one GST invoice or two](/blog/partial-shipment-gst-invoice).

GST Pro’s [invoice numbering](https://docs.gstproindia.com/docs/customize-invoice-numbers-37ed057c-5574-4a5a-952a-1099a7727795) has one format per financial year, and it follows the store’s order sequence. The docs don’t offer a separate series per location or GSTIN, so both GSTINs’ invoices come from that one series. Ask your CA whether that works for your two registrations before you go live. Ananya placed a test order from each location, and one split order, then checked the GSTIN, series and tax head on each invoice. For anything unclear, she asked GST Pro support before going live.

**Month-end.** Her CA files GSTR-1 and GSTR-3B separately for each GSTIN (see [GST return filing dates](/blog/gst-return-filing-dates)).

Each GSTIN also needs [its own e-invoice API user](/blog/e-invoice-api-user-gstin) if you e-invoice.

Have it the other way round? See [two Shopify stores, one GSTIN](/blog/two-shopify-stores-one-gstin).

## FAQ

### Can I use two GSTINs on one Shopify store?

Yes. Each GSTIN is a separate supplier, so each invoice must name the GSTIN of the location that ships the order. Set each location’s GST number in your invoice app.

### Which GSTIN goes on the invoice: where the customer is, or where I ship from?

Where you ship from. That registration is the supplier. The customer’s location decides CGST + SGST or IGST.

### Do I need a separate invoice series for each GSTIN?

Rule 46 needs a consecutive series unique for the financial year, and each GSTIN files its own returns. A separate series per GSTIN, with a State prefix, keeps each one’s GSTR-1 clean. Confirm with your CA.

### One order shipped from two locations. One invoice or two?

Each part is supplied by a different GSTIN, so each needs an invoice from that GSTIN. Use Shopify’s routing rules to reduce splits.

### Do I need GST registration in each State I deliver to?

Section 22 ties registration to the State “from where” you make taxable supplies. Ananya needed Maharashtra because she ships from there; see our [warehouse guide](/blog/gst-warehouse-another-state-shopify).
