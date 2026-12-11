---
title: "Black Friday Sale Badges and Cards on Shopify"
description: "Add a Black Friday badge to Shopify with SFX: the Black Friday Card, Neon Card and Sale Label, every setting, where each sits and how to keep them clear of buttons."
date: "2026-12-11"
author: "Team ShopifyOrNot"
category: "Seasonal Effects Guides"
tags: ["SFX", "Black Friday", "Sale Badge", "Tutorial"]
keywords: ["shopify black friday badge", "shopify black friday sale banner", "black friday sale label shopify", "SFX black friday card"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-black-friday-sale-badge.webp"
    alt: "Poster-style cover: “Black Friday, in neon” beside the SFX Black Friday Card, a neon card reading 20% off, a 150px sale label and Show on Mobile on"
---

A Shopify Black Friday badge tells shoppers a sale is on from any page. This guide covers SFX’s three Black Friday effects, the **Black Friday Card**, the **Black Friday Neon Card** and the **Black Friday Sale Label**: what each looks like, its settings and placement.

We’re a Shopify agency, and we don’t build SFX. This guide is an independent walkthrough based on [SFX’s public documentation](https://sfx.rldocs.com/).

**Steps checked against the SFX docs on December 11, 2026.** This is one of our [SFX guides](/blog/sfx-seasonal-effects-review).

## Dana’s story

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield’s Black Friday sale at Ridgeline Roasters was 25% off whole-bean coffee. She turned on the swinging **Black Friday Sale Label**, then went looking for a field to add “25% off” to it.

There wasn’t one. She needed a badge that could say her actual offer, in a corner where it wouldn’t sit on top of her header.

## When to use it

- **You want a sale badge on every page for Black Friday.**
- **You want your own text, like the discount amount:** use the Card or the Neon Card.
- **You still need to set up the sale itself:** start with our [Shopify Black Friday sale guide](/blog/shopify-black-friday-sale-guide). These effects show text; they don’t create discounts.
- **You want a countdown to the sale’s end:** see our [Shopify countdown timer guide](/blog/shopify-countdown-timer-guide).

## The three Black Friday effects

| Effect in SFX | In the theme editor | What it shows | Your own text? | When shoppers scroll |
| --- | --- | --- | --- | --- |
| **Black Friday Card** | **SFX - BFS Card** | Flickering, multicolored letters on a black card | Yes, one line | Stays in place |
| **Black Friday Neon Card** | **SFX - BFS Neon** | A flickering neon sign with a title and subtitle | Yes, two lines | Stays in place |
| **Black Friday Sale Label** | **SFX - BFS Label** | A swinging “Black Friday Sale” tag from the top | No | Scrolls away |

Shoppers can click through all three, so links and buttons under them still work.

## How to add the Black Friday Card

1. Click **configure** on **Black Friday Card** in SFX, or open **SFX - BFS Card** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Change the settings below if you want to.
4. Click **Save**.

| Setting | What it changes | Default |
| --- | --- | --- |
| **Title** | The text on the card | `Black Friday!` |
| **Font Size** | Size of the text, from 10px to 110px | 24px |
| **Vertical Position** | Distance from the top of the screen, from 0% to 100% | 2% |
| **Horizontal Position** | Distance from the left of the screen, from 0% to 100% | 2% |
| **Show on Mobile** | Turn off to hide the card on screens 600px wide or narrower | On |

The docs’ example: to put a sale message in the bottom left corner, type `Black Friday: 30% off` in **Title**, set **Vertical Position** to 90% and keep **Horizontal Position** at 2%.

The card shows smaller on screens 600px wide or narrower.

## How to add the Black Friday Neon Card

1. Click **configure** on **Black Friday Neon Card** in SFX, or open **SFX - BFS Neon** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Change the settings below if you want to.
4. Click **Save**.

| Setting | What it changes | Default |
| --- | --- | --- |
| **Title** | The large text | `Black Friday!` |
| **Subtitle** | The smaller text under the title | `20% Off` |
| **Card Size** | Size of the sign, from 20% to 100% | 50% |
| **Vertical Position** | Distance from the top of the screen, from 0% to 100% | 2% |
| **Horizontal Position** | Distance from the left of the screen, from 0% to 100% | 2% |
| **Show on Mobile** | Turn off to hide the sign on screens 600px wide or narrower | On |

The text shows in capital letters, whatever you type. Change the **Subtitle** before you go live: the default says `20% Off`, which may not be your offer.

## How to add the Black Friday Sale Label

1. Click **configure** on **Black Friday Sale Label** in SFX, or open **SFX - BFS Label** under **App embeds** in the theme editor.
2. Turn the embed on.
3. Change the settings below if you want to.
4. Click **Save**.

| Setting | What it changes | Default |
| --- | --- | --- |
| **Label Placement** | Distance from the left of the page, from 0% to 95% | 2% |
| **Label Size** | Width of the tag, from 50px to 250px | 150px |
| **Show on Mobile** | Turn off to hide the tag on screens 600px wide or narrower | On |

The tag’s text can’t be changed. On screens 600px wide or narrower it’s at most 130px wide.

## Positioning tips

- **Both positions are measured from the top left.** 0% vertical is the top of the screen; 0% horizontal is the left edge.
- **Don’t use 100%.** At 100% in either position, the Card and the Neon Card sit past the edge of the screen and don’t show. Try 90% for the bottom or right side.
- **The Card and Neon Card stay on screen as shoppers scroll,** so check they don’t sit over your **Add to cart** button or a chat widget. Shoppers can click through them, but they can still hide what’s underneath.

## Showing it only where it matters

By default each effect shows on every page and on mobile.

- **Some pages only:** in the embed’s **Pages** settings, tick **Only show on selected pages**, then tick the kinds of pages you want, like **Home page** or **Collection pages**. You can also add a template, like a sale collection’s, in **Specific templates**.
- **Not on phones:** turn off **Show on Mobile**.

See our [seasonal effects pages and mobile guide](/blog/shopify-seasonal-effects-pages-mobile) for every option.

## What “Holiday Promotions” in SFX is

The SFX menu has a **Holiday Promotions** page. It’s about Hype Discounts, a separate app for sales and discounts, with its own pricing. You don’t need it to use the Black Friday effects, which are part of SFX and free like every SFX effect.

## Good to know

- **SFX doesn’t switch effects on or off by date.** Turn the badge on when your sale starts and off when it ends.
- **Effects are saved per theme.** If you publish a different theme, turn the effect on there too.
- **Effects don’t show in checkout,** only on your online store’s pages.

## How Dana uses it now

Dana turned off the Sale Label and switched to the **Black Friday Card**. Her **Title** reads `Black Friday: 25% off whole bean`, with **Vertical Position** at 90% and **Horizontal Position** at 2%, so it sits in the bottom left corner, clear of her header.

## FAQ

### How do I add a Black Friday badge to my Shopify store?

Install SFX, click **configure** on the **Black Friday Card**, **Neon Card** or **Sale Label** and click **Save** in the theme editor.

### Can I change the text on the Black Friday Sale Label?

No. The Label always reads “Black Friday Sale”. For your own text, use the Black Friday Card or the Neon Card.

### Why is my Black Friday card not showing?

Check that the embed is on and saved in your published theme. If **Vertical Position** or **Horizontal Position** is 100%, the card sits off screen; lower it.

### Does the Black Friday badge create a discount?

No. It only shows text. Set up the discount itself separately; see our [Shopify Black Friday sale guide](/blog/shopify-black-friday-sale-guide).

### How do I remove the Black Friday badge after the sale?

Turn off its app embed in the theme editor and click **Save**. SFX can’t turn it off by date, so do it when your sale ends.

**Next:** [Valentine’s Day Effects for Your Shopify Store](/blog/shopify-valentines-day-effects).
