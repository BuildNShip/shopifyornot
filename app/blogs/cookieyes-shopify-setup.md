---
title: "Install CookieYes on Shopify and Turn On the Banner"
description: "Part 2 of our Shopify cookie consent series: install CookieYes on Shopify, run the three-step quick setup, turn on the app embed and read the dashboard."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Installation", "Tutorial"]
keywords: ["cookieyes shopify", "cookieyes shopify app", "shopify cookie banner setup", "cookieyes quick setup"]
readingTime: "6 min read"
cover:
    url: "/blog/cookieyes-shopify-setup.webp"
    alt: "Poster-style cover: three setup steps: select regions, customise the banner and turn on the app embed"
---

Setting up CookieYes on Shopify takes one install and a three-step quick setup, and the banner only goes live once you switch on the app embed in your theme. This part walks through installing CookieYes GDPR Cookie Consent, each onboarding screen, and the dashboard you land on afterward.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 2 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 1](/blog/shopify-cookie-consent-guide), Leah learned the difference between opt-in and opt-out banners and mapped out what CookieYes does.

Now she wanted a banner live on Fernhill Tea Co. before her holiday gift-box campaign. She’d never touched her theme’s app embeds and worried about breaking something Theo had set up.

She decided to install CookieYes, run the quick setup with the defaults, and leave the fine-tuning for later parts.

## Why it matters

The quick setup gives you a working banner, as the Shopify configuration guide puts it. Everything else in this series builds on it. The one step people miss is the app embed: until it’s on, the docs say, the banner doesn’t appear on your storefront at all.

## When to use it

- **You’re installing CookieYes for the first time:** follow every section below.
- **You skipped the app embed during onboarding:** jump to step 3 below, or see [part 10](/blog/shopify-cookie-banner-not-showing).
- **You want to change regions later:** see [part 3](/blog/shopify-cookie-banner-regions).
- **You want to restyle the banner:** see [part 4](/blog/shopify-cookie-banner-design).

## How to install CookieYes on Shopify

1. In your Shopify admin, go to **Apps**.
2. Search for **CookieYes GDPR**, then select it from the results.
3. Select **Install** on the Shopify App Store page that opens.
4. In the confirmation dialog, select **Install**.

After installation, the app opens automatically and starts a three-step onboarding setup.

## CookieYes quick setup, step by step

| Step | Screen | What you decide |
| --- | --- | --- |
| 1 | **Regions** | Where your store sells, which sets the consent model |
| 2 | **Customise your banner** | Banner type, position, preference centre and theme |
| 3 | **Activate your banner** | Turn on the app embed in your theme |

### Step 1: Select your regions

1. On the **Regions** screen, select the regions your store serves. CookieYes uses this to show each visitor the right banner.
2. Check the map on the right. Selected regions are highlighted.
3. Click **Customise your banner**.

**Worldwide** uses geo-targeting: visitors in Europe and the rest of the world see the GDPR opt-in banner, and visitors in US states see the US opt-out banner. **United States** only gets US opt-out consent; Europe or any other non-US region gets GDPR opt-in consent. You can change this later on the **Regions** tab of the **Cookie Banner** page.

### Step 2: Customise your banner

1. If both GDPR and US state laws apply to your regions, select a banner under **Customise**. If more than one banner is listed, repeat the next steps for each.
2. Under **Cookie banner**, choose **Banner**, **Box** or **Popup**, and set its position.
3. Under **Preference centre**, choose how the second layer appears. **Push down** is only available for the **Banner** type, and adds a **Categories on first layer** option so visitors can pick categories without opening the preference centre.
4. Choose a theme: **Light**, **Dark** or **Custom**. The docs say **Custom** matches the banner to your store theme, and you can then adjust the background, text, banner and button colours.
5. Preview the banner, then click **Activate banner**.

### Step 3: Activate your banner

1. Click **Open editor**. The Shopify theme editor opens in a new tab.
2. In the **App embeds** panel, turn on the **CookieYes** toggle, then click **Save**. If **Save** is greyed out, the banner is already active.
3. Return to the CookieYes setup screen. CookieYes checks the embed automatically.
4. Click **Finish setup**.

If CookieYes can’t verify the embed, **Finish setup** stays greyed out and the screen shows **Banner activation pending**. To finish onboarding without the embed, click **Skip and finish setup**. Just remember the banner won’t show until you turn the embed on.

## The setup summary

A summary screen confirms what CookieYes set up:

- The cookies found on your homepage
- The laws applied to your selected regions
- The categories your cookies are sorted into
- Google Consent Mode
- The languages available for automatic translation

A full store scan runs in the background; the results appear in the scan report. Click **Go to Home** to open the app. If you skipped the embed, the summary instead prompts you to activate the banner from Home.

## The CookieYes dashboard, card by card

On your first visit, the dashboard shows a **Getting started** card with two tasks:

- **Activate the cookie banner** is marked complete if you turned on the app embed during onboarding. If not, follow the card’s instructions, then click **Check again**.
- **Design your banner** opens the **Cookie Banner** page.

Once the banner is active, a status card replaces **Getting started**.

| Card | What it shows |
| --- | --- |
| Status card | Regions where your banner is visible and the consent model in use, with cards for **App embed**, **Auto-blocking** and **Google Consent Mode v2**. Click **Check again** to refresh. |
| **Cookies on your store** | Results of your latest scan. Click **Schedule now** for recurring scans, or open **Cookie Manager** |
| **Consent activity** | Acceptance rate and a breakdown of banner interactions, with a date filter |
| **Recent consent logs** | Individual consent records, each downloadable as proof of consent |

If the app embed is turned off, the dashboard shows an alert that your banner isn’t visible. Click **Open theme editor**, turn the embed back on, then click **Check again**.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **The quick setup’s theme options differ slightly from the full editor.** Onboarding lists **Light**, **Dark** and **Custom**; the **Colours** tab afterward lists **Light**, **Dark**, **Match theme** and **Custom**. [Part 4](/blog/shopify-cookie-banner-design) covers the full set.
- **The consent log is a separate switch.** Turn it on under **Settings** ([part 8](/blog/shopify-cookie-consent-log)).

## How Leah uses it now

Leah picked **Worldwide**, kept a **Box** banner with the **Light** theme, turned on the app embed and watched the **App embed** card show it as active. With the banner live, she wanted to understand exactly who sees which banner, which is part 3.

## FAQ

### How do I install CookieYes on Shopify?

In your Shopify admin, go to **Apps**, search for CookieYes GDPR, and select **Install** twice. The onboarding setup opens automatically.

### Why is Finish setup greyed out?

CookieYes hasn’t verified the app embed yet. Turn on the CookieYes toggle in the theme editor’s **App embeds** panel and click **Save**.

### Can I skip the app embed step?

Yes, with **Skip and finish setup**, but the banner won’t appear on your storefront until you turn the embed on.

### Where do I change regions after setup?

On the **Regions** tab of the **Cookie Banner** page.

### What does the Getting started card do?

It tracks two tasks, activating the banner and designing it, and is replaced by the status card once the banner is active.

**Next:** [Shopify Cookie Banner by Region: GDPR and US Opt-Out](/blog/shopify-cookie-banner-regions).
