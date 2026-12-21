---
title: "Add Product Images to Shopify Packing Slips"
description: "Product images on a Shopify packing slip: they print by default, so here’s why yours are missing, tiny or the wrong color, plus the code to fix each one."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Pixi Guides"
tags: ["Pixi", "Packing Slips", "Product Images", "Fulfillment"]
keywords: ["product images on shopify packing slip", "shopify packing slip images missing", "shopify pick list with images", "variant image packing slip"]
readingTime: "8 min read"
cover:
    url: "/blog/product-images-shopify-packing-slip.webp"
    alt: "Poster reading “Photos on packing slip” beside a checklist: sage candle – 2; sand candle – 1; photo – small; wrong picks – fewer"
---

You should already see product images on Shopify packing slips: the default slip prints one beside each item. If yours has none, the image code was probably removed from your template, or the product has no photo.

If the photo is there but shows the wrong color, that variant most likely has no image of its own. You can fix all of this without an app.

We’re a Shopify agency running stores for Indian brands, and we build [Pixi Order Printer](https://apps.shopify.com/pixi-order-printer), the order document app covered near the end.

**Steps checked against the Shopify Help Center, shopify.dev and the [Pixi documentation](https://pixi.rldocs.com/) on December 21, 2026.** We haven’t run the code on a live store, so test it on one order first.

## Nisha’s problem

*Nisha is a composite, not a real client: her store brings together situations we see often on the Shopify stores we run.*

Nisha sells one candle in three glass colors: amber, sage and sand. On the slip they read “Evening Candle – Sage” and “Evening Candle – Sand”, one line apart.

Arjun packed sand for sage twice in a week. Nisha turned to photos for help, and found that every line showed the same amber jar. The picture was making things worse.

## Find your problem

| What you see | Likely cause | Go to |
| --- | --- | --- |
| No images on any item | Image code removed, or a custom template | Put the image back |
| No image on some items | Those products have no photo | Add the photo in Shopify |
| Same photo for every color | Variants have no image of their own | Fix the variant image |
| Photos too small to help | The template’s image size | Make it bigger |
| Shows in preview, not on paper | Image stored outside Shopify | Use images stored in Shopify |

## Product images on Shopify packing slips: put them back

1. Go to **Settings → Shipping and delivery**.
2. In **Documents**, open your default packing slip.
3. Look in the code for `line_item.image`. If it’s there, the code is fine, so check the product’s photo.
4. If it’s missing, find the loop that starts `{% for line_item in line_items_in_shipment %}`.
5. Add this just before the item’s title:

```liquid
{% if line_item.image != blank %}
  {{ line_item.image | img_url: '240x240' | img_tag: '', 'slip-photo' }}
{% endif %}
```

6. In the `<style>` block at the end, set the printed size:

```css
.slip-photo { width: 20mm; height: auto; }
```

7. Click **Preview**, pick an order with several items, then **Save**.

This follows the image example in Shopify’s [packing slip variable reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/packing-slip-variable-reference), with a larger picture. The `if` line leaves a clean gap when a product has no photo.

Never changed the template on purpose? **Revert to default** brings back Shopify’s version, images included. It also wipes every other change, and [you can’t undo it](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/creating-document-templates). Duplicate the template first.

**Print packing slips** always uses your default slip. If you edited a second template, set it as the default or choose it under **Print multiple documents**.

## Same photo for every color? Fix the variant

Shopify’s [line item reference](https://shopify.dev/docs/api/liquid/objects/line_item) explains the wrong-color problem. A line item uses the variant’s image. If the variant has none, it falls back to the product’s main photo.

So the fix is on the product, not the slip:

1. In **Products**, open the product and go to its variants.
2. Give each color its own photo. Sizes of the same color can share one.
3. Preview a packing slip with two colors on it.

Choose photos that show the difference. Three jars shot in warm evening light can look identical at 20 mm. A plain, front-on photo on white works best for packing.

## Make the photo big enough

Decide on the printed size first, then ask for enough pixels. At 300 dots per inch, 20 mm needs about 236 pixels, so the 240-pixel copy above is a close match.

| Printed size | Pixels at 300 dpi | Good for |
| --- | --- | --- |
| 15 mm | 177 | Products that look very different |
| 20 mm | 236 | Most stores |
| 30 mm | 354 | Colors or patterns that are easy to confuse |

Bigger photos mean fewer items per page. On a 4 × 6 label, a slip with ten items can run to a second label. If your packers read the variant name well, keep the photo small.

Shopify’s default image code uses a value called `desired_image_size`. If you see it in your code, look for where it’s set and raise it there.

## Print images on the pick list too

A wrong pick starts at the shelf, before anyone reads the packing slip. Shopify’s pick list has a **Variant image** column, with no code:

1. In **Documents**, open your pick list, or click **Create document → Pick list**.
2. In **Columns**, select the variant image.
3. Drag it beside the variant name, preview and save.

More in [printing one pick list for several orders](/blog/shopify-pick-list).

## Don’t rely on the photo alone

Black-and-white printers and thermal labels turn sage and sand into the same gray. Always print the words too, and make the variant the loudest thing on the line:

```liquid
<strong style="font-size: 16px;">{{ line_item.variant_title }}</strong>
<span>{{ line_item.sku }}</span>
```

A clear SKU, such as EVE-SAGE and EVE-SAND, gives the packer a second check against the shelf label. If yours is blank, see [SKU not showing on your invoice](/blog/sku-not-showing-shopify-invoice).

## Add product images to a packing slip in Pixi

Shopify’s own slip is enough for many stores. Use Pixi when you want your own design, or a slip emailed as a PDF.

1. In Pixi, open **Templates**, click **Create Template** and choose **Final Order**.
2. Use **Preview** to look at the packing slip designs, and pick one that shows photos.
3. Click **Customize** and check for an image setting or column. Settings vary by design.
4. Preview an order with two colors of one product, then save.

### If your design has no image

You can add one in **Customize → Code editor**. That’s a code change, so printing the template needs Pixi’s **Plus** plan. Work on a copy.

In the **Query** tab, add this inside the line items’ fields:

```graphql
image { url(transform: { maxWidth: 240 }) }
product {
  featuredMedia {
    preview { image { url(transform: { maxWidth: 240 }) } }
  }
}
```

If the query already has `image` or `product`, add the missing parts inside it. The icon beside **Query** turns green when it’s valid. Then use this in the **Liquid** tab, inside the item loop:

```liquid
{% assign photo = item.image.url %}
{% unless photo %}
  {% assign photo = item.product.featuredMedia.preview.image.url %}
{% endunless %}
{% if photo %}
  <img src="{{ photo }}" alt="" style="width: 20mm; height: auto;">
{% endif %}
```

`item` is the loop’s name in Pixi’s docs examples. Your template may use another word, so copy the one you see there.

In Shopify’s API, a [line item’s `image`](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem) is the variant’s image, so the code adds the product’s main photo as a backup. For products that come in colors, you may prefer no photo to the wrong one. In that case, leave out the three `unless` lines.

`maxWidth` asks Shopify for a small copy, which keeps the file light. Full-size photos are the usual reason for a [PDF that’s too big](/blog/shopify-invoice-pdf-too-large).

On Plus, you can also ask Pixi AI: *“Add the variant’s image to the left of each item, 20 mm wide. Request images at a maximum width of 240 pixels. Make the variant name bold and larger.”*

## Test on one order

Pick or create one order with:

- two colors of the same product
- a product with no photo
- a quantity of 2 or more

Print it on the printer your packers use, not your office one. Then hand it to someone who doesn’t know the products and ask them to pick it. If they hesitate, the variant name or the photo needs work.

## How Nisha handles it now

Nisha gave each glass color its own plain photo, and that alone fixed the slip. Then she made the variant name bold, because the packing table’s printer has no color.

Now a new color doesn’t go on sale until it has a photo and a SKU. When Arjun finds two jars hard to tell apart on paper, he says so, and she changes the photo and not the template.

## FAQ

### Do Shopify packing slips include product images?

Yes. Shopify says its packing slips print an image beside each product by default. If yours don’t, check whether the code was removed.

### Why does my packing slip show the wrong variant image?

The variant probably has no image, so Shopify uses the product’s main photo. Add an image to that variant.

### How do I remove images from a packing slip?

Delete the image code from the template. Shopify shows [the exact lines](https://help.shopify.com/en/manual/fulfillment/managing-orders/printing-orders/customizing-packing-slips) in its packing slip guide.

### Can I print images on a 4 × 6 label?

Yes, but a thermal printer has no color. Use small photos with strong shapes, and rely on the variant name and SKU.

### Should invoices have product photos too?

Usually not. They help a packer more than an accountant, and they make the emailed file heavier.

**Related:** [Print a Pick List for Several Shopify Orders at Once](/blog/shopify-pick-list) · [Packing Slips, Gift and Return Forms in Pixi](/blog/pixi-packing-slips-gift-return-forms) · [Email Packing Slips to Your Warehouse Automatically](/blog/email-packing-slips-warehouse-shopify) · [Invoice PDF Too Big to Email? Make It Smaller](/blog/shopify-invoice-pdf-too-large)
