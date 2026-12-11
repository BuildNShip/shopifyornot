---
title: "Show Seasonal Effects on Some Pages or Off Mobile"
description: "Limit an SFX seasonal effect to certain pages or one collection template, hide it on phones, turn it on in other themes, and switch it off when the season ends."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Seasonal Effects Guides"
tags: ["SFX", "Seasonal Effects", "Mobile", "Tutorial"]
keywords: ["shopify effect on specific pages", "hide seasonal effect on mobile shopify", "shopify effect one collection template", "turn off snow after christmas shopify"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-seasonal-effects-pages-mobile.webp"
    alt: "Poster-style cover: “Only on the pages you pick” beside Only show on selected pages ticked, the home page ticked, a collection.holiday template and Disable on Mobile off"
---

Every SFX effect shows on every page of your store and on phones until you change it. This guide covers the settings that narrow that down: which pages, which templates, which devices and which themes, plus switching an effect off when its season ends.

We’re a Shopify agency, and we don’t build SFX. This guide is an independent walkthrough based on [SFX’s public documentation](https://sfx.rldocs.com/).

**Steps checked against the SFX docs on December 11, 2026.** This is one of our [SFX guides](/blog/sfx-seasonal-effects-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield has snow and Holiday Lights running across all of Ridgeline Roasters. She wants the snow only on her home page and her holiday gift collection, not on her product pages.

On her phone, the lights cover part of her small header. She wants them off there, but she’s happy to keep the snow on phones.

## When to use it

- **An effect should show only on certain pages,** or on one collection template.
- **An effect looks crowded on phones.**
- **You publish a new theme** and your effects need to follow.
- **The season is over.**
- **The effect isn’t showing at all:** see [seasonal effect not showing](/blog/sfx-effect-not-showing).

## Choose the pages an effect shows on

1. Open the effect under **App embeds** in the theme editor (**Online Store > Themes > Customize**).
2. Under **Pages**, tick **Only show on selected pages**.
3. Tick each kind of page the effect should show on.
4. Click **Save**.

| Setting | Shows the effect on |
| --- | --- |
| **Home page** | Your home page. Ticked by default. |
| **Product pages** | Every product page |
| **Collection pages** | Every collection page |
| **Collections list page** | The page that lists all collections |
| **Pages, like About or Contact** | Pages you created under **Online Store > Pages** |
| **Blog and article pages** | Blogs and blog posts |
| **Cart page** | The cart page |
| **Search results page** | Search results |

Because **Home page** is ticked by default, untick it if you don’t want the effect there.

## Show an effect on one collection template only

To show an effect on one collection rather than every collection, use **Specific templates**. Type template names separated by commas, using the file name from your theme’s templates folder without `.json`, like `collection.holiday, product.gift`.

The effect then also shows on pages that use those templates, on top of any kinds of page you ticked.

**Example:** to show snowfall only on your home page and a holiday collection that uses the `collection.holiday` template, tick **Only show on selected pages**, keep **Home page** ticked and type `collection.holiday` in **Specific templates**. Leave **Collection pages** unticked, or the snow shows on every collection.

## Hide an effect on mobile

Most effects have a setting to hide them on mobile, but it works in one of two ways.

| Effect | Setting | Hides the effect on |
| --- | --- | --- |
| Holiday Lights, Holiday Decorations, Spidy World, BFS Card, BFS Neon, BFS Label | Turn off **Show on Mobile** | Screens 600px wide or narrower |
| Kitty Walk | Turn on **Disable on Mobile** | Screens 600px wide or narrower |
| Snowfall, Love Blast, Laughing Pumpkins | Turn on **Disable on Mobile** | Phones and tablets, whatever the screen size |
| Skeleton Walk | None | Not available. It always shows on mobile. |
| Love Lights | None | Always hidden on screens 600px wide or narrower |

1. Open the effect under **App embeds** in the theme editor.
2. Change **Show on Mobile** or **Disable on Mobile**.
3. Click **Save**.

## Device or screen width: how to test

The two kinds of setting need different checks.

- **Screen width effects** (the first two rows) hide at 600px wide or narrower, so a narrow browser window is a fair first check, then confirm on a phone.
- **Device effects** (Snowfall, Love Blast, Laughing Pumpkins) check the device. Resizing your computer’s browser window or using the theme editor’s mobile preview doesn’t hide them. Check on a real phone.

Some effects also show smaller on screens 600px wide or narrower, even when they’re not hidden.

If you keep snow on phones, Snowfall has its own **Number of Snowflakes - Mobile** setting, from 0 to 100 (default 50). The docs suggest keeping it low, because older phones can show a slower animation.

Skeleton Walk has no mobile setting. If you don’t want it on phones, the docs’ only option is to limit the pages it shows on.

## Turn effects on in another theme

Effects are saved per theme, and **configure** in SFX always opens your published theme. To add an effect to another theme:

1. Go to **Online Store > Themes** in your Shopify admin.
2. Click **Customize** on the theme you want to change.
3. Click the **App embeds** icon in the theme editor’s sidebar.
4. Turn on the effect, for example **SFX - Holiday Lights**.
5. Click **Save**.

Shopify’s Help Center notes that when you change your published theme, apps aren’t active by default in the new one. Check your effects right after publishing.

## Turn an effect off after the season

SFX doesn’t switch effects on or off by date. When a season ends:

1. Open **App embeds** in the theme editor.
2. Turn off the effect’s switch.
3. Click **Save**.

Your settings stay in the embed while it’s off, including the pages, templates and mobile choices above. Turning it on next year brings back the same setup. You don’t need to uninstall SFX to remove an effect.

For a sale with a fixed end, our [countdown timer guide](/blog/shopify-countdown-timer-guide) covers a different kind of time-based banner.

## How Dana uses it now

Dana ticked **Only show on selected pages** on **SFX - Snowfall**, kept **Home page**, and typed `collection.holiday` in **Specific templates**. On **SFX - Holiday Lights**, she turned off **Show on Mobile**. She checked the lights with a narrow browser window and the snow on her phone, then lowered the mobile snowflake count to 30.

## FAQ

### Can I show an effect on only one collection page template?

Yes. Tick **Only show on selected pages**, leave **Collection pages** unticked and type the template name, like `collection.holiday`, in **Specific templates**.

### How do I hide snow on mobile in Shopify?

Turn on **Disable on Mobile** in the **SFX - Snowfall** embed and click **Save**. It checks the device, so test on a real phone.

### Why does the snow still show in the mobile preview?

Snowfall, Love Blast and Laughing Pumpkins check the device, not the screen size. The theme editor’s mobile preview doesn’t hide them, but a phone will.

### How do I turn off the snow after Christmas?

Turn off the **SFX - Snowfall** app embed and click **Save**. Your settings stay for next year.

### Can I schedule an effect by date?

No. Turn each effect on when its season starts and off when it ends.

**More SFX guides:** [SFX Seasonal Effects review](/blog/sfx-seasonal-effects-review).
