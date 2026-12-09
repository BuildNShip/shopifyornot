---
title: "GST on Tips and Charity Donations at Checkout"
description: "GST on tips and charity donations collected at checkout: when a tip joins your taxable value, when a pass-through donation may not, and the Shopify setup."
date: "2026-12-09"
author: "Team ShopifyOrNot"
category: "GST for Shopify Sellers"
tags: ["GST", "Shopify India", "Value of Supply", "GST Pro"]
keywords: ["gst on tips", "gst on donation collected from customers", "charity round up gst", "tip at checkout gst"]
readingTime: "8 min read"
cover:
    url: "/blog/gst-on-tips-donations-checkout.webp"
    alt: "Poster-style cover: “Tips and donations” beside a checkout with a Rs 1,200 kurta, a Rs 50 tip and Rs 10 for charity, each checked for GST"
---

Ananya turned on tipping at checkout and, for Diwali, started collecting ₹10 per order for a local weavers’ charity. Now her CA wants to know how she’s treating GST on tips and on the donations collected from customers. Neither has a CBIC circular of its own, so the answer comes from the general rules on what counts as the value of a sale.

**Rules checked against CBIC and GST portal sources on December 9, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show the GST questions a typical Indian D2C store on Shopify runs into.*

Ananya Rao runs Saanjh Cotton Co., a Shopify store in Bengaluru selling cotton kurtas, T-shirts and bed linen. In October she turned on tipping at checkout, mostly so loyal customers could thank her small packing team. For Diwali she also ran a campaign: ₹10 per order would go to a weavers’ welfare charity in Karnataka.

At month-end her bookkeeper had two new lines. Are tips part of the sale and taxable? Is the ₹10 for the charity her turnover, or money she’s only passing on?

## What does GST tax on an order?

GST is charged on the value of the supply. [Section 15(1) of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter4/section15_v1.00.html) sets that as the **transaction value**: the price actually paid or payable, where buyer and seller aren’t related and price is the sole consideration. Section 15(2)(c) adds anything the seller charges for work done in respect of the supply, at or before delivery.

What counts as consideration is broad. [Section 2(31)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter1/section2_v1.00.html) includes any payment, in money or otherwise, “in respect of, in response to, or for the inducement of” a supply, whether made by the buyer or someone else.

## Are tips at checkout taxable?

We found **no CBIC clarification on tips**. What follows is reasoning from the sections above, not an official ruling.

A tip at Saanjh’s checkout is paid by the buyer, on the same order, into Saanjh’s account, and only because of the purchase. That looks a lot like a payment “in respect of” or “in response to” the supply under Section 2(31). The cautious reading is that a tip the business keeps is part of the transaction value and carries GST at the same rate as the order. The other view is that a voluntary tip is a gift, not consideration. With no official guidance either way, Ananya’s CA recommended the cautious view.

Example: Saanjh collects ₹21,000 in tips in December. Assume 5% for illustration, and that tips are treated as tax-inclusive (the customer chose the amount, so tax has to be worked out of it). Taxable value = ₹21,000 × 100 ÷ 105 = ₹20,000. GST = ₹1,000.

Which rate applies to a tip on an order mixing items at different rates isn’t settled anywhere we found. Agree a method with your CA.

### Does it change if the tips go to staff?

Ananya passes every rupee of tips to her packing team. But the customer still paid Saanjh, on a Saanjh order, so passing it on doesn’t obviously take it out of the value of her sale. How the payout is recorded for staff is a question for her CA.

## Is the ₹10 charity donation part of the sale?

It depends on how the money is collected.

| Set-up | What the customer pays | Likely GST treatment |
| --- | --- | --- |
| **A. Optional add-on:** the customer chooses to add ₹10, shown separately, and every rupee goes to the charity | Price + ₹10 if they choose | Arguable that the ₹10 isn’t consideration for the kurta |
| **B. Built into the price:** “₹10 of every order goes to the charity”, price unchanged or raised by ₹10 | The price | Part of the price. GST on the full amount |
| **C. Compulsory line:** ₹10 added to every order, no opt-out | Price + ₹10 | Hard to separate from the price. Likely taxable |

**Set-up B** is the clearest. If the price includes the donation, the whole price is the transaction value, and her gift to the charity comes out of her own revenue.

**Set-up A** is where there’s an argument. If the customer chooses to give, the amount is separate, and Ananya passes on the exact sum, the ₹10 is arguably the customer’s gift to the charity, not payment for her goods. That’s close to how CBIC describes donations in [Circular 116/35/2019-GST](https://www.gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-116.pdf): a gift to a charity with no obligation on the recipient to do anything in return (no quid pro quo) and a philanthropic purpose is not consideration for a supply. That circular is about donors and charities, not shops collecting for them, so it supports the reasoning without settling it.

The pure agent rule is a weaker fit. [Rule 33 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter4/rule33_v1.00.html) keeps costs out of the value only when every condition is met: a contract to act as the buyer’s agent, the amount shown separately on the invoice, no title held, and only the actual amount recovered. It’s written for services and built around paying a third party for a supply, which a donation isn’t. Our [pure agent guide](/blog/pure-agent-reimbursement-gst) covers the doubts for goods sellers.

**Set-up C** is the risky one. When customers can’t opt out, the ₹10 is part of what they must pay to get the kurta, which is the plain meaning of “price actually paid or payable”.

Example: Saanjh receives 500 Diwali orders. Under set-up A, 300 customers add ₹10 each, and Ananya transfers the ₹3,000 to the charity. If her CA agrees the add-on is outside the value, her taxable sales don’t include it. Under set-up B, she donates ₹5,000 (₹10 × 500) from her own revenue, and her taxable sales stay at the full order values.

Ananya chose set-up A, wrote the terms on the product page (“optional, 100% passed to the charity, no goods or services in return”), and her CA signed off on the treatment before Diwali.

## How Ananya handles it on Shopify

**Tipping.** Shopify’s help center on [tipping for online orders](https://help.shopify.com/en/manual/checkout-settings/tips) describes the set-up:

- In **Settings > Checkout**, find the **Tipping** section and select **Show tipping options at checkout**.
- Enter up to three percentages in **Preset 1**, **Preset 2** and **Preset 3**. A custom-amount field is set up automatically.
- Optionally, select **Hide tipping options until customers choose to add a tip**.

Shopify notes that the tip is calculated on the cart’s subtotal before taxes and shipping, and that tip totals appear in **Analytics > Reports > Tips**. The help page doesn’t say how tax applies to tips, so check what your checkout and invoices actually do.

**The donation add-on.** Ananya created a “Weavers’ Charity ₹10” product. Because she and her CA treat it as outside her taxable value, she cleared **Charge tax on this product** in the product’s **Price** section, as Shopify’s [tax overrides page](https://help.shopify.com/en/manual/taxes/tax-overrides) describes.

Shopify calculates tax at checkout, but its [India GST page](https://help.shopify.com/en/manual/taxes/india-gst) says it doesn’t create a GST-compliant bill or file returns. Ananya’s invoices come from [GST Pro](https://apps.shopify.com/gst-invoice-pro):

- **Taxing options:** in the app’s **Taxes** settings she uses **Tax only “Taxable” products**, so the charity product, with Shopify’s tax charge cleared, isn’t taxed on the invoice.
- **Tips:** GST Pro’s documentation doesn’t describe how tip lines appear on invoices. She placed a test order with a tip and the charity add-on, then checked the invoice with her CA: where the tip showed, whether tax was worked out of it, and whether the totals matched the order.
- **Reports:** she pulled a **Custom Report** of orders for the campaign dates, so her CA could match the charity total to the transfer.

If you add tips or donations at checkout, decide the GST treatment with your CA first, then run one test order and read the invoice line by line.

## Good to know

- **Refunded tips.** Shopify doesn’t refund tips automatically. If you refund a tip you treated as taxable, reduce the GST through a credit note. See [revised tax invoices and credit notes](/blog/revised-tax-invoice-credit-note-shopify).
- **Other checkout charges.** COD fees, gift wrap and packing charges follow Section 15(2)(c). See [GST on COD fees, gift wrap and other order charges](/blog/gst-on-extra-charges-shopify).
- **Keep the proof.** If you say “100% goes to charity”, keep the bank transfer and the charity’s receipt. That record also supports leaving the amount out of your value.
- **Invoice fields.** Whatever you decide, the invoice still needs every [Rule 46 field](/blog/gst-invoice-format).

## FAQ

### Is GST payable on tips collected at checkout?

There’s no CBIC clarification on tips. A tip paid to the business on the same order looks like consideration under Section 2(31), so the cautious view is to include it in the taxable value. Agree it with your CA.

### Is a charity round-up at checkout taxable?

If it’s optional, shown separately and passed on in full, there’s an argument it isn’t consideration for your goods. If it’s built into the price or compulsory, it’s part of the price.

### Does GST apply to my business’s own donation?

No. A cash donation isn’t a supply by you, so there’s no GST on giving it.

### Does passing tips to staff remove the GST?

Not obviously. The customer paid your business on your order, and how you spend it afterwards doesn’t change what you received.

**Related:** [GST on COD Fees, Gift Wrap and Other Order Charges](/blog/gst-on-extra-charges-shopify) · [Pure Agent and Reimbursements Under GST](/blog/pure-agent-reimbursement-gst) · [GST Invoice Format: What a Tax Invoice Must Show](/blog/gst-invoice-format).
