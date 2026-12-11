---
title: "Customize the Hype Bundles Quantity Break Block"
description: "Change the Hype Bundles quantity break block’s text, defaults and placeholders, translate it, and use its JavaScript events: tier-change, add-volume, requestAdd."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Bundle Guides"
tags: ["Hype Bundles", "Volume Discounts", "Translations", "Developers"]
keywords: ["Hype Bundles volume block text", "shopify quantity break block customize", "hype-v2:tier-change", "Hype Bundles JavaScript events"]
readingTime: "7 min read"
cover:
    url: "/blog/hype-bundles-volume-block-customize.webp"
    alt: "Poster-style cover: a quantity-break block relabelled from items to bags"
---

The quantity break block that Hype Bundles adds to your product page comes with English defaults: “BUY MORE, SAVE MORE” on top, “SAVE 15%” badges and an “Add 3 items - $51.30” style button. You can reword every one of those, translate them, and, if you have a developer, react to what the shopper picks with JavaScript.

We’re a Shopify agency, and we don’t build Hype Bundles or have any tie to its developer. This guide is an independent walkthrough based on [Hype Bundles’ public documentation](https://bundle-docs.usehype.com/).

**Steps checked against the Hype Bundles docs on December 11, 2026.** This is one of our [Hype Bundles guides](/blog/hype-bundles-review).

## Dana’s story

*Dana and Theo are fictional composites, not real clients: we made them up to show how a typical US store would use these features.*

Dana Whitfield’s coffee quantity breaks at Ridgeline Roasters work, but “items” reads oddly for coffee. She wants the block to say “bags”, with a button like “Add 3 bags”, and a short note about free grinding under the button.

Theo, who helps with her theme code, also wants to know when a shopper switches between 1, 3 and 6 bags, so he can update a shipping note elsewhere on the page.

## When to use it

- **The default words don’t fit your product,** such as bags, bottles or packs instead of items.
- **You sell in more than one language** and want the block translated.
- **You want a note under the button** on the Stacked list layout.
- **A developer needs to react to the shopper’s choice** on the product page.
- **You want to change colors or hide parts:** see our [design and A/B test guide](/blog/shopify-bundle-design-ab-test) for Design settings and CSS.
- **You haven’t set up the offer yet:** start with our [quantity breaks guide](/blog/shopify-quantity-breaks-hype-bundles).

## How to change the block’s text

**Text & translations** is at the bottom of the **Offer** step for a volume discount.

1. Open the offer and go to **Text & translations**.
2. Edit a field, for example **Title** or **CTA label**.
3. Click **Save**.

The **Preview** updates as you type. Empty fields use the defaults, and an empty **Title** uses the offer name. Keep placeholders such as `{price}`; each field’s hint lists the ones it accepts ([docs](https://bundle-docs.usehype.com/docs/change-the-block-s-text-and-translations-3f21f4b9-b6d3-44ad-83ff-00331548cd1b)).

## Every volume block field and its default

| Field | Default | Placeholders | Where it shows |
| --- | --- | --- | --- |
| **Eyebrow** | `BUY MORE, SAVE MORE` | None | Above the title |
| **Title** | Offer name when blank | None | Block heading |
| **Item singular** | `item` | None | Label for quantity 1 and the button unit |
| **Item plural** | `items` | None | Label for larger quantities and the button unit |
| **Per unit note** | `{price} / {unit}` | `{price}`, `{unit}` | Tiles only: the selected summary for quantities above 1 |
| **Save badge** | `SAVE {value}%` | `{value}` | Each option that saves a percentage |
| **Save badge amount** | `SAVE {amount}` | `{amount}` | Each **Amount off** or **Set price** option that saves money, and every saving option when the offer has a **Set price** break |
| **CTA label** | `Add {quantity} {unit} - {price}` | `{quantity}`, `{unit}`, `{price}` | The block’s button; price is the selected total |
| **CTA busy** | `Adding…` | None | Button while adding |
| **CTA added** | `Added to cart` | None | Button after a successful add |
| **CTA error** | `Couldn’t add to cart. Try again` | None | Error below the button area |
| **Popular badge** | `POPULAR` | None | No visible effect on volume offers |
| **Footnote** | Empty | None | Stacked list only: below the button area when filled |

A few details worth knowing:

- **Per unit note** is unavailable on Stacked list. On Tiles, `≈` marks a rounded price.
- **`{unit}` removes a trailing “s”** from the selected item label, so “bags” becomes “bag” in “$17.10 / bag”. For other languages, write the unit directly, for example `{price} per bottle`.
- **There’s no per-option title editor** and no editable **Sold out** button text on volume offers.
- **To hide an element,** use CSS rather than an empty field. Hype’s [CSS doc](https://bundle-docs.usehype.com/docs/style-bundles-with-css-fa77ddc4-6892-4ab1-83a1-6353dc028e4f) lists the parts.

## How to translate the block

Each language your store publishes, other than the default, gets its own tab next to **Default** in **Text & translations**.

1. Click the language’s tab.
2. Type your translation in each field. An empty field uses the **Default** text.
3. Click **Save**.

The **Preview** shows the selected tab, and shoppers see the translation for the language they browse in. While you edit an A/B test variant, this section is called **Text**, has no language tabs and changes that variant only.

The cart and checkout label is separate: it comes from the offer’s **Name** and, with a **Set price** break, the **Discount label suffix**. Custom suffix wording is used in every checkout language ([docs](https://bundle-docs.usehype.com/docs/volume-discount-970d2521-a49d-4389-af4d-52ada49f96b4)).

## For developers: the block’s JavaScript events

This part is for whoever maintains your theme code. The volume discount doc’s **Customize with code** section says to copy the offer’s **CSS class** from **Offer** > **Advanced**, then paste code into **Custom JS** in the **Hype: Bundles** app embed, without `<script>` tags. Its example logs option changes:

```js
(() => {
  const selector = '.hype-offer-YOUR_OFFER_ID';
  document.addEventListener('hype-v2:tier-change', (event) => {
    const block = event.target;
    if (!(block instanceof Element) || !block.matches(selector)) return;
    const { tier, index } = event.detail;
    console.log({ index, quantity: tier.quantity, total: tier.priceCents });
  });
})();
```

Replace `.hype-offer-YOUR_OFFER_ID` with the class you copied.

### Hooks both layouts expose

| Hook | What it does and its limits |
| --- | --- |
| `hype-volume-tiles`, `hype-volume-stack` | Element names for Tiles and Stacked list |
| `.hype-offer-YOUR_OFFER_ID`, `[data-hype-offer-id="YOUR_OFFER_ID"]` | Target one offer; `.hype-block` targets every Hype block |
| `hype-v2:tier-change` | Fires when a different option is selected. Not on initial load, re-selecting the same option or variant repricing |
| `hype-v2:add-volume` | An add request, not confirmation the cart changed. Don’t add the items again in a listener |
| `block.requestAdd()` | Requests the current selection. Returns `false` when unavailable, busy or without a tier; `true` means a request was sent, not that it succeeded |
| `cta-state` | Cart feedback: `busy`, `added`, `error`, then `idle`; may be absent before the first request |
| `cta="none"` | The block’s button is absent. Set buttons through **Placement**, not by setting this yourself |

Both events bubble to `document`, and `event.target` is the block.

### What’s in event.detail

| Value | Meaning |
| --- | --- |
| `index` | Zero-based option index, in quantity order |
| `tier.quantity` | Number of units |
| `tier.unitLabel` | Singular or plural item label |
| `tier.priceCents` | Discounted total in the shopper’s currency, in minor units, already converted |
| `tier.compareAtCents` | Optional regular total before the discount; absent when there’s no saving |
| `tier.saving` | Optional. `discount` is `percentage`, `amount` or `setPrice`; `cents` is the saving in minor units; `percent` is present when the badge shows a percentage. Absent when the option saves nothing or badges are off |

### Limits to plan around

- **No event on initial load or repricing.** These events alone can’t keep your theme’s price and quantity fields in sync.
- **No public selection getter or setter,** and no built-in two-way sync with theme fields; that needs a custom integration.
- **CSS can’t add missing prices** inside options.

## How Dana uses it now

Dana set **Item singular** to “bag” and **Item plural** to “bags”, so the button reads “Add 3 bags - $51.30”, and filled **Footnote** with a line about free grinding, which shows because she uses Stacked list. Theo added a `hype-v2:tier-change` listener for her offer’s class that updates a shipping note when `tier.quantity` changes.

## FAQ

### How do I change “Buy more, save more” on the Hype Bundles block?

Edit **Eyebrow** in **Text & translations** on the volume discount’s **Offer** step, then click **Save**.

### How do I change “items” to another word?

Set **Item singular** and **Item plural**. They’re used in option labels and the button.

### Why doesn’t my Footnote or Per unit note show?

**Footnote** shows only on Stacked list, and **Per unit note** only on Tiles. Check **Storefront style**.

### Can I translate the quantity break block?

Yes. Each published language gets a tab in **Text & translations**; empty fields fall back to the **Default** text.

### How do I know which quantity a shopper selected?

Listen for `hype-v2:tier-change` in the app embed’s **Custom JS**. `event.detail.tier.quantity` gives the units, but it doesn’t fire on initial load.

**More Hype Bundles guides:** [Hype Bundles review](/blog/hype-bundles-review).
