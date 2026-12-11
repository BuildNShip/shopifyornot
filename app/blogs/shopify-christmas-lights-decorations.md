---
title: "Christmas Lights and Decorations for Shopify"
description: "Add Christmas lights and hanging decorations to Shopify with SFX: Holiday Lights, Holiday Decorations, how they overlap at the top and how to pair them with snow."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Seasonal Effects Guides"
tags: ["SFX", "Christmas", "Holiday Lights", "Tutorial"]
keywords: ["shopify christmas lights", "shopify christmas decorations", "shopify holiday theme effects", "SFX holiday lights"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-christmas-lights-decorations.webp"
    alt: "Poster-style cover: “Lights up top” beside the SFX Holiday Lights and Holiday Decorations app embeds switched on, lights that stay while scrolling, and Snowfall added too"
---

Christmas lights on a Shopify store give your header a holiday look without touching your theme. This guide covers SFX’s two top-of-page Christmas effects, **Holiday Lights** and **Holiday Decorations**: their settings, how they overlap and how to use them with falling snow.

We’re a Shopify agency, and we don’t build SFX. This guide is an independent walkthrough based on [SFX’s public documentation](https://sfx.rldocs.com/).

**Steps checked against the SFX docs on December 11, 2026.** This is one of our [SFX guides](/blog/sfx-seasonal-effects-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield turned on both Holiday Lights and Holiday Decorations at Ridgeline Roasters, expecting a string of bulbs with ornaments under it.

Instead the two sat in the same spot. The bulbs and the hanging stars piled up over her logo, and the lights stayed stuck to the top of the screen as she scrolled. She wanted one clean holiday look at the top, plus the snow she already had.

## When to use it

- **You want a Christmas look across the top of your store.**
- **You want to pick between lights and hanging decorations,** or use both.
- **You already have snow and want to add to it:** see our [snowfall effect guide](/blog/shopify-snowfall-effect) first.
- **The effect is on but you can’t see it:** go to [Seasonal effect not showing on Shopify](/blog/sfx-effect-not-showing).

## Holiday Lights vs Holiday Decorations

Both effects sit at the top of your store. The difference is what they show and how they behave when shoppers scroll.

| | Holiday Lights | Holiday Decorations |
| --- | --- | --- |
| What it shows | A string of glowing colored bulbs | Swinging snowflakes, stars and Christmas trees |
| Name in the theme editor | **SFX - Holiday Lights** | **SFX - Holiday Decorations** |
| Main setting | **Scrolling Behaviour** | **Decoration Size** |
| When shoppers scroll | Stays at the top of the screen by default, or scrolls away | Scrolls away with the top of the page |
| On screens 600px wide or narrower | Smaller bulbs | Smaller decorations |
| To hide on mobile | Turn off **Show on Mobile** | Turn off **Show on Mobile** |

## How to add Holiday Lights

1. Click **configure** on **Holiday Lights** in SFX, or open **SFX - Holiday Lights** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Choose a **Scrolling Behaviour**.
4. Click **Save**.

| **Scrolling Behaviour** | What shoppers see |
| --- | --- |
| **Show** (default) | The lights stay at the top of the screen as shoppers scroll |
| **Hide** | The lights scroll away with the top of the page |

The lights sit over the top of your page, so they can cover part of your header. Shoppers can still click through them, so your menu and cart icon keep working underneath.

## How to add Holiday Decorations

1. Click **configure** on **Holiday Decorations** in SFX, or open **SFX - Holiday Decorations** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Set the **Decoration Size**, from 10% to 100%. The default is 40%.
4. Click **Save**.

The decorations hang from the top of the page and scroll away as shoppers scroll down.

**configure** always opens your published theme’s editor. To add either effect to another theme, open that theme’s editor from **Online Store > Themes** and turn the embed on there.

## Using both at once

You can turn on as many SFX effects as you like. The docs note that effects in the same spot, like Holiday Lights and Holiday Decorations at the top of the page, can overlap.

If you want both, three settings help you live with the overlap:

- **Set Holiday Lights’ Scrolling Behaviour to Hide.** Both effects then scroll away together, instead of the lights staying fixed over your page.
- **Lower Decoration Size.** Smaller decorations take up less of the top of the page.
- **Check your header.** Look at your logo, menu and cart icon with both effects on before you leave them live.

If the top still looks crowded, pick one. Turn off the other effect’s app embed and click **Save**. Its settings stay in the embed if you change your mind.

## Adding snow

Snowfall doesn’t sit only at the top: it falls over the whole page by default. Turn on **SFX - Snowfall** next to your lights or decorations, then set it up with our [snowfall effect guide](/blog/shopify-snowfall-effect).

If you want everything kept to the top, type a selector in Snowfall’s **Selector (optional)**, for example `#shopify-section-header`. The snow then stays inside your header section.

## Mobile and pages

- **On phones:** both effects show smaller on screens 600px wide or narrower. Turn off **Show on Mobile** to hide them there.
- **Snow on phones works differently.** Snowfall hides by device, not screen width, so check it on a real phone.
- **On some pages only:** tick **Only show on selected pages** in the embed’s **Pages** settings. See our [seasonal effects pages and mobile guide](/blog/shopify-seasonal-effects-pages-mobile).

## Good to know

- **Effects are saved per theme.** If you publish a different theme, turn them on in that theme too.
- **SFX doesn’t switch effects on or off by date.** Turn them off yourself after the holidays.
- **Effects don’t show in checkout.**

## How Dana uses it now

Dana kept both effects. She set Holiday Lights’ **Scrolling Behaviour** to **Hide**, so the bulbs now scroll away with the decorations, and lowered **Decoration Size** from 40% to 25% so the stars no longer cover her logo.

Her snow stays inside the header with `#shopify-section-header`, so the whole holiday look sits at the top and her product pages stay clear.

## FAQ

### How do I add Christmas lights to my Shopify store?

Install SFX, click **configure** on **Holiday Lights** and click **Save** in the theme editor. The app embed is **SFX - Holiday Lights**.

### Why are the Christmas lights covering my header?

The lights sit over the top of your page. Shoppers can still click through them. To have them scroll away, set **Scrolling Behaviour** to **Hide**.

### Can I use Holiday Lights and Holiday Decorations together?

Yes, but they share the top of the page and can overlap. Lower **Decoration Size**, or set the lights to **Hide**, and check your header.

### Can I add snow with the Christmas lights?

Yes. Turn on **SFX - Snowfall** as well. Use **Selector (optional)** to keep the snow inside one section, like your header.

### How do I hide the Christmas decorations on mobile?

Turn off **Show on Mobile** in the effect’s app embed and click **Save**. It hides them on screens 600px wide or narrower.

**Next:** [Black Friday Sale Badges and Cards on Shopify](/blog/shopify-black-friday-sale-badge).
