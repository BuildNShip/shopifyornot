---
title: "Sale or Return Stock With Boutiques: GST"
description: "Sale or return GST rules for boutique stock: the Section 31(7) six-month invoice deadline, delivery challans, e-way bills, IGST and consignment agents."
date: "2026-12-08"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Sale or Return", "GST Pro"]
keywords: ["sale or return gst", "goods sent on approval basis gst", "consignment stock gst", "section 31(7) gst"]
readingTime: "8 min read"
cover:
    url: "/blog/sale-or-return-boutiques-gst.webp"
    alt: "Poster-style cover: “Sale or return” beside steps: kurtas go out on a challan, the boutique sells some, and the invoice is due within six months"
---

Two boutiques want Ananya’s kurtas on “sale or return”: they pay only for what sells and send the rest back. Under sale or return GST rules, that stock leaves her godown before any sale exists, so the question is what travels with it and when the invoice is due. The answer is a delivery challan now, and a tax invoice when the boutique buys or six months after the goods left, whichever comes first.

**Rules checked against CBIC and GST portal sources on December 8, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., selling cotton kurtas, T-shirts and bed linen on Shopify from Bengaluru, Karnataka. A new boutique in Mysuru, Karnataka, and her regular wholesale boutique in Kochi, Kerala, both offered to stock her kurtas on sale or return. Each would report sales monthly, pay for the pieces sold and return what didn’t move.

Before the first carton went out, she needed three answers. Which document goes with the goods? When is the invoice due, and with which tax? And what about pieces that sit on a rail for months?

## Is sending kurtas on sale or return a sale yet?

Not when they leave: the boutique hasn’t agreed to buy anything yet. [Section 31(7) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html) says that where goods sent or taken “on approval for sale or return” are removed before the supply takes place, the invoice must be issued:

- before or at the time of supply; or
- six months from the date of removal,

**whichever is earlier**. So the boutique’s decision triggers the invoice, but the law puts a six-month ceiling on waiting.

The time of supply follows the invoice. Under [Section 12(2)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section12_v1.00.html), it’s the date the invoice is issued or the last date it was required under Section 31, whichever is earlier, and the tax is due in that month’s return.

## Which document moves the goods?

A delivery challan. [Rule 55(1) of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55_v1.00.html) lets a consigner issue one instead of an invoice in a few cases, including “transportation of goods for reasons other than by way of supply”.

[CBIC Circular 10/10/2017-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circularno-10-gst.pdf) applies that clause to goods sent on approval. It was written for jewellers carrying stock to buyers, but says it applies to “all goods supplied under similar situations”. Its reading of Rule 55:

- goods taken for supply on approval can move within the State or to another State **on a delivery challan**, with an e-way bill where applicable;
- the invoice may be issued when the supply happens; and
- where goods are carried from one State and supplied in another, the sale is **inter-State** and attracts IGST.

The challan carries the Rule 55 details: number and date, both parties’ names, addresses and GSTINs, HSN and description, quantity and value. Our guide to [stock transfers and delivery challans](/blog/stock-transfer-delivery-challan-shopify) walks through each field. Rule 55(3) adds that a challan movement must be declared under Rule 138, the e-way bill rule.

## Does the Kochi carton need an e-way bill?

[Rule 138(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html) covers movement of goods with a consignment value over ₹50,000, whether in relation to a supply or “for reasons other than supply”. Sale-or-return stock falls under the second.

Example: Ananya sends 100 kurtas to Kochi at a value of ₹800 each. The challan value is ₹80,000, the movement crosses from Karnataka into Kerala, and it’s over ₹50,000, so she generates an e-way bill before the van leaves.

Example: she sends 50 kurtas to Mysuru at ₹800 each, a challan value of ₹40,000. That’s under ₹50,000. The movement is within Karnataka, where the State’s own rules govern intra-State e-way bills, so her CA confirms Karnataka’s current limit. See [e-way bills for Shopify orders](/blog/e-way-bill-shopify-orders).

## When does she invoice the Mysuru boutique?

Example: the Mysuru boutique takes 50 kurtas on October 1, 2026, at ₹800 each.

| Date | What happens | GST document |
| --- | --- | --- |
| October 1, 2026 | 50 kurtas leave the godown | Delivery challan |
| November 30, 2026 | Boutique reports 30 sold | Tax invoice for 30 × ₹800 = ₹24,000 taxable value, CGST + SGST |
| By the six-month mark | 20 kurtas still unsold | Invoice the 20 or get them back first |

The November invoice goes into her November GSTR-1 as a B2B invoice, with the boutique’s GSTIN. Mysuru is in Karnataka, so it carries CGST and SGST (see [CGST, SGST and IGST explained](/blog/cgst-sgst-igst-explained)). The rate depends on each kurta’s price; check it on the GST portal’s [HSN/SAC and tax rate search](https://services.gst.gov.in/services/searchhsnsac).

Six months from October 1, 2026 runs to about April 1, 2027. Ananya’s CA set March 31, 2027 as her cut-off. That leaves no argument over counting days, and the invoice stays in FY 2026-27, the year the goods left. If the 20 kurtas aren’t back in the godown by then, she invoices them, even if the boutique hasn’t sold them.

What if the boutique returns those 20 pieces after the deemed invoice? [Section 34(1)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) allows a credit note where goods supplied are returned, so that’s the likely route. How it fits a sale-or-return deal isn’t spelled out anywhere we found, so agree it with your CA. Our guide to [credit notes](/blog/revised-tax-invoice-credit-note-shopify) covers the mechanics.

## What changes for Kochi?

Only the tax head. Under Circular 10/10/2017, goods carried from Karnataka and supplied in Kerala make an inter-State supply, so every invoice to the Kochi boutique carries **IGST**, not CGST and SGST. The six-month clock and the challan work the same way.

## Is the boutique a buyer or her agent?

This changes the answer, so pin it down in writing. A sale-or-return boutique decides whether to **buy** the goods. A consignment agent sells them **on Ananya’s behalf**, usually for a commission.

[Schedule I](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/documents/Central_Goods_and_Services_Tax_Act__2017_28-September-2022.html), paragraph 3, treats a supply of goods by a principal to an agent who “undertakes to supply such goods on behalf of the principal” as a supply even without consideration. [CBIC Circular 57/31/2018-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular_no.57.pdf) sets the test: whether the agent issues the invoice for the onward sale in its own name.

- **Agent invoices in its own name:** the transfer to the agent falls under paragraph 3, so tax can arise when stock reaches the agent, not when it sells.
- **Agent invoices customers in Ananya’s name:** the circular says such an agent doesn’t fall under Schedule I.

Have your CA read the boutique agreement before you pick a model.

## How Ananya handles it on Shopify

Shopify calculates tax at checkout, but its [India GST guide](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create GST-compliant bills or file returns. Here’s how she set up the stock side:

- **A location per boutique.** Shopify’s help center describes a [location](https://help.shopify.com/en/manual/inventory-and-locations/locations) as any physical place where you sell products, fulfill orders or stock inventory, and says you can configure fulfillment to control how orders are assigned to locations. She added each boutique as a location and checked her fulfillment settings so online orders aren’t sent there.
- **A transfer per challan.** She moves stock with an [inventory transfer](https://help.shopify.com/en/manual/inventory-and-locations/inventory-transfers/creating-and-processing-transfers) from **Products** > **Transfers**, and writes the challan number in the transfer’s reference so the two match.
- **An order per sales report.** When a boutique reports sales, she creates a [draft order](https://help.shopify.com/en/manual/fulfillment/managing-orders/create-orders/create-draft) for the sold units, with the boutique as the customer, as in our [Instagram and WhatsApp sales guide](/blog/gst-instagram-whatsapp-sales). Before fulfilling it, she uses **Change location** on the order, as Shopify’s [fulfillment guide](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/single-fulfillment) describes, so the units come off the boutique’s count.

[GST Pro](https://apps.shopify.com/gst-invoice-pro) then creates the GST invoice for that order, with CGST + SGST for Mysuru or IGST for Kochi by place of supply. The boutiques’ GSTINs and company names go on the invoices (see [collecting buyer GSTINs](/blog/gst-pro-collect-gstin-b2b)), and the invoices show up in **GSTR-1 B2B** under **Reports & Filing** for her CA.

GST Pro doesn’t issue delivery challans or track the six-month deadline. Her challans come from her bookkeeper’s accounting software in their own numbered series, and the bookkeeper keeps a register: challan number, date sent, boutique, quantity, quantity invoiced, quantity returned, and the six-month date.

If you send stock out on approval, keep that register from the first carton; the six-month date is the one that catches sellers out.

## Good to know

- **The return trip:** unsold kurtas coming back move under their own paperwork, and Rule 138 can apply to that movement too. Agree with each boutique who prepares it.
- **Annual return:** the portal’s [GSTR-9 FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQs_gstr9.htm) lists Table 16 as covering, among other things, goods sent on approval basis. Your CA will tell you what to fill for your year.
- **What goes on the invoice:** see [what a GST invoice must show](/blog/gst-invoice-format).

## FAQ

### What is the time limit for goods sent on approval under GST?

Section 31(7) requires the invoice at the time of supply or six months from removal, whichever is earlier.

### Do I need a delivery challan for sale or return goods?

Yes. CBIC Circular 10/10/2017-GST says goods taken for supply on approval move on a Rule 55 delivery challan, with an e-way bill where applicable.

### Is sale or return to a boutique in another State taxed as IGST?

Yes. The circular treats goods carried from one State and supplied in another as an inter-State supply, which attracts IGST.

### Is consignment stock the same as sale or return?

No. If the boutique is your agent and invoices customers in its own name, Schedule I paragraph 3 can make the transfer itself a supply. Check the agreement with your CA.

**Related:** [Stock Transfers on Shopify: Delivery Challans and GST](/blog/stock-transfer-delivery-challan-shopify) · [E-Way Bills for Shopify Orders: When You Need One](/blog/e-way-bill-shopify-orders) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
