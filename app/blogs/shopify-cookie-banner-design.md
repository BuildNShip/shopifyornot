---
title: "Customize Your Shopify Cookie Banner and Languages"
description: "Part 4 of our Shopify cookie consent series: customize the CookieYes banner layout, text, colours and CSS, publish changes, and add banner languages."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Banner Design", "Tutorial"]
keywords: ["shopify cookie banner settings", "customize cookie banner shopify", "shopify cookie banner language", "cookieyes banner customization"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-banner-design.webp"
    alt: "Poster-style cover: a styled cookie banner with box, banner, popup and CSS options"
---

Your Shopify cookie banner settings live on five tabs in CookieYes GDPR Cookie Consent, plus a separate **Languages** page. This part covers each one: layout and position, the text and buttons, colours, custom CSS, publishing your changes, and showing the banner in your visitors’ languages.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 4 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 3](/blog/shopify-cookie-banner-regions), Leah kept **Worldwide** with geo-targeting and checked each region with **Preview as**.

The banners worked, but the white box in the corner didn’t look like Fernhill Tea’s green-and-cream storefront. And her German customers were reading an English banner.

She decided to match the banner to her theme, tidy the wording, and add German and French.

## Why it matters

The banner is often the first thing a new visitor sees. If it’s hard to read on a phone or written in a language they don’t speak, they’re left guessing what they’re agreeing to. CookieYes’s general GDPR guide recommends **Accept**, **Reject** and **Customise** buttons on the banner, and a cookie list on the second layer, so visitors have the information they need.

## When to use it

- **Your banner looks out of place:** start with **Colours**, then **Custom CSS**.
- **You sell in more than one language:** jump to the languages section.
- **You have two banners (GDPR and US):** edit each under **Customise**; see [part 3](/blog/shopify-cookie-banner-regions).
- **You want the full cookie table on the banner:** clean up your list first in [part 5](/blog/shopify-cookie-scanner-auto-blocking).
- **You need IAB TCF:** the toggle is on the **Content** tab; see [part 7](/blog/shopify-consent-tcf-clarity-meta).

![CookieYes banner editor showing language options and a preview of the cookie banner on a store](/blog/cookieyes/banner-design.webp)

*Image: CookieYes App Store listing.*

## How to change the cookie banner layout

In the CookieYes GDPR app, select **Cookie Banner**, then open **Layout**. If your regions need more than one banner, pick the one to edit under **Customise** first.

1. Under **Cookie notice**, choose a shape: **Box**, **Banner** or **Popup**. Set its **Position**.
2. Turn on **Close X button** if you want a close control on the banner.
3. Under **Preference centre**, choose where the second layer opens: **Centre**, **Sidebar** or **Push down**.
4. Under **Revisit consent button**, turn on **Floating button** and set its **Position** to **Left** or **Right**. Visitors use it to change their consent at any time.
5. Click **Save**.

**Push down** is only available with the **Banner** shape. Selecting it adds a **Categories on first layer** toggle, which shows the category toggles on the banner itself. CookieYes’s general GDPR guide also notes that sites based in Italy or France are required to show the close (X) button.

## How to edit the cookie banner text

Open the **Content** tab and pick a banner under **Customise** if you have more than one. Each banner has its own text.

| Section | What you can edit |
| --- | --- |
| **Language** | Which language you’re editing; activated languages translate automatically |
| **Cookie notice** | **Title**, **Message**, and the **Accept**, **Reject** and **Customise** button labels |
| **Preference centre** | **Title**, **Privacy overview** and button labels; **Show Google privacy policy** toggle |
| **Categories** | Click **Edit** to change a category’s title and description |
| **Consent frameworks** | **Support IAB TCF v2.4** and the two Google toggles ([part 7](/blog/shopify-consent-tcf-clarity-meta)) |
| **Cookie list** | **Show cookie list on banner**, plus column headings and labels |
| **Revisit consent button** | **Text on hover** |
| **Blocked content** | **Alt text for blocked content** |

Click **Save** when you’re done.

A few details from the docs: categories appear in a fixed order, and **Necessary** always stays active. Turn on **Show Google privacy policy** if Google services set cookies on your store. The blocked-content alt text appears in place of embedded content held back until a visitor consents.

## How to change cookie banner colours

On the **Colours** tab, choose a theme:

- **Light**: light background with dark text
- **Dark**: dark background with light text
- **Match theme**: takes its colours from your website theme
- **Custom**: you set the colours yourself

With **Custom**, set colours for the **Cookie notice**, **Preference centre**, **Revisit consent button** and **Blocked content**. Enter a hex value or click a swatch, then click **Save**. Check the preview on both **Desktop** and **Mobile** as you go.

## Adding custom CSS to the banner

The **Custom CSS** tab is for changes the **Colours** tab can’t make, such as fonts or spacing. Pick the banner under **Customise**, enter your CSS in the **Custom CSS** field, and click **Save**. The docs say this CSS applies only to the cookie banner, not to your website theme.

## Publish changes to go live

Each tab has its own **Save** button, and the configuration guide adds a note: click **Publish changes** to make your edits live. If your storefront still shows the old banner, check that you’ve published.

## How to add cookie banner languages on Shopify

1. In the CookieYes GDPR app, select **Languages**.
2. Click **Add language**.
3. Select a language from the list.
4. Click **Add language**.

The language is added and translated automatically. Use the options menu next to a language to set it as the default or remove it.

To fix a translation, click **Edit banner content**. That opens the **Content** tab on the **Cookie Banner** page, where you edit one language at a time.

CookieYes’s general documentation says auto-translation shows the banner in the visitor’s browser language when that language has been added. The App Store listing says banners auto-translate into 40+ languages.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Each banner is edited separately.** With GDPR and US banners, repeat your changes for both under **Customise**.
- **IAB TCF wording is fixed.** CookieYes’s general documentation says banner text can’t be changed when IAB TCF is on, because IAB rules set the wording.
- **Custom CSS is banner-only.** It won’t restyle anything else on your store.

## How Leah uses it now

Leah chose **Match theme**, tweaked the button colours under **Custom**, and turned on **Floating button** on the left so customers can change their minds later. She added German and French, and Theo’s German-speaking friend checked the German text. Next, she wanted to know which cookies her store actually sets, which is part 5.

## FAQ

### How do I make the cookie banner match my Shopify theme?

On the **Colours** tab, choose **Match theme**, or pick **Custom** and enter your own hex values.

### Can I show the cookie banner in German or French?

Yes. Add the language on the **Languages** page; CookieYes translates it automatically, and you can edit the text with **Edit banner content**.

### Why don’t my banner changes show on the store?

The docs say to click **Publish changes** to make edits live, so check that step after saving.

### Can visitors turn off the Necessary category?

No. The docs say **Necessary** stays active, and categories appear in a fixed order.

### Will custom CSS affect my theme?

No. The docs say it applies only to the cookie banner.

**Next:** [Scan, Categorize and Auto-Block Cookies on Shopify](/blog/shopify-cookie-scanner-auto-blocking).
