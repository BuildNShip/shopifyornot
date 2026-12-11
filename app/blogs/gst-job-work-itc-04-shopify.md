---
title: "Job Work Under GST: Sending Fabric to a Tailor"
description: "Job work under GST for Shopify sellers: send fabric to a tailor without paying tax, the challan, the e-way bill, ITC-04, the 1-year limit and the tailor’s GST."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Job Work", "GST Pro"]
keywords: ["job work gst", "itc-04", "job work challan", "gst on job work charges"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-job-work-itc-04-shopify.webp"
    alt: "Poster-style cover: “Fabric out, kurtas back” in teal beside steps from a challan to the job worker to ITC-04."
---

Ananya is about to send a van of cut fabric from Bengaluru to a tailoring unit in Tiruppur and get finished kurtas back. Under job work rules in GST, that fabric can travel without tax, but only with the right challan, an e-way bill and an ITC-04 filing, and only if it comes back in time.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. She cuts fabric at her godown on the edge of the city. For the festive range, a tailoring unit in Tiruppur, Tamil Nadu, will stitch 400 kurtas and send them back to the godown.

She isn’t selling the fabric to the tailor, so does she charge GST on it? What paperwork goes in the van, what does she file, and how is the tailor’s bill taxed?

## Is sending fabric to a tailor a supply?

Not if she follows the job work route. [Section 2(68) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) defines job work as “any treatment or process undertaken by a person on goods belonging to another registered person”. She is the **principal**; the Tiruppur unit is the **job worker**.

[Section 143](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section143_v1.00.html) lets a registered principal send inputs or capital goods to a job worker “without payment of tax”, as long as they come back in time. Its Explanation says inputs include intermediate goods from a process the principal carried out, so fabric she has already cut still counts as inputs.

She keeps her input tax credit on the fabric too. [Section 19](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section19_v1.00.html) allows it even if fabric goes straight from her supplier to the tailor; the time limit below then runs from the day the job worker receives it.

## How long can the fabric stay in Tiruppur?

Section 143(1) sets the limits:

| Goods sent | Must come back (or be supplied from the job worker’s place) within |
| --- | --- |
| Inputs, such as cut fabric | 1 year of being sent out |
| Capital goods, such as a machine she lends the unit | 3 years of being sent out |
| Moulds and dies, jigs and fixtures, or tools | No time limit |

The Commissioner can extend these, on sufficient cause, by up to one more year for inputs and two more for capital goods.

If the kurtas don’t come back in time, Section 143(3) treats the fabric as **supplied to the job worker on the day it was sent out**. [Rule 45(4) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule45_v1.00.html) says she must then declare that supply in GSTR-1 and pay the tax with interest.

Example: Ananya sends fabric worth ₹1,60,000 on January 10, 2027. If the kurtas are still in Tiruppur on January 10, 2028, the fabric is treated as sold to the tailor on January 10, 2027, and she owes tax on ₹1,60,000 plus interest.

## What paperwork goes in the van?

**A delivery challan.** [Rule 45(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter5/rule45_v1.00.html) requires inputs to go to the job worker “under the cover of a challan issued by the principal”, and Rule 45(2) takes its contents from [Rule 55](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html). For job work, Rule 55 allows a delivery challan instead of an invoice. It must show:

- a challan number (up to 16 characters) and date;
- both parties’ names, addresses and GSTINs (the job worker’s if registered);
- HSN code, description, quantity and taxable value;
- the place of supply, for an inter-State movement; and
- a signature.

She already uses challans for her pop-up stock, so she adds a job work series (see [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify)).

**An e-way bill, whatever the value.** For most movements the e-way bill limit is ₹50,000. Job work across States is different: [Rule 138](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) says that where a principal in one State sends goods to a job worker in another, the e-way bill “shall be generated either by the principal or the job worker, if registered, irrespective of the value of the consignment.” See [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

**On the way back,** Rule 45(1) lets the job worker endorse her challan with the quantity and description returned. For the return trip’s e-way bill, her CA confirms what applies.

## What is ITC-04 and when does she file it?

[Form GST ITC-04](https://tutorial.gst.gov.in/userguide/inputtaxcredit/Manual_itc04.htm) is the return where a principal reports job work challans: goods sent out (Table 4), goods received back (Tables 5A and 5B) and goods supplied straight from the job worker’s premises (Table 5C).

How often depends on aggregate turnover in the previous financial year, under Rule 45(3) as amended by [Notification 35/2021–Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-35-central-tax-english-2021.pdf) from October 1, 2021:

| Previous year’s aggregate turnover | ITC-04 period | Due by |
| --- | --- | --- |
| More than ₹5 crore | Half-year: April–September, October–March | 25th of the month after each half-year (October 25, April 25) |
| Up to ₹5 crore | The financial year | April 25 after the year ends |

Ananya is under ₹5 crore, so her CA files one ITC-04 for FY 2026-27 by April 25, 2027, covering the Tiruppur challans. If she crosses ₹5 crore, the half-yearly schedule starts the year after (see [when your store crosses ₹5 crore](/blog/crossing-5-crore-gst-shopify)). On the portal it sits under **Services** > **Returns** > **ITC Forms**.

## How is the tailor’s bill taxed?

Stitching is a service, so a registered Tiruppur unit charges GST on its job work charges, not on her fabric.

**Which tax?** Under [Section 12(2) of the IGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_IGST_Act/active/chapterv/section12_v1.00.html), the place of supply of a service to a registered person is generally that person’s location. The supplier is in Tamil Nadu and Ananya is in Karnataka, so the invoice should show IGST (see [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained)).

**Which rate?** Job work rates depend on what is being processed, so we won’t quote one here. Check the service code on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac) and confirm with your CA.

**Can she claim it?** Yes, subject to the usual [Section 16](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section16_v1.00.html) conditions: a proper tax invoice with her GSTIN, the service received, and the invoice appearing in her GSTR-2B. See [input tax credit for Shopify sellers](/blog/input-tax-credit-shopify-sellers).

Example: the unit charges ₹150 a kurta to stitch 400 kurtas. The taxable value is ₹60,000, with IGST at whatever rate applies. That IGST is her input tax credit. The fabric itself carries no tax either way.

## How Ananya handles it on Shopify

Shopify isn’t part of the fabric’s journey: cut fabric isn’t a product in her store, and Shopify’s [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) is clear that it calculates tax at checkout but doesn’t issue GST-compliant invoices or file returns.

Shopify comes in when the kurtas arrive at her godown location. Shopify’s help on [adjusting inventory quantities](https://help.shopify.com/en/manual/products/inventory/managing-inventory-quantities/adjusting-inventory-quantities) covers changing quantities from the **Inventory** page, or with the bulk editor for a large delivery, and each adjustment records who changed a quantity, when and why. Her bookkeeper keeps the endorsed return challan with that day’s adjustment, so the Shopify count and the ITC-04 figures match.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) picks up once the kurtas are for sale. Each new product gets its HSN code and GST rate (individually, by bulk edit or by CSV; see [HSN codes and GST rates in GST Pro](/blog/gst-pro-hsn-codes-gst-rates)). If the app’s menu shows **Products & HSN**, the rate belongs to the HSN code, so a new product only needs the right HSN assigned. Every order gets a GST invoice with CGST+SGST or IGST by place of supply. GST Pro doesn’t create job work challans or ITC-04 data, and it doesn’t reconcile the tailor’s invoice against GSTR-2B. Those stay with her bookkeeper and CA.

If you use a job worker, keep the job work paper trail separate from your sales invoices, and match the challans against your Shopify stock when goods come back.

## Good to know

- **Offcuts and waste:** [Section 143(5)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section143_v1.00.html) lets a registered job worker sell waste and scrap from its own premises on payment of tax; if the job worker isn’t registered, the principal does it. How to treat fabric offcuts is a question for your CA.
- **Selling from Tiruppur:** Section 143(1)(b) allows supplying finished goods straight from the job worker’s premises, but only if the job worker is registered or that premises is declared as her additional place of business. Ask your CA before trying it.
- **A local tailor:** the challan, ITC-04 and time limits are the same; only the “irrespective of value” e-way bill rule is specific to inter-State job work.

## FAQ

### Do I pay GST when I send fabric to a job worker?

No, if it goes under a challan as job work and comes back within one year. If not, it’s treated as supplied on the day it left.

### Is an e-way bill needed for job work below ₹50,000?

Yes, if the job worker is in another State. Rule 138 requires one for inter-State job work whatever the consignment value.

### How often is ITC-04 filed?

Half-yearly if your aggregate turnover in the previous year was above ₹5 crore, otherwise once a year, by the 25th of the month after the period.

### What GST rate applies to job work charges?

It depends on the goods and the process. Check the portal’s HSN/SAC rate search and confirm with your CA.

### Can I claim credit on the job worker’s GST?

Yes, if the usual Section 16 conditions are met, including a valid invoice that appears in your GSTR-2B.

**Related:** [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify) · [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
