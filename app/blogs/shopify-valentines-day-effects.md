---
title: "Valentine’s Day Effects for Your Shopify Store"
description: "Add floating hearts, a row of hanging hearts or a walking cat to your Shopify store for Valentine’s Day with the free SFX app: every setting and mobile rule."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Seasonal Effects Guides"
tags: ["SFX", "Seasonal Effects", "Valentine’s Day", "Tutorial"]
keywords: ["shopify valentines day effects", "shopify floating hearts", "shopify valentine theme decorations", "SFX Love Blast"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-valentines-day-effects.webp"
    alt: "Poster-style cover: “Hearts all over the store” beside SFX Love Blast with 8 hearts, Love Lights hidden under 600px, Kitty Walk with the white kitty, and slow speed"
---

This guide sets up the three Valentine’s Day effects in SFX, a free Shopify app: Love Blast, Love Lights and Kitty Walk, with every setting and how each behaves on phones.

We’re a Shopify agency, and we don’t build SFX. This guide is an independent walkthrough based on [SFX’s public documentation](https://sfx.rldocs.com/).

**Steps checked against the SFX docs on December 11, 2026.** This is one of our [SFX guides](/blog/sfx-seasonal-effects-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield runs Ridgeline Roasters, a US coffee store. For February she builds a Valentine’s collection of gift sets and wants a few hearts on the home page and that collection, not on every product page. She also has a chat button in the bottom corner and wondered whether a walking cat would get in the way.

## When to use it

- **You want a light Valentine’s touch on your storefront** without editing theme code.
- **You haven’t installed SFX yet:** start with our [SFX Seasonal Effects review](/blog/sfx-seasonal-effects-review).
- **An effect is on but you can’t see it:** go to [Seasonal effect not showing on Shopify](/blog/sfx-effect-not-showing).

## The three Valentine’s effects at a glance

| Effect | What shoppers see | Name in the theme editor | Has settings |
| --- | --- | --- | --- |
| **Love Blast** | Floating hearts across the store | **SFX - Love Blast** | Yes |
| **Love Lights** | A row of swinging hearts across the top of the page | **SFX - Love Lights** | No |
| **Kitty Walk** | A cat walking along the bottom of the screen, left to right | **SFX - Kitty Walk** | Yes |

Each is its own app embed, so you can run one, two or all three.

## Step 1: Open the effect

There are two ways in:

1. Open SFX from **Apps** in your Shopify admin, find the effect on **Seasonal Effects** and click **configure**. Your published theme’s editor opens in a new tab with that effect’s app embed turned on.
2. Or go to **Online Store → Themes**, click **Customize** on your theme, click the **App embeds** icon and find the effect. Its name starts with **SFX -**.

The docs only describe the theme editor route for Love Lights. **configure** always opens your published theme; for an unpublished theme, use the theme editor. [Shopify’s app embed guide](https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps) covers the same panel.

## Step 2: Set up Love Blast

Love Blast fills your store with floating hearts. Turn on **SFX - Love Blast**, change any of these settings, then click **Save**.

| Setting | What it changes | Default |
| --- | --- | --- |
| **Number** | How many hearts show, from 2 to 100 | 8 |
| **Love Speed** | **Slow**, **Fast**, **Faster** or **Turbo** | **Slow** |
| **Love Sizes** | **Tiny**, **Small**, **Normal** or **Large** | **Normal** |
| **Disable on Mobile** | Hides the hearts on phones and tablets | Off |

**Disable on Mobile** checks the device, not the screen size. Shrinking your browser window or using the theme editor’s mobile preview won’t hide the hearts, so check on a real phone.

The hearts start once the page has finished loading, so on a slow page they show up a moment later.

## Step 3: Set up Love Lights

Love Lights hangs a row of swinging hearts across the top of your store.

1. Open **SFX - Love Lights** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Click **Save**.

There’s nothing else to set. It never shows on screens 600px wide or narrower, such as phones, and the hearts scroll away as shoppers scroll down.

## Step 4: Set up Kitty Walk

Kitty Walk sends a cat across the bottom of the screen, from left to right, again and again. Turn on **SFX - Kitty Walk**, adjust the settings, then click **Save**.

| Setting | What it changes | Default |
| --- | --- | --- |
| **Select Character** | **Nyan Kitty** or **White Kitty** | **White Kitty** |
| **kitty Size** | Size of the cat, from 30px to 300px | 150px |
| **Walking Speed** | Seconds to cross the screen once, from 2 to 30. Lower is faster. | 10 |
| **Disable on Mobile** | Hides the cat on screens 600px wide or narrower | Off |

The cat stays at the bottom of the screen as shoppers scroll. The docs note it can cover buttons at the bottom of the screen, like a chat button, while it passes. If that bothers you, try a smaller **kitty Size**, or limit the cat to a few pages (Step 5).

## How the mobile settings differ

| Effect | Mobile setting | What it hides |
| --- | --- | --- |
| **Love Blast** | Turn on **Disable on Mobile** | Phones and tablets, whatever the screen size |
| **Love Lights** | None | Always hidden on screens 600px wide or narrower |
| **Kitty Walk** | Turn on **Disable on Mobile** | Screens 600px wide or narrower |

So you can test Kitty Walk by narrowing your browser window, but not Love Blast. For the full table across every SFX effect, see [Show seasonal effects on some pages or off mobile](/blog/shopify-seasonal-effects-pages-mobile).

## Step 5: Show the effects on some pages only

Each effect shows on every page by default. To narrow it down:

1. Open the effect under **App embeds**.
2. Under **Pages**, tick **Only show on selected pages**.
3. Tick each kind of page it should show on. **Home page** is ticked by default.
4. To add a specific template, type its name in **Specific templates**, like `collection.valentines`. Use the file name from your theme’s templates folder without `.json`, and separate several with commas.
5. Click **Save**.

## Step 6: Turn the effects off after February 14

SFX doesn’t switch effects on or off by date. When the season ends, turn each Valentine’s app embed off and click **Save**. Your settings stay in the embed, so turning it back on next year brings back the same setup.

If you also run a Valentine’s sale with a deadline, our [Shopify countdown timer guide](/blog/shopify-countdown-timer-guide) covers that side.

## Good to know

- **SFX is free,** with no plans or charges.
- **Effects are saved per theme.** If you publish a different theme, turn the effects on in that theme too.
- **Effects don’t show in checkout,** only on your online store’s pages.

## How Dana uses it now

Dana runs Love Blast with **Number** at 8 and **Love Sizes** on **Small**, with **Only show on selected pages** ticked, **Home page** kept and her `collection.valentines` template in **Specific templates**.

She added Love Lights for desktop shoppers, knowing it won’t show on phones. She kept Kitty Walk on the home page only, at a smaller **kitty Size**, so it covers less of her chat button as it passes. On February 15 she turns all three embeds off.

For something to sell that week, see [planning a Valentine’s gift set](/blog/shopify-valentines-gift-set).

## FAQ

### How do I add floating hearts to my Shopify store?

Install SFX, turn on **SFX - Love Blast** under **App embeds** in the theme editor and click **Save**.

### Why are the hanging hearts not showing on my phone?

Love Lights never shows on screens 600px wide or narrower, and there’s no setting to change that. Love Blast and Kitty Walk can show on phones.

### Why do the hearts still show when I shrink my browser window?

Love Blast’s **Disable on Mobile** checks the device, not the screen size. Check it on a real phone.

### Can the Valentine’s effects turn off automatically after February 14?

No. SFX doesn’t schedule effects by date. Turn the app embeds off and click **Save** when the season ends.

### Is the walking cat going to block my chat button?

It can cover buttons at the bottom of the screen while it passes. Make the cat smaller, hide it on mobile or show it on fewer pages.

**Next:** [Halloween Effects for Shopify: Spiders and Pumpkins](/blog/shopify-halloween-effects).
