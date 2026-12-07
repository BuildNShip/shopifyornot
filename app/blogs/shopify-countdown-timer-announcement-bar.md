---
title: "Add a Countdown Timer Bar to Your Shopify Store"
description: "Part 3 of our Shopify countdown timer series: set up a top or bottom countdown bar with Essential Countdown Timer, add a button, make it sticky, fix mobile."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Countdown Timer Guides"
tags: ["Essential Countdown Timer", "Countdown Timers", "Announcement Bar", "Tutorial"]
keywords: ["shopify countdown timer bar", "countdown announcement bar shopify", "shopify sticky countdown bar", "essential countdown timer top bar"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-countdown-timer-announcement-bar.webp"
    alt: "Poster-style cover: a teal countdown bar pinned above a store page"
---

A Shopify countdown timer bar puts one deadline across the top or bottom of your store, so shoppers see it on every page they visit. This part covers the Top Bar timer in Essential Countdown Timer: content, call to action, sticky behavior, placement, and what to check on mobile and after a theme change.

We’re a Shopify agency, and we don’t build Essential Countdown Timer or have any tie to its developer. This series is an independent walkthrough based on [the app’s public help center](https://help.essential-apps.com/collection/1-essential-countdown-timer).

**Steps checked against the Essential Countdown Timer help center on December 7, 2026.** This is part 3 of our [Shopify countdown timer series](/blog/shopify-countdown-timer-guide).

## Rosa’s story

*Rosa is a fictional composite, not a real client: we made her up to show how a typical US store would set up countdown timers.*

In [part 2](/blog/essential-countdown-timer-setup), Rosa installed Essential Countdown Timer Bar, turned on the app embed and published a plain bar counting down to her December 18 shipping cutoff.

The bar works, but shoppers can’t tell what it’s counting down to, there’s no way to jump to her gift boxes, and her theme’s sticky header might clash with it.

She decided to give the bar a clear title, add a button to her holiday gifts collection, test the sticky option, and check it on a phone with Jun.

## Why it matters

A bar can follow shoppers from page to page, which suits a deadline that applies to the whole store, like a last shipping date. It also means every page load with the bar counts as a timer view.

## When to use it

- **One deadline covers the whole store:** use a bar.
- **The deadline only applies to some products:** use a product page timer ([part 4](/blog/shopify-product-page-countdown-timer)).
- **You want a daily cutoff in the bar:** that needs a daily recurring timer ([part 5](/blog/shopify-countdown-timer-types)).
- **You want different bars for different countries:** see [part 10](/blog/shopify-countdown-timer-targeting-translation).

For sale messaging without a timer, see our older post on [Shopify Black Friday announcement bars](/blog/shopify-black-friday-announcement-bar).

## How to add a countdown timer bar on Shopify

![Five countdown announcement bar styles, each with a Shop now button](/blog/countdown/top-bar.webp)

*Image: Essential Countdown Timer App Store listing.*

1. In the app, select **Create a new timer** and choose **Top Bar**.
2. Enter a **Countdown name**. Shoppers won’t see it.
3. Fill in the **Content** tab (below).
4. Set the look on the **Design** tab and the pages on the **Placement** tab.
5. Select **Publish**.

If the timer is scheduled for a later date, it stays hidden until the schedule begins.

## What goes in the bar

On the **Content** tab:

| Setting | What it does |
| --- | --- |
| **Title** | The main message beside the timer |
| **Subheading** | Optional supporting text |
| **Call to action** | **No call to action**, **Button** or **Make entire bar clickable** |
| **Button text** and **Link** | Where the button or bar sends shoppers |
| **Close icon** | Lets shoppers dismiss the bar |
| **Timer labels** | The Days, Hrs, Mins and Secs labels |
| **Hide Days when value is 00** | Keeps the timer compact for shorter campaigns |
| **Translations** | Separate text per store language (Essential plan) |

The title and subheading are plain text and can’t hold a link. To link somewhere, use **Button** or **Make entire bar clickable**.

## Choosing a timer type for the bar

Top bars support **Countdown to a date**, **Fixed minutes** and **Daily recurring timer** (Starter and up). Whichever you use, the end of the countdown should mean something real, and it’s worth checking consumer-protection rules where you sell.

Depending on the type, you also pick what happens when it ends: hide the timer, repeat it, show a custom title, or leave it at zero.

## Top or bottom, and layout

On the **Design** tab you can:

- Show the bar at the top or bottom of the page.
- Choose a **Standard**, **Balanced** or **Inline** layout. Standard and Inline are centered; Balanced puts the text on the left and the timer on the right.
- Pick a pre-made style or build your own, including the button. [Part 7](/blog/shopify-countdown-timer-design) covers styling.

## How to make a sticky countdown bar on Shopify

1. Open the timer and go to **Design → Positioning**.
2. Make sure it’s set to **Top page**.
3. Turn on **Stick to top while scrolling** and select **Publish**.
4. Check the live store in an incognito window.

Stick to top only works for a top bar, not a bottom bar.

**If it overlaps your header or logo:** the sticky bar sits at the very top of the screen. The help center says the app doesn’t measure your theme’s header height and has no top offset setting. Turn off **Stick to top while scrolling**, move the bar to the bottom, or contact the app’s support with your theme name and a page link.

**If it sits behind other content:** turn off other sticky header or cart apps to see whether one of them is the cause.

## Choose where the bar appears

On the **Placement** tab, the bar can show on:

- Every page
- The home page only
- All product pages, or specific product pages
- Products within selected collections
- All collection pages, or specific collection pages
- A custom position, using the **Timer ID** in an app block or the supplied code snippet

**Geolocation targeting** can limit the bar to selected countries, but specific countries need the Essential plan.

## Countdown bar on mobile

On small screens:

- At 620px wide and below, the text and timer get smaller.
- At 430px and below, the bar content is centered.
- If it still looks crowded, reduce the title size or the spacing in **Design**.
- Your theme’s mobile CSS can also change width, alignment or overflow.

Test on a real phone on the published theme, not only in the theme editor preview.

## Good to know

- **The bar disappeared after a theme change.** Each theme has its own app embed. Open the new theme’s **Customize** screen, select **App embeds**, turn on **Countdown Timer** and **Save**.
- **A thin white line on the bar** usually means the border color is white and the border size is above zero.
- **One bar at a time.** The app shows one automatic timer per placement, so two bars targeting the same page won’t both appear.
- **There’s no underline setting** for the title, subheading or button text.

## How Rosa uses it now

Rosa’s bar now reads “Order by Dec 18 for Christmas delivery” with a **Shop gift boxes** button, a close icon and **Every page** placement. **Stick to top while scrolling** overlapped her sticky header, so she turned it off. Next, she wants a separate timer for the gift sale on her product pages, which is part 4.

## FAQ

### Can I put the countdown bar at the bottom of the page?

Yes. The **Design** tab lets you show the bar at the top or bottom, but only a top bar can be sticky.

### Why does my sticky countdown bar cover my header?

The sticky bar sits at the very top of the screen and the app has no top offset setting. Turn off sticky or contact the app’s support.

### Can I add a link to the bar’s title?

No. Use **Button** or **Make entire bar clickable** under **Call to action**, then set the **Link**.

### Why did my countdown bar disappear after changing themes?

The app embed is set per theme. Turn on **Countdown Timer** under **App embeds** in the new theme.

**Next:** [Add a Countdown Timer to Shopify Product Pages](/blog/shopify-product-page-countdown-timer).
