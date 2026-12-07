---
title: "Shopify Cookie Banner by Region: GDPR and US Opt-Out"
description: "Part 3 of our Shopify cookie consent series: set CookieYes regions, pick GDPR opt-in or US opt-out, manage multiple banners and preview each region."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Geo-Targeting", "Tutorial"]
keywords: ["shopify cookie banner gdpr", "shopify ccpa cookie banner", "geo-targeting cookie banner shopify", "shopify do not sell my personal information", "cookieyes geo-targeting"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-banner-regions.webp"
    alt: "Poster-style cover: opt-in consent for Europe and opt-out for US states, set by geo-targeting"
---

A Shopify cookie banner for GDPR asks European visitors before non-essential cookies run, while CookieYes’s geo-targeting shows US visitors an opt-out banner instead. This part covers how CookieYes GDPR Cookie Consent decides which banner each visitor sees: the **Regions** tab, its four consent models, multiple banners and region previews.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 3 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 2](/blog/cookieyes-shopify-setup), Leah installed CookieYes, picked **Worldwide** in the quick setup and turned on the app embed.

Then Theo asked a fair question: does a shopper in Munich see the same banner as one in Ohio? Leah didn’t know, and she also wasn’t sure what her Canadian and UK customers would get.

She decided to keep **Worldwide** with geo-targeting, then use **Preview as** to check what each region actually sees.

## Why it matters

The laws behind cookie banners differ by region, so a single banner rarely fits a store that ships internationally. CookieYes’s general documentation puts it plainly: one universal banner for all countries isn’t enough for websites with global audiences. The **Regions** tab is where you tell CookieYes who your visitors are and which rules apply to them.

## When to use it

- **You sell in Europe and the US:** use **Worldwide** with **Geo-targeting**.
- **You only sell in the US:** pick the United States and **US opt-out consent**.
- **You want a different model per country:** use **Set your own consent rules**.
- **You want to restyle each banner:** see [part 4](/blog/shopify-cookie-banner-design).
- **Your banner doesn’t show in your own country:** see [part 10](/blog/shopify-cookie-banner-not-showing).

## How to set cookie banner regions on Shopify

1. In the CookieYes GDPR app, select **Cookie Banner**, then open the **Regions** tab.
2. Under **Regions**, select the regions your store serves. Select **Worldwide** to cover every visitor, or search for a specific country.
3. Under **Consent setup for your regions**, choose a consent model.
4. Click **Save**.

The **Live coverage map** highlights the regions where your banner is shown.

## GDPR opt-in vs US opt-out: the four consent models

| Consent model | What the docs say it does |
| --- | --- |
| **Geo-targeting** | Adapts the banner to each visitor’s location. With **Worldwide**, visitors in Europe and the rest of the world see the GDPR opt-in banner, and visitors in US states see the US opt-out banner |
| **GDPR opt-in consent** | Applied to Europe or any other non-US region |
| **US opt-out consent** | Applied when you select the United States only |
| **Set your own consent rules** | You set the consent model for each region yourself |

Note what “rest of the world” means under **Worldwide**: by the set-up guide’s description, visitors outside the US, including in Canada and the UK, see the GDPR opt-in banner. If you want something different for a specific country, **Set your own consent rules** is the option to look at.

## How multiple banners work

When your regions need more than one banner (for example, GDPR and US state laws both apply), the docs describe a **Customise** selector on the **Layout**, **Content**, **Colours** and **Custom CSS** tabs. Pick the banner you want to edit there.

The docs say each banner has its own text, so changing the button labels on the GDPR banner doesn’t change the US banner. Layout, colours and CSS are also edited one banner at a time. [Part 4](/blog/shopify-cookie-banner-design) walks through those tabs.

## How to preview the banner for a region

On the **Layout** tab, use **Preview as** to check the banner for a specific region. You can also:

- Switch between **Desktop** and **Mobile**.
- Use the **Cookie notice** and **Preference centre** tabs to check both layers.

This is the quickest way to check what a visitor in another country sees without leaving your desk. It also helps when your own banner doesn’t appear on your storefront, since a region rule might not cover your location.

## US state laws, “Do Not Sell” and GPC

The Shopify articles don’t go into US state laws in depth, so this section draws on CookieYes’s general documentation, written for its web app.

- **Opt-out, not opt-in.** CookieYes’s general documentation says the US state laws banner gives visitors the choice to opt out of non-essential cookies, including third-party cookies.
- **Disclosure of sale or sharing.** The same guide says the CCPA/CPRA requires disclosing whether personal information collected through cookies is sold or shared, on the banner or in a linked document such as your privacy policy.
- **A “Do Not Sell” link.** The general docs describe adding a “Do Not Sell My Personal Information” link to the site footer for US state laws.
- **Global Privacy Control.** They also describe respecting the GPC signal sent by a visitor’s browser. The App Store listing says consent passes to Global Privacy Control.

The web-app menu paths in those articles don’t match the Shopify app, and the Shopify docs don’t show where the “Do Not Sell” link is set. In a public reply on the App Store listing, the developer said the link’s behavior follows the geo-targeting rules set in the Shopify app, which control the regions where it appears. If you need the link in a specific place, check inside the app or ask CookieYes’s support.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Save after changing regions.** Changes on the **Regions** tab need **Save**.
- **Region rules can hide the banner from you.** If you’re testing from a region your rules don’t cover, you won’t see it. Use **Preview as**.
- **Regions drive the number of banners.** Adding or removing regions can change which banners appear under **Customise**.

## How Leah uses it now

Leah kept **Worldwide** with **Geo-targeting** and used **Preview as** to check Germany, Vermont and Canada. Theo noted that Canadian and UK visitors get the opt-in banner, which they were fine with. Next, she wanted both banners to look like Fernhill Tea and speak German, which is part 4.

## FAQ

### Can I show a GDPR banner in Europe and an opt-out banner in the US?

Yes. Select **Worldwide** with **Geo-targeting**, and the docs say Europe and the rest of the world get the GDPR opt-in banner while US states get the US opt-out banner.

### What banner do Canadian visitors see under Worldwide?

By the set-up guide’s description, visitors outside the US see the GDPR opt-in banner. Use **Set your own consent rules** for a different model.

### How do I check what a visitor in another country sees?

Use **Preview as** on the **Layout** tab to pick a region, then switch between **Desktop** and **Mobile**.

### Where is the “Do Not Sell” link set in the Shopify app?

The Shopify docs don’t say. The developer’s public reply on the listing ties its behavior to the app’s geo-targeting rules, so check the app or ask support.

### Do I need different text for each banner?

Each banner has its own text, so edit each one separately under **Customise**.

**Next:** [Customize Your Shopify Cookie Banner and Languages](/blog/shopify-cookie-banner-design).
