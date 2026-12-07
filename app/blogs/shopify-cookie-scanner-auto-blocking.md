---
title: "Scan, Categorize and Auto-Block Cookies on Shopify"
description: "Part 5 of our Shopify cookie consent series: scan your store with CookieYes, sort uncategorized cookies, fix failed scans and see what auto-blocking does."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Cookie Scanner", "Tutorial"]
keywords: ["shopify cookie scanner", "auto block cookies shopify", "uncategorized cookies", "cookieyes cookie scan"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-scanner-auto-blocking.webp"
    alt: "Poster-style cover: cookie categories with analytics and advertising blocked until consent"
---

A Shopify cookie scanner tells you which cookies your store actually sets, so your banner asks about the right ones. This part covers scanning and sorting cookies in CookieYes GDPR Cookie Consent, handling uncategorized cookies, fixing scans that fail, and what auto-blocking does before a visitor chooses.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 5 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 4](/blog/shopify-cookie-banner-design), Leah matched the banner to Fernhill Tea Co.’s look and added German for her customers in Germany.

When she opened the scan report from setup, a few cookies sat under **Uncategorised**, and she didn’t recognize their names. She also wasn’t sure the scan had seen everything, since Theo had added tags over the years without keeping a list.

She decided to run a fresh scan, have Theo help identify the unknown cookies, and put recurring scans on a schedule.

## Why it matters

Your banner’s categories and cookie list come from the scan. CookieYes’s Shopify docs say cookies left under **Uncategorised** should be assigned in Cookie Manager “so visitors see accurate information in the preference centre.” The general docs add that blocking by category only works when each cookie, and the script behind it, sits in the right category.

## When to use it

- **Right after setup:** a full store scan runs in the background once onboarding ends ([part 2](/blog/cookieyes-shopify-setup)).
- **When you add or remove a third-party tool:** the docs say to scan again.
- **When a report shows Uncategorised cookies:** sort them before you rely on the banner.
- **Before wiring up Google or Microsoft tags:** see [part 6](/blog/shopify-google-consent-mode-v2) and [part 7](/blog/shopify-consent-tcf-clarity-meta).
- **After changing categories:** consider renewing consents ([part 8](/blog/shopify-cookie-consent-log)).

## How to scan your Shopify store for cookies

1. In your Shopify admin, open the CookieYes GDPR app and select **Cookie Manager**.
2. Under **Scans**, click **Scan now** to run a fresh scan.
3. To repeat it automatically, click **Schedule scan**. You can also click **Schedule now** on the dashboard’s **Cookies on your store** card.
4. Open the **Cookies** tab to see each cookie with its category, domain, duration and description. Filter by category to narrow the list.

![CookieYes Schedule cookie scan dialog with frequency, day, time and Full scan or Custom Scan options over the Cookie Manager scan history](/blog/cookieyes/scanner.webp)

*Image: CookieYes App Store listing.*

The App Store listing says the scanner rescans weekly. The Shopify articles don’t list the schedule options, so check the **Schedule scan** dialog in your app.

## Where to find scan results

| What you want | Where it lives |
| --- | --- |
| Most recent scan | **Reports** › **Latest scan report** |
| Earlier scans | **Reports** › **Past scan reports** |
| Each cookie, where it was first found, how long it lasts | **Discovered cookies**, expand a category |
| Cookies the scanner couldn’t match | **Uncategorised** |

## How to handle uncategorized cookies

![CookieYes Cookie Manager with categories Necessary, Functional, Analytics, Performance and Advertisement, and an Edit cookie dialog](/blog/cookieyes/cookie-categories.webp)

*Image: CookieYes App Store listing.*

1. In **Reports**, expand **Uncategorised** under **Discovered cookies** and note where each cookie was first found.
2. Work out what each one does. CookieYes’s general documentation suggests checking your scripts and tag manager (`_ga` and `_gid` usually come from Google Analytics), the vendor’s cookie documentation, your browser’s developer tools, and whoever installed the tool.
3. In **Cookie Manager**, open the **Cookies** tab and assign a category. The listing image shows an **Edit cookie** dialog with Category, Script URL Pattern and Description fields.
4. Save, and publish if the app asks. The general docs describe saving a draft, then publishing so the banner picks up the change.
5. If the scanner missed a cookie entirely, click **Add cookie**.

The general docs describe the categories like this:

| Category | What it covers |
| --- | --- |
| Necessary | Basic site functions and security; visitors can’t turn these off |
| Functional | Features such as social sharing and feedback |
| Analytics | How visitors use the site, such as visitor counts and traffic sources |
| Performance | Site speed and responsiveness |
| Advertisement | Targeted ads, often tracking across sites |

### Let the AI cookie classifier help

Under **AI cookie classifier** in Cookie Manager, click **Configure** to sort uncategorized cookies automatically. CookieYes’s general documentation says you can publish only high-confidence results, everything, or nothing automatically, and that it applies to future scans, so run a new scan afterward.

## Why cookie scans differ or fail

CookieYes’s general documentation says scans can miss cookies that are new, oddly named, conditional or short-lived. For scans that fail outright, it lists a firewall blocking the scanner, blocks on headless browsers or AWS IP addresses, JavaScript errors, and sites that aren’t reachable from outside.

The Shopify app has a fix for the firewall case. Go to **Settings**, find **Scan settings**, and turn on **Static IP scan**. Then allow the CookieYes scanner’s static IP addresses on your firewall and run **Scan now** again.

## What auto-blocking does

CookieYes’s general documentation explains prior consent this way: under GDPR, cookies that aren’t strictly necessary shouldn’t be set until the visitor consents. It says CookieYes recognizes most common third-party scripts and blocks their cookies until consent. For others, it describes adding a script URL pattern to the cookie or a `data-cookieyes` attribute to the script tag.

On Shopify, the dashboard shows an **Auto-blocking** status card; click **Check again** to refresh it. The Shopify articles don’t describe a separate switch for it. To check blocking yourself, the general docs suggest a private window: look at the cookies in developer tools before accepting, then accept and reload.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Part B labels may differ.** The general scanning and classifier articles were written for CookieYes’s web app, so menu names in your Shopify admin may not match.
- **Some category options carry warnings.** The general docs say turning on “Load cookies prior to consent” or “Hide category from banner” for a category may lead to GDPR non-compliance.
- **Recategorizing changes what visitors agreed to.** The Shopify docs suggest **Renew visitor consents** after changing categories ([part 8](/blog/shopify-cookie-consent-log)).

## How Leah uses it now

Theo traced most of the unknown cookies to tools he’d installed, and Leah assigned each one a category in Cookie Manager. She set a recurring scan and plans to click **Scan now** whenever she adds an app. With the cookie list in shape, Theo turned to Google Consent Mode, which is part 6.

## FAQ

### How often should I scan my Shopify store for cookies?

CookieYes’s Shopify docs say to scan whenever you add or remove a third-party tool. You can also set recurring scans with **Schedule scan**.

### What are uncategorized cookies?

They’re cookies the scanner couldn’t match automatically. Assign them a category in Cookie Manager so the preference centre shows accurate information.

### Why did my cookie scan fail?

Often a firewall or other block on the scanner, according to CookieYes’s general docs. For firewalls, turn on **Static IP scan** in Settings.

### Does CookieYes block cookies before consent?

The listing and general docs say it auto-blocks common third-party trackers until visitors choose. The dashboard’s **Auto-blocking** card shows its status.

### Can I add a cookie the scanner missed?

Yes. Click **Add cookie** in Cookie Manager.

**Next:** [Set Up Google Consent Mode v2 on Shopify](/blog/shopify-google-consent-mode-v2).
