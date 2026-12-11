---
title: "Seasonal Effect Not Showing on Shopify? Fixes"
description: "Snow or another SFX effect not showing on your Shopify store or phone? Work through the app embed, the theme, page and mobile settings, and an app that won’t open."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Seasonal Effects Guides"
tags: ["SFX", "Seasonal Effects", "Troubleshooting", "Theme Editor"]
keywords: ["shopify snow effect not showing", "sfx effect not working", "shopify snowfall not showing on mobile", "SFX app won’t open"]
readingTime: "6 min read"
cover:
    url: "/blog/sfx-effect-not-showing.webp"
    alt: "Poster-style cover: “No snow on the store?” beside checks for the app embed, saving, the published theme and the selected pages setting"
---

A seasonal effect not showing on Shopify usually comes down to one switch: an app embed that’s off, unsaved or on a theme your customers don’t see. Here are the checks from SFX’s troubleshooting docs, one problem at a time.

We’re a Shopify agency, and we don’t build SFX. This guide is an independent walkthrough based on [SFX’s public documentation](https://sfx.rldocs.com/).

**Steps checked against the SFX docs on December 11, 2026.** This is one of our [SFX guides](/blog/sfx-seasonal-effects-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield built a holiday version of her Ridgeline Roasters theme in November. While her everyday theme was still live, she clicked **configure** on **Snowflakes** in SFX and saved.

On December 1 she published the holiday theme. The snow was gone, and she wanted to know why before customers noticed.

## When to use it

- **An effect never appears on your store,** even though you turned it on.
- **It shows on your computer but not your phone,** or on some pages but not others.
- **SFX itself won’t load** in your Shopify admin.
- **First-time setup:** start with our [SFX review](/blog/sfx-seasonal-effects-review) or [add a snowfall effect](/blog/shopify-snowfall-effect).

## Snow not showing on my store at all

The effect’s app embed is off, the change wasn’t saved, or it’s on a theme your customers don’t see.

1. Go to **Online Store > Themes** and click **Customize** on your published theme.
2. Click the **App embeds** icon and check that the effect’s switch is on.
3. Click **Save**.
4. Reload your store.

The effect isn’t live until you click **Save** in the theme editor.

## I can’t find the effect in App embeds

Some effects have a different name in the theme editor from the one in SFX.

| In SFX | In the theme editor |
| --- | --- |
| **Snowflakes** | **SFX - Snowfall** |
| **Zombie Walk** | **SFX - Skeleton Walk** |
| **Black Friday Card** | **SFX - BFS Card** |
| **Black Friday Neon Card** | **SFX - BFS Neon** |
| **Black Friday Sale Label** | **SFX - BFS Label** |

The others have the same name after **SFX -**. Laughing Pumpkins isn’t on SFX’s **Seasonal Effects** page yet, so turn on **SFX - Laughing Pumpkins** in the theme editor.

## Effect disappeared after I changed my theme

Effects are saved per theme, and **configure** in SFX always opens your published theme. If you turned an effect on before publishing a different theme, it’s still on in the old one.

Shopify’s Help Center says the same: when you change your published theme, apps aren’t active by default in the new one. Open **Customize** on the theme your customers now see, turn the effect on under **App embeds** and click **Save**.

If your store has more than one market, the theme editor has a **Market** drop-down for app embeds. Shopify says changes apply to the **Store default** if you don’t pick a market, so check which one you changed.

## Snow not showing in theme preview or live store

If the SFX embed is on and saved but no snow shows anywhere, check what else is turned on under **App embeds**.

If another app also adds snow or a similar effect, turn its app embed off so only one runs, then test.

## It shows on some pages but not others

**Only show on selected pages** is ticked in the effect’s settings. Tick the missing kind of page, or untick **Only show on selected pages** to show it everywhere, then click **Save**. Our [pages and mobile guide](/blog/shopify-seasonal-effects-pages-mobile) covers every option.

## Snowfall doesn’t show on some pages

**Selector (optional)** in the Snowfall settings has a selector that isn’t on those pages. If a page doesn’t have that section, no snow shows on it. Clear the field to cover the whole page, or type a selector every page has.

## Why is snow not showing on my phone?

The effect is hidden on mobile. Turn on **Show on Mobile**, or turn off **Disable on Mobile**, and click **Save**.

Two effects behave differently:

- **Love Lights** never shows on screens 600px wide or narrower.
- **Skeleton Walk** has no mobile setting, so it always shows on phones.

Snowfall, Love Blast and Laughing Pumpkins check the device, not the screen size. Resizing your browser window or using the theme editor’s mobile preview doesn’t hide them, so check on a real phone.

## Snow, hearts or pumpkins take a moment to appear

These effects start once the page has finished loading, so a slow page shows them later.

## SFX app won’t open

If SFX shows an error, asks you to log in or shows a blank page, open it once from your Shopify admin: click **Apps**, then **SFX - Seasonal Effects**, and wait for it to load. Your effects keep running on your store while the app is closed.

- **Blank or keeps loading:** reload, then open your admin in a private window or another browser. If it opens there, turn off your ad blocker or privacy extensions.
- **A permissions screen:** review it and approve. Shopify asks again whenever an app’s permissions change.
- **SFX isn’t in your Apps list:** it was uninstalled. Reinstall it from the [SFX listing](https://apps.shopify.com/seasonal-effects-all), then turn your effects on again.

You don’t need the app open to change an effect. Every setting is in the theme editor under **App embeds**.

## If none of these fix it

Message the SFX team from the chat inside the app or from its help center. The docs ask you to include:

- Your store’s URL and the page where the problem shows.
- The name of the effect.
- What you expected and what you saw.
- A screenshot or short recording, and whether it happens on a phone or a computer.

## How Dana uses it now

Dana’s problem was the theme check. **configure** had turned the snow on in her old live theme. She opened **Customize** on the holiday theme, turned on **SFX - Snowfall**, clicked **Save** and checked on her phone. Now she turns effects on in a theme right after publishing it.

## FAQ

### Why is my snow effect not showing on Shopify?

Check that the **SFX - Snowfall** app embed is on in your published theme and that you clicked **Save**. If you recently changed themes, turn it on in the new one.

### Why is snow not showing on my phone?

**Disable on Mobile** is on. Turn it off and click **Save**, then check on a real phone, since Snowfall checks the device, not the screen size.

### Why does the effect show on my home page but not product pages?

**Only show on selected pages** is ticked without **Product pages**. Tick it, or untick the option to show the effect everywhere.

### Do I need SFX open for my effects to work?

No. Effects keep running while the app is closed, and every setting is in the theme editor.

### Should I reinstall SFX if it won’t open?

Open it from **Apps** in your Shopify admin first. Reinstalling is only for when SFX is missing from your Apps list, and you’ll need to turn your effects on again.

**More SFX guides:** [SFX Seasonal Effects review](/blog/sfx-seasonal-effects-review).
