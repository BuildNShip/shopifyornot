---
title: "Gift Orders on Shopify: Send a Slip Without Prices"
description: "Send a Shopify gift receipt without prices: ask “Is this a gift?” in the cart, pack a price-free slip in the box, and email the priced invoice to the buyer."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Gift Orders", "Packing Slips", "Shopify Flow", "Invoices"]
keywords: ["shopify gift receipt without prices", "shopify gift invoice", "hide prices on packing slip shopify", "shopify this is a gift option cart"]
readingTime: "8 min read"
cover:
    url: "/blog/shopify-gift-invoice-without-prices.webp"
    alt: "Poster reading “Gift order no prices” beside a checklist: cart – this is a gift; in the box – no prices; to the buyer – full invoice; test – one order"
---

To send a Shopify gift receipt without prices, put a packing slip or gift slip in the box instead of the invoice, and email the priced invoice to the person who paid. Then add an “Is this a gift?” question to your cart so you know which orders need it.

You can do the basic version with Shopify alone. An app helps when you want a gift design, a gift message on the slip, or the right document sent to your packers on its own.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the invoice and order document app this post covers.

**Steps checked against the [Pixi documentation](https://pixi.rldocs.com/), the Shopify Help Center and shopify.dev on December 21, 2026.** We checked each field name in the code, but haven’t run it on a live store. Try it on a copy of your theme and one test order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

A customer in Pune ordered a candle set for a friend’s housewarming in Kochi. In the order note they wrote “It’s a gift, please no bill”. Arjun, who packs the orders, folded the invoice into the box as he does for every order.

The friend opened the box and found the price before the candle. Nisha already had a gift slip design. What she lacked was a way for the shopper to say “gift” that nobody could miss at the packing table.

## Which paper goes where

| Document | Shows prices? | Who gets it |
| --- | --- | --- |
| Packing slip or gift slip | No | In the box, for the person receiving it |
| Invoice | Yes | By email, to the person who paid |
| Shopify order confirmation | Yes | The email address entered at checkout |

That last row is worth checking. If the shopper typed the friend’s email address at checkout, the friend gets the prices anyway. A short line in your cart helps: “Use your own email, so the receipt stays with you.”

## Shopify gift receipt without prices: the simplest way

Shopify can [print a packing slip](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/printing-documents) for any order: open it, click **More actions**, then **Print packing slips**.

The [default slip](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips) has the product, variant, SKU, quantity and photo. Shopify’s [list of packing slip variables](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference) has none for prices. If someone has edited your template, print one and check.

The list does include `order.note`, so a gift message left as an order note can be printed on the slip. Most themes let you [turn on the cart note](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/common-customizations/add-order-notes) in the theme editor, with no code.

For a handful of gift orders a month, this may be all you need.

## Ask “Is this a gift?” in the cart

An order note is free text, and easy to miss. A cart attribute is a named answer, such as “Gift: Yes”, saved on the order. You can see it on the order page, and templates and Flow can read it.

Some themes and gift apps have this built in, so check yours first. If not, it’s a small theme edit:

1. Go to **Online Store → Themes** and duplicate your theme.
2. On the copy, open **Edit code** and find the cart footer section. In Shopify’s Dawn theme it’s `main-cart-footer.liquid`.
3. Paste this where you want the question to appear:

```liquid
<p>
  <label for="gift-order">Is this a gift?</label>
  <select id="gift-order" name="attributes[Gift]" form="cart">
    <option value="No">No</option>
    <option value="Yes" {% if cart.attributes['Gift'] == 'Yes' %}selected{% endif %}>
      Yes, leave prices out of the box
    </option>
  </select>
</p>
```

4. Save, preview the copy, choose **Yes** and place a test order.
5. Open the order and look for “Gift: Yes” in its additional details.

The `name` and `form` parts follow [Shopify’s own pattern for cart attributes](https://shopify.dev/docs/storefronts/themes/architecture/templates/cart#cart-attributes). We used a Yes/No list rather than a tick box because an unticked box sends nothing, so a shopper who changes their mind could be left with the old “Yes”.

Two limits to know about:

- **It’s for the cart page.** A slide-out cart has its own code and may need its own copy of the question.
- **Express buttons skip it.** Shopify says [accelerated checkout buttons don’t support cart attributes](https://help.shopify.com/en/manual/online-store/dynamic-checkout/compatibility). Think about hiding them in the cart if gifts are a big part of your sales.

## Print a price-free gift slip with Pixi

Pixi has [gift form designs](https://pixi.rldocs.com/docs/create-a-template-29f63531-660e-4a15-a608-cebc4092326f), so you may not need any code here:

1. In Pixi, open **Templates** and click **Create Template**.
2. Choose **Final Order**, then find a gift form.
3. Click **Preview** and make sure no prices show.
4. Click **Proceed with Selected**, then change the wording, logo and colours in **Customize**.

Keep the order number on the slip. If the friend wants to swap the candle, you can find the order without asking them for a receipt. Our guide to [packing slips, gift and return forms](/blog/pixi-packing-slips-gift-return-forms) covers these designs.

### Or use one template that hides its own prices

If you’d rather keep a single packing document, it can check the gift answer. This is a code change, so printing the template needs the **Plus** plan. Pixi AI can also do it, and needs Plus too.

1. Open the template, click **Customize**, then **Code editor → Query**.
2. At the order level, next to fields such as `name`, add:

```graphql
customAttributes {
  key
  value
}
```

3. Wait for the icon next to **Query** to turn green.
4. In the **Liquid** tab, paste this near the top:

```liquid
{% assign is_gift = false %}
{% for attr in order.customAttributes %}
  {% if attr.key == "Gift" and attr.value == "Yes" %}
    {% assign is_gift = true %}
  {% endif %}
{% endfor %}
```

5. Wrap every price in this check, including the column heading and the totals:

```liquid
{% unless is_gift %}
  <!-- your existing price or totals code -->
{% endunless %}
```

6. Preview one gift order and one normal order, then save.

`customAttributes` is Shopify’s name for [extra details attached to an order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order). Add `note` to the query as well if you want to print a gift message with `{{ order.note | escape }}`.

## Send the right document automatically

Leave your normal invoice email as it is. It goes to the customer’s email on the order, which is the buyer. For gifts, add one [Shopify Flow workflow](https://pixi.rldocs.com/docs/flow-integration-e391f632-82ce-420c-9be5-b71795cd161c) that sends the slip to your packing team:

1. Start with the **Order created** trigger.
2. Add a condition on the order’s `customAttributes`: **At least one of** them has the key `Gift` and the value `Yes`. Use the option to add both checks to the [same item](https://help.shopify.com/en/manual/shopify-flow/reference/conditions).
3. Add Pixi’s **Send document** action.
4. In **Send to email**, enter your packing table’s address, not the customer’s.
5. In **Template ID**, paste the gift form’s ID.
6. Test with a gift order, then turn the workflow on.

Sending through your own email needs Pixi’s Pro plan or above, and sending from Pixi’s address needs Plus. [Our Flow guide](/blog/pixi-shopify-flow-send-document) shows each screen.

## Does the buyer still need an invoice?

If your tax rules call for one, yes. A gift changes who opens the box, not who bought the goods. So the invoice is made out to the buyer and sent to them.

In India, there’s one more thing to plan for. [Rule 55A of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule55a_v1.00.html) says that when no e-way bill is needed, a copy of the tax invoice travels with the goods in the vehicle. A document pouch on the outside of the parcel keeps it out of the gift, but the friend may still see it. Ask your courier how they want invoices handed over, and ask your CA if you’re unsure.

For gifts going abroad, customs papers usually need a value. Ask your courier what must be on the parcel before you promise “no prices”.

## How Nisha handles it now

Nisha added the question to her cart page and made a gift form with space for a message. When a shopper picks **Yes**, Flow emails the gift slip to the packing table. The buyer’s invoice goes out by email as before.

Arjun’s rule is now simple: if a gift slip has arrived for an order, no invoice goes inside the box. Before each festival season, Nisha places one gift order to herself and opens it like a customer would.

To collect the message, see [adding a gift message box to your cart](/blog/shopify-cart-gift-message).

## FAQ

### Does a Shopify packing slip show prices?

Shopify’s list of packing slip variables has no price fields, and the default slip shows items and quantities. An edited template or an app’s design may differ, so print one and look.

### Can I print a gift message on the slip?

Yes. Collect it as an order note and print `order.note`. If you want a separate box for the message, add a second cart attribute, such as “Gift message”.

### Can the shopper mark only one item as a gift?

Yes, but that belongs to the product, not the order. Use a line item property. Our post on [custom options on invoices](/blog/shopify-custom-options-on-invoice) shows how to print those.

### Will the gift recipient get an email with prices?

Only if their email address was entered at checkout, or you added it to an email yourself. Shopify’s order emails go to the address on the order.

### What if the shopper forgets to pick “Yes”?

Look for order notes that mention a gift, or a shipping name that’s different from the billing name. Neither proves it’s a gift, so ask the buyer when you’re not sure.

**Related:** [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Email Invoices with Shopify Flow and Pixi](/blog/pixi-shopify-flow-send-document) · [Custom Options Missing From Your Shopify Invoice?](/blog/shopify-custom-options-on-invoice) · [Email Packing Slips to Your Warehouse Automatically](/blog/email-packing-slips-warehouse-shopify)
