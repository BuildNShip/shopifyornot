---
title: "Shopify Cookie Banner Not Showing? Fixes to Try"
description: "Part 10 of our Shopify cookie consent series: fix a CookieYes banner that isn’t showing or keeps popping up, from the app embed to regions and scans."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Troubleshooting", "Tutorial"]
keywords: ["shopify cookie banner not showing", "shopify cookie banner keeps popping up", "cookie banner not working shopify", "cookieyes banner not active"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-banner-not-showing.webp"
    alt: "Poster-style cover: a checklist for a missing cookie banner: app embed, banner display, region and excluded pages"
---

When a Shopify cookie banner is not showing, the cause is usually a setting, not a bug. This last part works through the checks CookieYes’s documentation points to, plus what to do when the banner keeps popping up.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 10 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 9](/blog/shopify-cookie-policy-privacy-policy), Leah published a reviewed cookie policy and privacy policy and linked both from her footer and banner.

A week later, Theo said the banner had vanished from his laptop, and a regular customer in Toronto said it kept coming back. Leah couldn’t tell if these were one problem or two.

She decided to work through the checks one at a time, starting with the dashboard, before contacting support.

## Why it matters

If the banner doesn’t load, the app can’t ask for consent, and nothing gets recorded. Most causes below are one setting away.

## When to use it

- **The banner never appeared after set-up:** start with the app embed ([part 2](/blog/cookieyes-shopify-setup)).
- **It shows for some visitors but not you:** check regions ([part 3](/blog/shopify-cookie-banner-regions)).
- **Design changes aren’t live:** check **Publish changes** ([part 4](/blog/shopify-cookie-banner-design)).
- **The cookie list looks empty or stale:** check the scan ([part 5](/blog/shopify-cookie-scanner-auto-blocking)).
- **Consent Mode shows an error:** see the Consent Mode checks below and [part 6](/blog/shopify-google-consent-mode-v2).

## 1. Is the app embed turned on?

The banner appears only once the CookieYes app embed is on in your theme.

1. Open the CookieYes GDPR app. If the embed is off, the dashboard shows an alert that your banner is not visible.
2. Click **Open theme editor**.
3. In the **App embeds** panel, turn on the **CookieYes** toggle and click **Save**. If **Save** is grayed out, the docs say your banner is already active.
4. Back in the app, click **Check again**.

On the **Cookie Banner** page, a **Banner active** badge confirms the banner is live; an amber badge means the embed is still off. If you clicked **Skip and finish setup** during onboarding, this is the step you skipped.

### What “Banner not active” means on Shopify

CookieYes’s general “Banner not active” article is written for its web app, where the fix is pasting installation code into your site. On Shopify, the fix is the app embed: check **Banner status** in **Settings**, which should read Active.

## 2. Is Banner display switched off?

In **Settings**, turning off **Banner display** removes the CookieYes script and banner so you can test or debug. The docs warn that no consent is collected while it’s off. If someone was troubleshooting a tag, this is easy to forget.

## 3. Do your region rules cover where you are?

The banner only shows in the regions you selected on the **Regions** tab of **Cookie Banner**. The **Live coverage map** highlights where it’s shown. If you picked specific countries rather than **Worldwide**, visitors elsewhere won’t see it.

Use **Preview as** on the **Layout** tab to check the banner for a specific region. With geo-targeting, the onboarding docs say visitors in Europe and the rest of the world see the GDPR opt-in banner, and visitors in US states see the US opt-out banner.

## 4. Is the page excluded?

Under **Disable banner on specific pages** in **Settings**, each line is a URL or wildcard where the banner won’t appear. A broad wildcard can hide it on more pages than you meant.

## 5. Did you publish your changes?

The Shopify docs say to click **Publish changes** to make your edits live. If the banner shows but looks old, this is the likely cause.

## Why does the cookie banner keep popping up?

The docs give a few reasons a visitor is asked again:

- **Renew now** in **Settings** clears existing consents and asks every visitor again ([part 8](/blog/shopify-cookie-consent-log)).
- **Consent expiration** ends a choice after the set period (365 days by default).
- Without **Subdomain consent sharing**, a visitor moving between your subdomains can be asked on each.

CookieYes’s general documentation also says a visitor’s choice is stored in a cookie called `cookieyes-consent`. A shopper who clears cookies, or browses in a private window, will likely be asked again.

## Scans that fail or find nothing

If **Cookies on your store** or **Reports** look empty, the scanner may not be reaching your store. The Shopify docs say to turn on **Static IP scan** in **Settings** if your storefront’s firewall restricts outside access, then allow CookieYes’s scanner IP addresses on your firewall. CookieYes’s general documentation lists other causes: a site that blocks headless browsers, JavaScript errors on the page, a low-resourced site, or a site that isn’t reachable from outside. Fix the cause, then click **Scan now** in **Cookie Manager**.

## Consent Mode check failures

Start with the dashboard’s **Google Consent Mode v2** status card and **Check again**. For the Google Tag Manager route, CookieYes notes its **Check GCM status** tool doesn’t work on password-protected Shopify stores. Its general troubleshooting guide covers common errors:

| Error | What the general docs suggest |
| --- | --- |
| Consent tab empty | Check **Support GCM** is on, then verify with Tag Assistant |
| Default consent not set | Update the CookieYes CMP tag in GTM and add default consent settings |
| Consent doesn’t update | Make sure the CookieYes CMP tag fires first, and publish your GTM container |
| Default consent set too late | Fix script order; if Google Tag Gateway is active, see the docs’ gateway guide |

## When to contact support

If the embed is on, the status is **Active**, your region is covered and the banner still won’t show, contact CookieYes’s technical support, as the Shopify docs suggest, and list what you’ve already checked.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Fix the banner before anything else.** Consent Mode, Clarity and the consent log all depend on the banner loading.

## How Leah uses it now

Theo had turned off **Banner display** while debugging a GA4 tag and forgot to switch it back; Leah turned it on and clicked **Check again**. The Toronto customer’s browser cleared cookies on close, which explained the repeat banner. Leah now opens the dashboard once a month, checks the three status cards, runs a scan after any new app, and renews consent only when her cookie categories change. Her set-up isn’t finished forever, but she knows where each piece lives.

## FAQ

### Why is my CookieYes banner not showing on Shopify?

Most often the app embed is off. Turn on the **CookieYes** toggle in the theme editor’s **App embeds** panel, save, and click **Check again** in the app.

### Why can’t I see the banner from my own location?

Your region rules may not cover where you are. Use **Preview as** to check a region, and look at the **Live coverage map**.

### Why does the cookie banner keep popping up?

Consents may have been renewed or expired, the visitor may be on another subdomain without consent sharing, or their browser may have cleared the consent cookie.

### Why did my cookie scan fail?

The docs list firewalls, blocked headless browsers, JavaScript errors and restricted access. Try **Static IP scan** if a firewall is the issue.

**Back to the start:** [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).
