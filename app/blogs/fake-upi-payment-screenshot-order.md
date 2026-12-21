---
title: "Fake UPI Payment Screenshot? Cancel the Order and Fix GST"
description: "Got a fake UPI payment screenshot for a Shopify order? Check your bank first, cancel the order, see the GST credit note it creates, and report it on 1930."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "GST Pro Guides"
tags: ["GST Pro", "UPI", "Cancelled Orders", "Credit Notes"]
keywords: ["fake upi payment screenshot", "fake upi payment shopify order", "cancel unpaid order gst", "voided order credit note"]
readingTime: "7 min read"
cover:
    url: "/blog/fake-upi-payment-screenshot-order.webp"
    alt: "Poster reading “Fake UPI screenshot?” beside a checklist: screenshot – not proof; bank – check first; order – cancel; fraud – call 1930"
---

If a fake UPI payment screenshot got an order into your Shopify store, check your bank or gateway first, then cancel the order if the money isn’t there and the parcel hasn’t left. An unpaid order you cancel becomes **Voided** in Shopify, and [GST Pro](https://apps.shopify.com/gst-invoice-pro) then creates a credit note that reverses the sale, so you don’t need to make a refund.

It gets harder if someone already clicked **Mark as paid**, or if the parcel has shipped. Both are covered below.

We’re a Shopify agency running stores for Indian brands, and GST Pro is the GST invoice app we build and use across them.

**Steps checked against the [GST Pro documentation](https://docs.gstproindia.com/), Shopify’s Help Center and CBIC’s text of the CGST Act on December 21, 2026.**

## Ananya’s problem

*Ananya is a fictional composite, not a real client: we made her up to show how a typical Indian D2C store on Shopify would use these features.*

Ananya Rao runs Saanjh Cotton Co. in Bengaluru, selling kurtas, T-shirts and bed linen. Her checkout offers “Pay by UPI” as a manual payment method: the customer pays to her UPI ID and sends a screenshot.

On November 29, an order for a ₹2,400 bed linen set came with a neat screenshot showing “Payment successful”. On December 2, her bookkeeper couldn’t find ₹2,400 in the bank statement. The parcel was packed but still on the shelf.

## Check the money, not the screenshot

A screenshot is only a picture. It can be edited, reused from an older payment, or show a payment made to someone else. Look for the money on your side:

1. Open your own bank app, bank statement or payment gateway dashboard. Don’t use a link the buyer sends you.
2. Match the **amount**, the **date and time**, and the **UTR or transaction reference** the buyer gave you.
3. Make sure the credit hasn’t already been matched to another order.
4. If nothing shows, ask your bank whether a credit is pending, and tell the buyer you’ll ship when it arrives.

Shopify can’t do this check for you. With a [manual payment method](https://help.shopify.com/en/manual/payments/manual-payments), the order stays **Pending** until you mark it as paid yourself. Shopify’s [fraud analysis](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis) won’t catch it either, because it works with online credit card orders that Shopify can verify.

Until you find the credit, don’t click **Collect payment > Mark as paid**. Shopify says that option is for when you’ve [already received the payment](https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/deferred-payments), and it also emails the customer an order confirmation.

## Cancel the order in Shopify

If the money never came and the parcel is still with you, follow Shopify’s [cancellation steps](https://help.shopify.com/en/manual/fulfillment/managing-orders/canceling-orders):

1. In your Shopify admin, go to **Orders** and open the order.
2. Click **More actions > Cancel order**.
3. Pick a **Reason for cancellation**, and write what happened in **Staff note**.
4. Leave **Restock inventory** selected so the items go back into stock.
5. Decide whether to keep **Send a notification to the customer** selected.
6. Click **Cancel order**.

Then look at the payment status, because that’s what decides the GST side:

| What happened before you cancelled | Payment status afterwards | Credit note in GST Pro |
| --- | --- | --- |
| Order was still unpaid | **Voided** | Created automatically for the whole order |
| Marked as paid, cancelled with a full refund | **Refunded** | Created for the refund |
| Marked as paid, cancelled with the refund set to **Later** | Still **Paid** | None until it’s refunded |

The GST Pro behavior is from its page on [credit notes and cancelled orders](https://docs.gstproindia.com/docs/credit-notes-for-refunds-and-cancelled-orders-75f1be37-8312-49b5-bd36-23a7b9371443).

### If someone already marked it as paid

Shopify now believes you were paid, so cancelling alone won’t reverse the sale. You need the order to end as **Refunded**. Read the refund screen before you confirm it, and **never send the buyer any real money** by UPI or bank transfer to “complete” the refund. You’re correcting a record, not returning a payment.

## Fix GST: the invoice and the credit note

GST Pro makes an invoice available as soon as an order is placed, even while payment is pending. When the order is voided, it doesn’t delete that invoice. The invoice stays with its number, and the credit note reverses it.

To check it:

1. In GST Pro, go to **Orders** and open the **Credit Notes** tab.
2. Find the voided order.
3. Click **Print** or **PDF** to save the credit note with your notes on the fraud.

### When the order and the cancellation are in different months

GST Pro’s docs say the sale stays in the month of the order, and the credit note falls in the month you cancelled it. For Ananya’s order:

- **November GSTR-1 report:** the ₹2,400 sale appears.
- **December GSTR-1 report:** the reversal appears.

This order has no buyer GSTIN, and it’s small. Refunds on sales like that have no separate credit note table on the portal, so GST Pro nets them into the B2C small figures. A credit note for a B2B order goes in the credit note section instead.

If you spot the fake before filing for the order’s month, tell your CA. The law ties the tax invoice for goods to their [removal for supply](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html), and these goods never left. Your CA can decide how the order should appear.

## What if the parcel already shipped?

Contact the courier straight away and ask whether the shipment can be stopped or returned. Then speak to your CA **before** you cancel the order in Shopify.

Here’s why. [Section 34 of the CGST Act](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section34_v1.00.html) lists when a seller may issue a credit note, such as when the goods are returned, the goods are deficient, or the invoice charged too much. A buyer who simply didn’t pay isn’t on that list. But GST Pro creates a credit note for any voided order, shipped or not, because it follows the payment status.

So the app may produce a document your CA doesn’t want to use. Ask them:

- whether GST is still due on the sale if the goods never come back;
- whether you must reverse input tax credit. [Section 17(5)(h)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter5/section17_v1.00.html) blocks credit on goods lost or stolen, among other things;
- how the order should appear in GSTR-1.

If the parcel comes back, the case is simpler, since returned goods are one of section 34’s reasons. See [GST on lost, damaged and RTO shipments](/blog/gst-lost-damaged-rto-shipments).

## Report the fraud

The government’s route is the National Cybercrime Reporting Portal at [cybercrime.gov.in](https://cybercrime.gov.in/) or the helpline **1930**. The [Indian Cybercrime Coordination Centre](https://i4c.mha.gov.in/ncrp.aspx) says both take reports of financial cyber fraud, including UPI. A [government press note](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2176146&reg=48&lang=2) says the helpline can, where possible, get fraudulent transactions frozen. So if money has left your account, call quickly.

Keep these together before you report:

- the screenshot and the chat or email it came in;
- the buyer’s phone number, email and delivery address;
- the order number, and your bank statement for those days;
- the courier’s tracking details, if it shipped.

## How Ananya handles it now

She cancelled the order on December 2 while it was still unpaid, and Shopify marked it **Voided**. The credit note appeared in GST Pro, and she sent her CA a two-line note with the order number so the December reversal wasn’t a surprise.

She also changed two things. Only her bookkeeper marks UPI orders as paid now, after matching the reference to the bank statement. And nothing gets packed while an order is **Pending**. Next, she plans to move UPI to a payment gateway, so a payment updates the order without a screenshot.

If scammers are calling your buyers, see [customers getting spam calls after ordering](/blog/customers-spam-calls-after-shopify-order).

## FAQ

### How do I know if a UPI payment screenshot is fake?

Don’t try to judge the picture. Look for the credit in your own bank or gateway account, and match the amount, time and reference number. If it isn’t there, you haven’t been paid.

### Do I need to refund an order that was never paid?

No. Cancel it while it’s unpaid and Shopify marks it **Voided**. GST Pro treats that as a full reversal and creates the credit note.

### Do I have to delete the GST invoice for a fake order?

No. GST Pro keeps the original invoice and its number, and the credit note reverses it. That keeps your invoice series complete.

### Which month does the credit note go in?

The month you cancelled the order, per GST Pro’s docs. The sale stays in the month the order was placed.

### Do I still owe GST if I shipped the order and never got paid?

Ask your CA before cancelling. Non-payment isn’t one of the reasons for a credit note in section 34, so don’t assume the tax goes away.

**Related:** [Cancelled COD Orders Still in Your GST Report?](/blog/gst-pro-cancelled-cod-orders-report) · [Credit Notes for Shopify Refunds in GST Pro](/blog/gst-pro-credit-notes-refunds) · [GST on Lost, Damaged and RTO Shopify Shipments](/blog/gst-lost-damaged-rto-shipments) · [How to Add a UPI QR Code to Shopify GST Invoices](/blog/upi-qr-code-gst-invoice-shopify)
