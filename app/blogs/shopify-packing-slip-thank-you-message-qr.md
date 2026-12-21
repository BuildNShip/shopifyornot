---
title: "Add a Thank-You Note and QR Code to Shopify Packing Slips"
description: "Put a thank you note on Shopify packing slip pages, with the customer’s first name and a QR code to a care video or review page. Free code, wording and print tips."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Packing Slips", "QR Code", "Reviews", "Customer Experience"]
keywords: ["thank you note on shopify packing slip", "shopify packing slip qr code", "shopify packing slip message", "packing slip review qr code"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-packing-slip-thank-you-message-qr.webp"
    alt: "Poster reading “Say thank you” beside a checklist: candle – 1; thank you – Nisha; QR code – care tips; test – scan it"
---

To put a thank you note on Shopify packing slip pages, open the packing slip template in **Settings → Shipping and delivery** and add a line of text near the end. Shopify’s templates can print a QR code too, so you can do both for free, without an app.

Use an app if you want a designed slip, or a message your team can change without opening the code.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the order document app covered in the second half of this post.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.** We haven’t run the code on a live store, so print and scan one test slip first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha wrote a thank-you card by hand for every order. By Diwali she was doing forty a night, and the last ones just said “Thx”.

Meanwhile the same message kept arriving: “My candle is burning with a hole in the middle.” She had a one-minute video that explained the first burn, but nobody found it. The packing slip was already going in every box, with half a page empty.

## Decide what the space is for

Pick one job for the slip. Three codes and five icons in a row get ignored.

| You want to | Point the QR code at |
| --- | --- |
| Cut “how do I use this?” messages | A care page or short video |
| Get reviews | Your review page |
| Make returns easier | Your returns page |
| Get follows | One social profile, not four |

If in doubt, start with help. A customer who has just opened the box hasn’t used the product yet, so it’s a better moment for a care guide than for a review. [A review request by email](/blog/shopify-review-request-email-flow) can arrive two weeks later.

## Add a thank you note on Shopify packing slip pages, free

1. In Shopify admin, go to **Settings → Shipping and delivery**.
2. In **Documents**, click your [packing slip template](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips).
3. Click **Duplicate** first if you want to keep the old version. The copy opens in the editor.
4. Scroll to the end of the page content, above the `<style>` block, and paste the code below.
5. Change the message and the web address.
6. Click **Preview**, choose an order, then click **Save**.

```liquid
<div style="text-align: center; margin-top: 24px;">
  {% if customer.first_name != blank %}
    <p><strong>Thank you, {{ customer.first_name | escape }}!</strong></p>
  {% else %}
    <p><strong>Thank you for your order!</strong></p>
  {% endif %}

  <p>Let the wax melt right to the edge on the first burn. It keeps the top flat.</p>

  <p><s-barcode type="qrcode" value="https://www.example.com/pages/candle-care" height="25" /></p>
  <p>Scan for the 1-minute care video<br>example.com/pages/candle-care</p>
</div>
```

The first name comes from Shopify’s [packing slip variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference). The `else` part means an order without a name never prints “Thank you, !”.

`<s-barcode>` is Shopify’s tag for [barcodes and QR codes in documents](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates). `height` is in millimetres, and a QR code is 10 mm if you leave it out.

**Printing from the copy?** **Print packing slips** uses only your default template. Open the copy and select **Set as default template for packing slips** once you’re happy with it.

## Add it in Pixi

**Without code.** Open your packing slip in **Templates**, click **Customize**, and look for a notes or footer text setting. Type your message there. It will be the same on every slip. Don’t type Liquid into that box, or you may get [code printed on the page](/blog/liquid-code-showing-on-shopify-invoice).

**With code.** A name or a QR code is a code change, so printing the template needs Pixi’s **Plus** plan.

1. Click **Customize → Code editor → Query**. If the order’s fields don’t include the customer’s first name, add:

```graphql
customer {
  firstName
}
```

2. Check that the icon next to **Query** is green.
3. In the **Liquid** tab, paste this near the bottom:

```liquid
<div style="text-align: center; margin-top: 24px;">
  <p><strong>Thank you, {{ order.customer.firstName | default: "and enjoy" | escape }}!</strong></p>
  <p>Let the wax melt right to the edge on the first burn.</p>
  <img
    src='{{ "https://www.example.com/pages/candle-care" | qr: width: 300, height: 300, margin: 4 }}'
    style="width: 25mm; height: 25mm;"
    alt="QR code for the care video">
  <p>Scan for the 1-minute care video</p>
</div>
```

4. Preview, save and print one.

An order with no first name prints “Thank you, and enjoy!”. The [`qr` filter](https://pixi.rldocs.com/docs/qrcode-ee0ba22d-4acb-4f70-9709-c90822bbf8cb) makes the code, and the `style` part sets its printed size. More options are in [barcodes and QR codes in Pixi](/blog/pixi-barcode-qr-code-shopify-invoice).

**With Pixi AI**, also on Plus, click **Modify with AI** and ask: *“Add a centred thank-you message at the bottom with the customer’s first name. If there’s no first name, just say Thank you for your order.”* Then check it with an order that has no customer.

### Let your team change the message

A developer can add a text setting to the template’s [schema](https://pixi.rldocs.com/docs/schema-config-reference-e601f4c8-8512-4e01-9d37-407044a69ecd), so anyone can edit the words in the Customize panel. If the template already has a schema, add this as one more item in its `sections` list. On its own, it looks like this:

```json
{
  "sections": [
    {
      "id": "thanks",
      "name": "Thank-you note",
      "settings": [
        { "type": "textarea", "id": "message", "label": "Message", "default": "Thank you for your order!" }
      ]
    }
  ]
}
```

Print it in Liquid with `{{ config.thanks.message | escape }}`. For a message that differs by product, store the text in a product metafield and use [Add Metafield](/blog/pixi-show-metafields-on-invoice).

## What to write

Keep it to two or three lines. Say thanks, give one useful thing, and stop.

- **Care:** “Thank you, Asha! Trim the wick to 5 mm before each burn. Scan to see how.”
- **Small business:** “Three of us make, pour and pack every candle. Thank you for choosing ours.”
- **Something’s wrong:** “Not happy with your order? Tell us first and we’ll sort it out. Scan to message us.”
- **Review:** “Used it for a week or two? We’d love your honest review, good or bad. Scan to leave one.”

## Ask for reviews the right way

Asking is fine. Paying for praise isn’t.

- **Don’t tie a reward to a good review.** In the US, the [FTC’s review rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) bans incentives that require a review to be positive, even if you only hint at it.
- **On Google, offer no reward at all.** [Google prohibits](https://support.google.com/business/answer/3474122) free or discounted goods in return for reviews. It does let you ask customers with a link or QR code.
- **Ask everyone, not only happy customers.** The FTC warns that asking only people you expect to be positive could break the law.

So “Leave us 5 stars for 10% off” should never go on a slip. Rules differ by country and by review site, so check the ones you use.

## Make the QR code scan

1. **Print it big enough.** The company behind QR codes suggests printing them [as large as your space allows](https://www.qrcode.com/en/howto/cell.html). We start at 25 mm.
2. **Leave white space around it.** A QR code needs a [clear margin four small squares wide](https://www.qrcode.com/en/howto/code.html) on every side. Keep text and borders out of it.
3. **Print dark on white.** Pale brand colours are harder to read.
4. **Keep the address short.** A long link makes a denser code with smaller squares.
5. **Test the paper, not the screen.** Scan a printed slip with two different phones, in ordinary room light.
6. **Print the web address in words too,** for people who don’t scan.

Point the code at a page on your own store, not straight at a video. If you change the video later, the slips you’ve already printed still work.

**Want to know if anyone scans it?** Google Analytics recommends [three tags on a link](https://support.google.com/analytics/answer/10917952): `utm_source`, `utm_medium` and `utm_campaign`. For example, `?utm_source=packing-slip&utm_medium=qr&utm_campaign=care`. They make the code denser, so scan it again after adding them. In Shopify’s tag, write each `&` as `&amp;`. Don’t put the customer’s name or email in the link.

## Gift orders need different words

The person opening a gift didn’t place the order. “Thank you, Rahul!” means nothing to Rahul’s sister, and a review request is odd.

Use a separate gift slip with a neutral line, such as “We hope you love it”, and keep the care code. See [gift orders without prices](/blog/shopify-gift-invoice-without-prices).

## How Nisha handles it now

Nisha’s slip prints the customer’s first name, the first-burn tip and one code for the care page. She tested it on her phone and on Arjun’s older one, and made the code a little bigger for his.

She still writes a card by hand, but only for wholesale buyers and people who’ve ordered many times. The review request goes out by email two weeks later, after people have lit the candle.

To add a sample reminder for your packer, see [a free sample with every order](/blog/shopify-free-sample-with-every-order).

## FAQ

### Can Shopify packing slips print a QR code?

Yes. Use the `<s-barcode>` tag with `type="qrcode"`. Shopify allows up to 50 QR codes in one document.

### What size should the QR code be?

As big as the space allows. We start at 25 mm and test a printed copy. Go larger if the link is long or the printer is faint.

### Can I add my logo or an Instagram icon?

Yes. Upload the image to **Files** in Shopify first, because images hosted on other websites don’t print in Shopify’s documents.

### Can I offer a discount code on the slip?

Yes, as a thank-you for the order. Keep it separate from any review request, so it doesn’t look like payment for one.

**Related:** [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Add Barcodes and QR Codes to Shopify Invoices](/blog/pixi-barcode-qr-code-shopify-invoice) · [Shopify Review Request Email With a Delay](/blog/shopify-review-request-email-flow) · [Gift Orders on Shopify: Send a Slip Without Prices](/blog/shopify-gift-invoice-without-prices)
