---
title: "Partial COD Adding GST to the Advance? Why and How to Fix"
description: "Partial COD adding GST on top of the advance, so ₹100 becomes ₹105? Find which setting does it, fix it, and keep the GST invoice right with GST Pro."
date: "2026-12-18"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "GST", "Cash on Delivery", "Checkout", "Troubleshooting"]
keywords: ["partial cod gst added", "partial cod advance gst shopify", "tax inclusive partial cod", "razorpay magic checkout tax setting", "gst on cod advance"]
readingTime: "9 min read"
cover:
    url: "/blog/partial-cod-gst-added-to-advance.webp"
    alt: "Poster-style cover: a ₹100 partial COD advance charged as ₹105, with checks for the checkout app’s tax setting, Shopify’s include-tax setting and COD fees"
---

Ananya’s prices already include GST. So when her checkout asked a customer for a ₹100 advance and then charged ₹105, she went looking for a setting to stop partial COD adding GST to the advance. She couldn’t find one. This guide explains where that extra ₹5 comes from, how to find the setting behind it in about ten minutes, and how to keep the GST invoice right once it’s fixed.

**Checked against [Razorpay’s Magic Checkout docs](https://razorpay.com/docs/payments/magic-checkout/shopify/), [Shopify’s help page on tax-inclusive prices](https://help.shopify.com/en/manual/taxes/include-exclude-taxes) and the [GST Pro documentation](https://docs.gstproindia.com/) on December 18, 2026.** GST Pro is our own app. We don’t build Razorpay Magic Checkout or any other checkout app named here, and we have no tie to their developers.

## Ananya’s problem

Ananya runs Saanjh Cotton Co. in Bengaluru and sells kurtas, T-shirts and bed linen on Shopify. A cotton kurta sells for ₹1,050, and that price already includes 5% GST: ₹1,000 of value and ₹50 of tax.

Too many cash-on-delivery parcels were coming back, so she turned on partial COD. The customer pays a ₹100 advance online and the rest in cash at the door. On the first test order, the advance screen asked for ₹105.

Three things made it confusing:

- Her full prepaid orders came out right: ₹1,050 charged for a ₹1,050 kurta.
- The extra ₹5 was exactly 5% of ₹100, the same rate as her kurtas.
- GST Pro, her invoice app, has no checkout setting at all.

## Who decides what the customer pays

Start with this, because it saves the most time: **GST Pro doesn’t change what a customer pays.** It reads the finished Shopify order and builds the invoice from it. The amount on the advance screen is set by the checkout, either Shopify’s or the checkout app that runs partial COD.

That leaves three places the extra ₹5 can come from:

| Where | What goes wrong | Typical sign |
|---|---|---|
| The checkout app’s own tax setting | The app thinks your prices exclude GST and adds it on top | Only orders through that app are off |
| Shopify’s tax-inclusive setting | Shopify adds GST on top of every price | Full prepaid orders are off too |
| A fee, not GST | A COD or payment fee is added to the advance | The extra shows as a fee or shipping line, not tax |

A ₹5 extra on a ₹100 advance at a 5% product rate points to the first or second cause. A round figure that doesn’t match any GST rate usually points to the third.

## Cause 1: the checkout app keeps its own tax setting

Partial COD usually doesn’t run on Shopify’s own checkout. It runs on a checkout app that takes the payment and then creates the order in Shopify. Those apps can keep their own idea of whether your prices include tax.

Razorpay Magic Checkout is a clear example. Its [Shopify setup guide](https://razorpay.com/docs/payments/magic-checkout/shopify/) says self-serve setup turns on “taxes included in prices” by default. During setup it may also ask **Do you levy taxes on your products?** On the shorter setup, it reads the tax setting from your Shopify store instead and asks only if that read fails.

So if someone answered that question the wrong way, or the setting changed later, the app can treat your prices as tax-exclusive while Shopify treats them as inclusive. Razorpay’s guide says you can change the defaults later under **Setup & Settings**.

**For Ananya:** she uses Razorpay Magic Checkout. Her full prepaid orders came out right, and only the partial COD flow was off. That pointed her to the app’s settings first.

If you use another checkout app with partial COD, such as GoKwik, Shopflo or fastrr, look for a tax-inclusive option in its checkout settings. If you can’t find one, ask their support: “Do you treat my Shopify prices as including GST, and does that apply to the partial COD advance?”

## Cause 2: Shopify’s own setting is off

If Shopify itself adds tax on top, every order shows it, not just partial COD ones.

To check:

1. In Shopify admin, go to **Settings** > **Taxes and duties**.
2. Check that **Include sales tax in product price and shipping rate** is selected, then click **Save**.
3. If you sell through Shopify Markets, check the market setting too. Shopify’s [help page](https://help.shopify.com/en/manual/taxes/include-exclude-taxes) says you set tax inclusion for each market you sell to.
4. Leave **Charge tax** on for your products. Shopify says to keep it on so that the tax sits inside the displayed price.

With this on, Shopify works the tax out of the price instead of adding it: Tax = (Tax rate × Price) ÷ (1 + Tax rate). A ₹1,050 kurta at 5% carries ₹50 of tax, and the total stays ₹1,050.

**For Ananya:** this was already on, which is why her prepaid orders were correct.

## Cause 3: it’s a fee, not GST

Some extras on a COD order are fees, not tax. Razorpay’s [COD guide](https://razorpay.com/docs/payments/cod-magic-checkout/) describes an **Add Extra Fees** workflow under **Advanced COD**: one workflow sets one fee for one cart range. Payment gateways can also pass a convenience fee to the customer.

A fee won’t go away if you change a tax setting. To tell the two apart, open the order in Shopify admin and look at the summary:

- **A tax line on top of the price:** it’s cause 1 or 2.
- **A separate fee, or an extra shipping line:** it’s a fee. Change it in the workflow or gateway setting that adds it.

## Find the cause in ten minutes

1. **Place a full prepaid test order** for one product. If it’s charged more than the listed price, fix Shopify’s setting (cause 2).
2. **Place a partial COD test order** for the same product. If only this one is off, check the checkout app’s tax setting (cause 1).
3. **Open the partial COD order in Shopify admin.** Razorpay [tags its partial COD orders](https://razorpay.com/docs/payments/magic-checkout/troubleshooting-faqs/) **razorpay_partial_cod**, so you can find them. Check whether the extra amount is a tax line, a fee or shipping.
4. **Do the arithmetic.** If the extra equals your product’s GST rate × the advance, it’s tax added on top. If it doesn’t match any rate, look for a fee.
5. **Fix one setting at a time** and repeat the partial COD test order after each change.

If every check passes and the advance is still wrong, write to the checkout app’s support with the order number, a screenshot of the advance screen and your Shopify tax setting.

## What GST is actually due on the advance

The advance isn’t a separate sale. It’s part of the payment for the kurta, so the GST is already inside the ₹1,050 price.

For goods, there’s also no extra GST to pay when the advance arrives. [Notification 66/2017–Central Tax](https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-66-central-tax-english.pdf) moved the time of supply for goods to the invoice, for registered sellers outside the composition scheme. Our guide [GST on Pre-Orders and Advance Payments](/blog/gst-pre-orders-advance-payment-shopify) covers this in full.

So the right result on Ananya’s order is ₹100 online plus ₹950 cash, ₹1,050 in total. That’s ₹1,000 of value and ₹50 of GST, on one invoice for the whole kurta.

## How GST Pro handles the order

GST Pro builds the invoice from the Shopify order, so it follows whatever the checkout recorded.

- **Prices are treated as GST-inclusive.** GST Pro’s [docs](https://docs.gstproindia.com/docs/an-invoice-shows-the-wrong-gst-or-a-missing-hsn-305d1ca2-e210-4cad-8f44-3405bb2984ae) say it “treats your prices as including GST and works backwards.” Their example is a ₹1,180 item at 18%, which shows ₹1,000 of taxable value and ₹180 of GST.
- **Shipping is treated the same way.** Per [GST on shipping charges](https://docs.gstproindia.com/docs/gst-on-shipping-charges-fd2199c9-ecd1-44b0-9612-2a89e7cc36b8), a ₹118 shipping charge at 18% shows ₹100 of shipping and ₹18 of tax. If your checkout app records a COD fee as a shipping line, it gets the same shipping treatment on the invoice.
- **The order total is what counts.** If the checkout charged ₹5 too much, the Shopify order total is ₹5 higher, and the invoice can’t undo that. Fix the checkout first, and new invoices come out right on their own.

## Fix past orders with GST Pro

Fixing the checkout only helps new orders. For orders that already went through with the extra ₹5, the customer paid more than the price. If that ₹5 was collected as tax, it can’t simply stay with you: [Charged Too Much GST? Section 76 Explained](/blog/charged-too-much-gst-section-76) explains why tax collected in excess has to reach the government, and why refunding the buyer with a credit note is the cleaner route. GST Pro handles the paperwork for that refund. These steps follow its [credit notes guide](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443).

1. **Find the affected orders.** In Shopify admin, filter orders by the date range before your fix. On Razorpay Magic Checkout, partial COD orders carry the **razorpay_partial_cod** tag.
2. **Refund the extra in Shopify.** Refund only the extra amount, ₹5 in Ananya’s case, on each order. GST Pro’s guide says a partial refund gets a credit note “for the refunded amount only”, and that you don’t create credit notes by hand.
3. **Check the credit notes in GST Pro.** Go to **Orders** and open the **Credit Notes** tab. It lists refunded, partially refunded and voided orders. Click **Print** or **PDF** on an order to check its credit note.
4. **Send them to customers.** To send one, choose **Preview & send** on the order and select the credit note. To send them all automatically, turn on **Credit Notes** for your sending method under **Automation**. GST Pro then emails the credit note whenever a refund is created. Emailing needs the **Startup** plan or above.
5. **Keep the originals.** GST Pro keeps the sale invoice as it is. It doesn’t delete it, void it or mark it cancelled. The invoice records the sale and the credit note reverses part of it, so both show up in your records and reports.
6. **Download a batch for your CA.** Use **Bulk download as ZIP** and choose **Credit notes** to get every refund in a date range in one file.

### When the partial COD order is returned

A partial COD parcel can still come back undelivered after the advance is paid. GST Pro’s guide says a COD order is invoiced like any other order, and its invoice is available as soon as the order is placed. The credit note then follows the payment status in Shopify:

| How the order ends | Payment status in Shopify | Credit note in GST Pro |
|---|---|---|
| Delivered and paid | Paid | None. The invoice stands. |
| Cancelled before any payment is collected | Voided | Created automatically for the whole order |
| Paid, then refunded fully or partly | Refunded or Partially refunded | Created for the refunded items |

With partial COD, the customer has already paid the advance, so a returned parcel usually isn’t “unpaid”. Refund or settle the advance in Shopify the way your policy says, and GST Pro creates the credit note from that refund. If you keep the advance as a cancellation fee, read [GST on Cancellation and Restocking Fees](/blog/gst-on-cancellation-restocking-fees) first.

## Mistakes to avoid

- **Looking for the fix in the invoice app.** GST Pro doesn’t control the checkout amount. Look in the checkout app or Shopify.
- **Turning off Charge tax on products.** That drops GST from the order instead of keeping it inside the price.
- **Changing Shopify’s setting when only partial COD is wrong.** If prepaid orders are fine, Shopify is set correctly. The checkout app is the place to look.
- **Treating a fee as tax.** A COD fee won’t move when you change a tax setting. Find the workflow that adds it.
- **Leaving past orders as they are.** If tax was over-collected, deal with it through a refund and credit note, or pay it over.

## How Ananya fixed it

1. She placed a ₹1,050 prepaid test order, which came out right. So Shopify’s setting was fine.
2. She placed a partial COD test order. The advance showed ₹105, and the order had a tax line on top of the price.
3. In the Razorpay Dashboard, under **Setup & Settings**, she found that the tax setting didn’t match her Shopify store and changed it to prices including tax.
4. She ran the partial COD test again: ₹100 online and ₹950 on delivery, ₹1,050 in total.
5. She opened the new order’s GST Pro invoice: ₹1,000 taxable value, ₹50 GST, ₹1,050 total.
6. She refunded the extra ₹5 on the few orders that came through before the fix. GST Pro created a credit note for each refund, and she turned on **Credit Notes** under **Automation** so customers got them by email.

If the parcel is refused and you keep the money, see [GST on the advance when a partial COD order is cancelled](/blog/partial-cod-cancelled-gst-on-advance).

To print the balance on the invoice, see [showing paid, part-paid or COD](/blog/payment-status-on-gst-invoice).

## FAQ

### Why is GST added only to the partial COD advance and not to my prepaid orders?

Because the two go through different settings. Prepaid orders follow Shopify’s tax-inclusive setting, while the advance is worked out by the checkout app running partial COD. If the app thinks your prices exclude tax, only its orders come out higher.

### Can GST Pro remove the extra GST from the advance?

No. GST Pro builds invoices from finished Shopify orders and doesn’t set checkout amounts. Fix the tax setting in your checkout app or in Shopify, and new invoices follow. For past orders, refund the extra in Shopify, and GST Pro creates a credit note for each refund.

### Do I need to pay GST on the partial COD advance when I receive it?

For goods, generally no. Notification 66/2017–Central Tax ties the time of supply for goods to the invoice for registered sellers outside the composition scheme. The GST on the full price is paid when you invoice the sale. Check your own case with your CA.

### My extra charge isn’t 5% or 18%. What is it?

It’s probably a fee, such as a COD fee from an **Add Extra Fees** workflow or a gateway convenience fee. Open the order in Shopify admin and look for a fee or extra shipping line.

**Related:** [GST Invoice Total Not Matching the Shopify Order?](/blog/gst-invoice-not-matching-shopify-order) · [GST on Pre-Orders and Advance Payments](/blog/gst-pre-orders-advance-payment-shopify) · [GoKwik Alternatives: Shopflo, Shiprocket, Razorpay Magic](/blog/gokwik-checkout-alternatives)

*Ananya is a fictional composite, not a real client: we made her up, and her numbers, to show how a typical Indian D2C store on Shopify would track down this problem.*
