---
title: "Promo Bar Pushing Your Page Down? Fix the Layout Shift"
description: "Fix Shopify announcement bar layout shift: why a late promo bar pushes your page down, how to reserve space or use an overlay, and how to measure it."
date: "2026-12-21"
author: "Team ShopifyOrNot"
category: "Discount Guides"
tags: ["Hype Discounts", "Announcement Bar", "Core Web Vitals", "Store Speed"]
keywords: ["shopify announcement bar layout shift", "shopify promo bar pushes page down", "shopify cls announcement bar", "fix layout shift shopify"]
readingTime: "7 min read"
cover:
    url: "/blog/shopify-promo-bar-layout-shift.webp"
    alt: "Poster reading “Promo bar jumping?” beside a checklist: bar loads – page drops; CLS – 0.1 or less; reserve – the space; or overlay – no shift"
---

Your page jumps because the promo bar arrives after the page has started to draw, and everything below it has to move down to make room. To fix a Shopify announcement bar layout shift, either hold the space for the bar before it loads, or use a notice that floats over the page and moves nothing.

This guide uses Hype Discounts as the example app. We’re a Shopify agency, and we don’t build Hype Discounts. This guide is an independent walkthrough based on [Hype Discounts’ public documentation](https://discount-docs.usehype.com/).

**Steps checked against the Hype Discounts docs, Shopify’s docs and web.dev on December 21, 2026.**

## Dana’s problem

*Dana is a fictional composite, not a real client: we made her up to show how a typical US store would use these features.*

Dana Whitfield added a bar to Ridgeline Roasters: “Free mug with two bags.” On her phone, the header appeared first. A moment later the bar dropped in above it and the whole page slid down.

The menu button moved just as she went to tap it. She wanted to keep the offer without the jump.

## What causes Shopify announcement bar layout shift

Cumulative Layout Shift (CLS) is the metric for content that moves unexpectedly. Google’s [web.dev guide](https://web.dev/articles/cls) names one cause as elements added to the page before existing content. A bar at the very top is exactly that.

Shopify’s performance team describes [the same pattern](https://performance.shopify.com/blogs/blog/how-to-optimize-cumulative-layout-shift-cls-on-shopify-sites) with apps, and promotional announcement banners are one of its examples. Many apps add content with JavaScript after the page has started rendering, without saving space for it.

Position matters too. [web.dev says](https://web.dev/articles/optimize-cls) content injected near the top of the screen usually causes a bigger shift than content injected lower down.

| CLS score | Rating in PageSpeed Insights |
| --- | --- |
| 0.1 or less | Good |
| Over 0.1, up to 0.25 | Needs improvement |
| Over 0.25 | Poor |

## Confirm the bar is the cause

1. Open your store in a private window on your phone and watch the first few seconds. Do the same on a product page.
2. Run the page through [PageSpeed Insights](https://pagespeed.web.dev/) and note the mobile CLS.
3. Filter the audits for CLS and expand them to see which elements moved.
4. On a quiet moment, turn the bar off, wait for the change to show, and run the same page again.

Read step 3 carefully. The tool lists the elements that *were moved*, not the one that pushed them. If your header and main image are listed, look at what loaded above them.

If the shift stays with the bar off, look at images without set dimensions too.

## Fix 1: Use your theme’s own bar

If your message doesn’t depend on an app, look for an announcement bar in your theme’s header settings first. Text that’s part of the theme’s own HTML doesn’t have to wait for an app’s script. Run the PageSpeed check again after you switch, since themes differ.

You lose the app’s targeting. A theme bar won’t know whether a shopper has opened your private link or has a code on the cart. For a plain “Free mug with two bags”, that’s no loss.

## Fix 2: Use an overlay instead of a bar

web.dev’s other suggestion is to keep the element out of the page’s flow by overlaying it. Hype has both kinds, and its [announcement bar page](https://discount-docs.usehype.com/docs/announcement-bar-and-toast-dd16ece1-ee6d-4f53-adba-f0428a8f56db) spells out the difference: the bar “pushes your page down rather than covering it”, while the **Toast (Pop-up)** floats over the page.

1. Open the campaign and go to **Campaign blocks**.
2. Open the **Storewide** tab, click **Add campaign block** and choose **Toast (Pop-up)**.
3. Write the **Message** and choose a **Toast position**.
4. Turn on **Auto close toast** if you want it to close after 6 seconds.
5. Click **Save**, then remove the Announcement Bar from the campaign.

Check on a phone that it doesn’t sit on top of your chat button or a sticky add to cart bar.

This is also the better choice for code and link campaigns. Their blocks show only to shoppers who have the code or opened the link, so space held for a bar would sit empty for everyone else.

## Fix 3: Reserve the space

If you want a bar from an app, give it a place in the theme and hold that place open. This uses two documented pieces: Hype’s [placement anchor](https://discount-docs.usehype.com/docs/place-a-block-3d9b1a94-48e7-4423-a7ca-4f697f7b3d69), and a minimum height set with CSS.

Work on a duplicate of your theme first.

1. In the bar’s **Placement** section, set **Position** to **At a placement anchor** and keep the **Anchor name** Hype suggests.
2. Click **Add a placement anchor in the theme editor** and add the **Hype: Placement anchor** block.
3. Drag it to where the bar should go and type the same name into **Placement name**.
4. Select the section that holds the anchor and open **Custom CSS** at the bottom of its settings.
5. Add a minimum height that matches your bar, save in the theme editor, then click **Save** in Hype.

Shopify’s performance article gives this pattern for holding space for an app block:

```css
.shopify-app-block {
  min-height: 44px;
}
```

The `44px` is ours, as a placeholder. Measure your bar on a phone and use that height. The rule covers every app block in that section, so don’t use it in a section that holds others.

Three limits to know:

- **The anchor has to be on every page.** Where there’s no anchor with that name, the bar goes back to its automatic position at the top, and the jump comes back with it. Check your home, collection, product and cart pages.
- **The space stays when the bar doesn’t.** A shopper who closes the bar may see a blank strip, and so will everyone after the campaign ends. Remove the CSS when you take the bar down. web.dev warns that collapsing reserved space can cause just as much shift.
- **Hype’s docs don’t cover layout shift.** They explain the anchor, not this use of it, so measure before and after.

If your theme won’t let you add the block near the header, ask your developer to place Hype’s anchor code in a container with a set height.

## Keep the bar one predictable height

Reserved space works only if the bar fits it.

- **Keep the message short** enough for one line on a phone. Two lines on mobile and one on desktop need two different heights.
- **Adjust the padding** in the block’s own **Custom CSS** with `--hype-bar-padding`, which is `0.7em 1em` by default.
- **Run one bar at a time.** A theme bar and an app bar together take up twice the space.

For wording and colors, see our [announcement bar guide](/blog/shopify-black-friday-announcement-bar).

## Measure the fix

PageSpeed Insights shows two kinds of data. The lab result is a fresh simulated load, so it responds to your change right away. The real-user result covers the [previous 28 days](https://developers.google.com/speed/docs/insights/v5/about), so it moves slowly.

Run the same page several times before and after, because scores vary from run to run. Then watch Shopify’s own [Cumulative Layout Shift report](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports), which can lag by up to 36 hours. Our [store speed guide](/blog/shopify-store-speed-what-to-fix) explains how to read both.

## How Dana handles it now

Dana ran her home page with the bar on and then off, and saw the shift drop when it was gone. Her offer was the same for every visitor, so she moved the message to her theme’s own announcement bar.

For her email-only offers, she uses a Toast. Before any new banner goes live, she loads the store on her phone in a private window and watches whether the menu button stays still.

## FAQ

### Why does my Shopify announcement bar push the page down after loading?

It’s added after the page starts to draw, with no space saved for it. Everything below moves to make room.

### Does an announcement bar hurt my PageSpeed score?

It can, if it loads late and moves the page, because CLS is one of the metrics behind the score. A bar with space held for it shouldn’t cause that shift.

### What is a good CLS score for a Shopify store?

0.1 or less. PageSpeed Insights and Shopify’s reports both judge it at the 75th percentile of real visits.

### Will a pop-up or toast avoid layout shift?

One that floats over the page doesn’t push content down. Make sure it doesn’t cover buttons on small screens.

### Why is there a blank strip at the top of my store?

You may have space reserved for a bar that isn’t showing, because it was closed, the campaign ended or the shopper doesn’t qualify. Remove the minimum height.

**Related:** [Shopify Store Speed: What to Fix and What to Ignore](/blog/shopify-store-speed-what-to-fix) · [Shopify Discount Banner Text, Variables and Styling](/blog/shopify-discount-banner-text-variables) · [Shopify Black Friday Announcement Bar and Sale Banners](/blog/shopify-black-friday-announcement-bar) · [Run a Private Sale on Shopify With a Secret Link](/blog/shopify-private-sale-link)
