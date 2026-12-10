---
title: "Customize Your Shopify Cart Drawer Design"
description: "Customize a Shopify cart drawer’s design with Hype Cart Drawer: templates, colors, fonts, drawer width, panel style, the launcher, translations and confetti."
date: "2026-12-10"
author: "Team ShopifyOrNot"
category: "Cart Drawer Guides"
tags: ["Hype Cart Drawer", "Cart Drawer", "Design", "Tutorial"]
keywords: ["shopify cart drawer design", "customize shopify cart", "shopify cart drawer template", "Hype Cart Drawer design"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-cart-drawer-design.webp"
    alt: "Poster-style cover: “Your colors, your cart” beside three cart drawers in light, dark and warm styles"
---

Shopify cart drawer design matters because the drawer sits on top of your store: if it looks borrowed, shoppers notice. Hype Cart Drawer lets you set the look without code, from a one-click template down to fonts, width and the floating cart button.

We’re a Shopify agency, and we don’t build Hype Cart Drawer or have any tie to its developer. This guide is an independent walkthrough based on [Hype Cart Drawer’s public documentation](https://cart-docs.usehype.com/).

**Steps checked against the Hype Cart Drawer docs on December 10, 2026.** This is one of our [Hype Cart Drawer guides](/blog/hype-cart-drawer-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s Ridgeline Roasters site is cream paper and deep green, with a serif for headings. Her new cart drawer works, but it doesn’t look like her store yet.

She also ships to Canada, and some of her Canadian shoppers browse in French. She decided to match the drawer to her brand, translate its text, and add a small celebration when someone adds their first bag.

## When to use it

- **Your drawer is live but looks generic.** If it isn’t live yet, start with [adding a slide-out cart drawer](/blog/shopify-slide-cart-drawer).
- **You need changes the settings don’t cover,** like a Floating drawer’s corners: see [styling with CSS and JavaScript](/blog/shopify-cart-drawer-css-javascript).
- **You want to compare two looks:** see [A/B testing your cart drawer](/blog/shopify-cart-ab-test-analytics).

## How to pick a Shopify cart drawer template

A template sets the drawer’s colors, corner radius, fonts and width in one click. You pick one when you create a cart, and you can change it any time.

| Template | Look | Font | Heading font | Drawer width |
| --- | --- | --- | --- | --- |
| **Bold** | Clean and versatile, in your theme’s font | Theme font | Same as body | 420 pixels |
| **Noir** | Dark surfaces, light buttons, soft contrast | Modern sans | Same as body | 420 pixels |
| **Atelier** | Bone paper, green ink and hairline rules | Classic serif | Editorial serif | 440 pixels |

Switching template replaces your colors, **Font**, **Heading font** and **Drawer width**, and clears any font name you typed. Your modules and text stay. To undo a switch, click **Discard** before you save.

![Hype Cart Drawer listing art: three cart drawer styles side by side, light, dark and warm](/blog/hype-cart/listing-styles.webp)

*Image: Hype Cart Drawer App Store listing.*

## Change colors and fonts

1. Open **Design** in the cart editor.
2. Click a card under **Template**.
3. Choose a **Font** and a **Heading font**.
4. Pick a **Theme** swatch or **Custom** under **Color**.
5. Open **Fine-tune colors** to set **Card background**, **Border**, **Text**, **Title**, **Button background** or **Button text**.
6. Set **Corner radius** (0 to 40 pixels), **Spacing** (0 to 48) and **Title size** (10 to 32) under **Size & shape**.
7. Click **Save**.

**Heading font** styles the drawer title and the **Product recommendations** and **Free gifts** headings. **Font** styles everything else. **Spacing** is the padding on the left and right of the drawer.

| Font option | What it does |
| --- | --- |
| **Theme font** | Uses your store’s font. The preview shows a stand-in |
| **Modern sans**, **Geometric sans**, **Humanist sans**, **Editorial serif**, **Classic serif**, **Monospace** | Uses fonts already on the shopper’s device. Nothing is downloaded |
| **Custom (loaded by your theme)** | Uses a font your theme already loads. Type it in **Font family** exactly as your theme declares it |
| **Google Font** | Loads a font from Google Fonts on your store. Pick one under **Google font name**, or choose **Other…** and type its name in **Font name** |
| **Same as body** | Heading font only: uses the same font as **Font** |

In **Design**, a swatch doesn’t change a button that has its own **Button background**; **Noir** and **Atelier** start with one.

![Hype Cart Drawer listing art: color swatches and font samples beside a cart drawer](/blog/hype-cart/listing-colors-fonts.webp)

*Image: Hype Cart Drawer App Store listing.*

## Set the drawer size, panel style and launcher

The editor’s **General** panel sets the heading, the drawer’s width and shape on desktop, and the floating cart button.

1. Open **General** in the cart editor.
2. Type a **Title**, enter a **Drawer width** and choose a **Panel style**.
3. Turn **Show launcher bubble** on or off and pick a **Launcher position**.
4. Click **Save**.

| Setting | What it does | Default |
| --- | --- | --- |
| **Title** | The heading at the top of the drawer | Your cart |
| **Drawer width** | Width on desktop, from 280 to 720 pixels | 420 pixels, or 440 on Atelier |
| **Panel style** | **Flush** sits against the edge of the screen with square corners. **Floating** sits 12 pixels from the edges with rounded corners | Flush |
| **Show launcher bubble** | A floating cart button that opens and closes the drawer, with an item-count badge | On |
| **Launcher position** | Bottom right, Bottom left, Top right or Top left | Bottom right |

At 640 pixels wide and below, the drawer is always full screen, so **Drawer width** and **Panel style** don’t apply. **Corner radius** doesn’t round a **Floating** drawer.

## How to translate your Shopify cart drawer

The translate icon only shows when your store publishes more than one language.

1. Open the module or panel with the text.
2. Click the translate icon beside the field’s label.
3. Type the text for each language, or click **Auto-translate empty** to fill the blank ones.
4. Click **Done**, then **Save**.

To check, pick a language under **Language** in the preview settings. You can translate the drawer **Title**, every module’s text fields, each trust badge’s **Label**, each goal’s **Label** and **Reward name**, and each recommended product’s **Badge**. Product names, variant names and prices come from Shopify.

A language you leave empty shows your default text. A shopper on a regional language, such as fr-CA, sees your fr text unless you translated fr-CA separately. **Auto-translate empty** isn’t offered on **Custom HTML**.

## Add confetti when a product is added

1. Open the **Behavior** panel.
2. Turn on **Celebrate new products with confetti**.
3. In **Play it**, pick **For every new product** or **Only for the first product in the cart**.
4. Click **Save**.

Confetti is off in every new cart. Adding more of a product already in the cart doesn’t play it, but a different size or color does. It plays in the open drawer, and shoppers whose device is set to reduce motion don’t see it. **Free gifts** has its own confetti setting.

## Check your design in the preview

The preview shows unsaved changes. **Cart** shows the drawer **With items**, **With a discount** or **Empty**, and **Choose preview products** swaps in your own products. Your theme’s font and **Custom CSS** only show on your store.

## Good to know

- **Hype Cart Drawer is its own app, separate from Hype Discounts and Hype Bundles,** with its own setup, permissions and plan.
- **Switching template resets Drawer width** to that template’s width.
- **If you clear Title,** it goes back to Your cart.
- **On right-to-left storefronts,** the drawer opens from the left and the launcher moves to the opposite side.
- **The Save badge on discounted products and the Sold out label** on recommended products can’t be translated.

## How Dana uses it now

Dana chose **Atelier** for its cream and green, kept its **Classic serif**, and set a **Floating** panel. She translated the drawer into French with **Auto-translate empty**, then fixed a few fields by hand, and plays confetti **Only for the first product in the cart**.

## FAQ

### Can I change my Shopify cart drawer template after creating it?

Yes. Click another card under **Template** in **Design**. Your colors, fonts and width are replaced, but modules and text stay.

### Can the cart drawer use my theme’s font?

Yes. Choose **Theme font**, or **Custom (loaded by your theme)** and type the font family exactly as your theme declares it.

### Why doesn’t the drawer width change on my phone?

At 640 pixels wide and below, the drawer is always full screen.

### Does Hype Cart Drawer translate product names?

No. Product names, variant names and prices come from Shopify.

### Can I turn off the floating cart button?

Yes. Turn off **Show launcher bubble** in **General**.

**Next:** [Add Upsells and Free Gifts to Your Shopify Cart](/blog/shopify-cart-upsells-free-gifts).
