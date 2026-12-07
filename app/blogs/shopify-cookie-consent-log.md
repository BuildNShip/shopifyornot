---
title: "Shopify Consent Logs, Proof of Consent and Renewal"
description: "Part 8 of our Shopify cookie consent series: turn on the CookieYes consent log, export records, download proof of consent, and set consent expiry."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Consent Log", "Tutorial"]
keywords: ["shopify consent log", "proof of consent", "cookie consent expiration", "renew cookie consent", "cookieyes consent log"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-consent-log.webp"
    alt: "Poster-style cover: a consent log record with ID, status, date and expiry"
---

A Shopify consent log is the record of what each visitor chose on your cookie banner. This part covers turning on the consent log in CookieYes GDPR Cookie Consent, finding and exporting records, downloading proof of consent, and the settings that control how long consent lasts and when visitors are asked again.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 8 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 7](/blog/shopify-consent-tcf-clarity-meta), Leah checked that Microsoft Clarity waits for analytics consent and worked out which consent frameworks Fernhill Tea Co. actually needed.

Then a customer in Hamburg emailed to ask what she had agreed to when she clicked the banner. Leah realized she had no idea where those choices were kept. Theo added a second worry: they had recategorized cookies and set up Consent Mode since the banner went live, so some early choices were made against an older cookie list.

She decided to turn on the consent log, learn how to find a single record, and ask every visitor again once her set-up changes were finished.

## Why it matters

A banner asks the question; the consent log keeps the answer. CookieYes’s Shopify docs describe each record as proof of consent, and its general documentation calls that evidence of permission obtained before processing data through cookies.

## When to use it

- **Right after set-up:** turn the log on as soon as your banner is live ([part 2](/blog/cookieyes-shopify-setup)).
- **A customer asks about their choice:** find their record and download the proof.
- **You changed your cookie categories or added tracking:** renew consents ([part 5](/blog/shopify-cookie-scanner-auto-blocking), [part 7](/blog/shopify-consent-tcf-clarity-meta)).
- **You run more than one subdomain:** look at subdomain consent sharing.
- **You’re testing or debugging:** know what turning off the banner does ([part 10](/blog/shopify-cookie-banner-not-showing)).

## How to turn on the consent log in CookieYes

1. In the CookieYes GDPR app in your Shopify admin, select **Settings**.
2. Under consent settings, turn on **Consent log**.

The Shopify docs tell you to turn it on, so don’t assume it’s already running.

## How to view, search and export consent logs

1. In the CookieYes GDPR app, select **Consent Log**.
2. Each record shows the consent ID, consent status, and the date and time.
3. Use the search bar to find a specific record.
4. Click **Export as CSV** to download the full log.

The dashboard also has a **Recent consent logs** card that lists individual records as visitors respond to your banner. Each one can be downloaded from there too.

## How to download proof of consent

The Shopify docs say you can download the proof of consent for each record. They don’t list its contents, so here’s what CookieYes’s general documentation (written for its web app, where proof downloads as a PDF) says a record holds:

| Field | What it means |
| --- | --- |
| Consented domain | The URL the visitor gave consent for |
| Consent date | When they made the choice |
| Consent ID | The unique identifier for that record |
| Location | Where the consent was given |
| Pseudonymous IP address | The visitor’s IP with the last segment masked |
| Consent status | Accepted, rejected or partially accepted |
| Category-wise consent status | Their choice per category, with cookie names, purposes and durations |

Open one download from your own store to confirm what the Shopify version includes, rather than relying on our table.

### Finding a visitor’s consent ID

The general docs say the consent ID sits in a cookie called `cookieyes-consent`. In Chrome, right-click the page, choose **Inspect**, open **Application › Cookies**, select your store’s URL and find `cookieyes-consent`; its value includes `consentid`. A customer can look this up on their own device and send it to you to search the log.

## Consent activity on the dashboard

The **Consent activity** card on the dashboard reports the acceptance rate and a breakdown of banner interactions, with a date filter for the reporting period. It’s a quick way to confirm choices are being recorded at all.

## How long does cookie consent last?

In **Settings**, **Consent expiration** sets how long consent lasts on the opt-in and opt-out banners. The default is **365 days** for each. When it runs out, the visitor is asked again.

## When to renew cookie consent

Under **Renew visitor consents** in **Settings**, click **Renew now** to clear existing consents and ask every visitor again. The Shopify docs say to do this after changing your cookie categories or adding new tracking.

CookieYes’s general documentation adds other moments to consider it: when the rules that apply to you change, when you use data for a new purpose, or when you significantly change how you handle data or update your privacy policy. Renewing affects everyone, so batch your changes and renew once.

## Other consent and banner settings

| Setting (in **Settings**) | What it does |
| --- | --- |
| **Subdomain consent sharing** | Applies a visitor’s consent across your subdomains, so they’re asked only once |
| **Link to your list of sites** | Links to a page listing the sites and subdomains the consent covers, such as your cookie policy |
| **Disable banner on specific pages** | Lists pages where the banner shouldn’t appear; one URL or wildcard per line |
| **Banner display** | Turning it off removes the CookieYes script and banner for testing; no consent is collected while it’s off |

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **Banner display off means no records.** If you turn it off to debug, turn it back on, or you’ll have a gap in the log.
- **Excluded pages show no banner,** so visitors aren’t asked for consent there.
- **Renew now can’t be targeted.** It clears consents for every visitor.

## How Leah uses it now

Leah turned on **Consent log**, found the Hamburg customer’s record by the consent ID they sent, and downloaded the proof to reply. She left consent expiration at 365 days and clicked **Renew now** once, after her last category change. The banner’s cookie policy link still pointed nowhere, which is part 9.

## FAQ

### Is the CookieYes consent log on by default?

The Shopify docs tell you to turn it on in **Settings**, so check that **Consent log** is on rather than assuming it is.

### Can I export my consent records?

Yes. On the **Consent Log** page, click **Export as CSV** to download the full log.

### How long does cookie consent last in CookieYes?

The default **Consent expiration** is 365 days for both the opt-in and opt-out banners, and you can change it in **Settings**.

### When should I renew visitor consents?

The docs say to renew after changing your cookie categories or adding new tracking. **Renew now** asks every visitor again.

### Is consent recorded while Banner display is off?

No. The docs say no consent is collected while **Banner display** is off.

**Next:** [Add a Cookie Policy and Privacy Policy to Shopify](/blog/shopify-cookie-policy-privacy-policy).
