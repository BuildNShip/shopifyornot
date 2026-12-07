---
title: "IAB TCF, Microsoft Clarity and UET Consent on Shopify"
description: "Part 7 of our Shopify cookie consent series: set up Microsoft Clarity consent with CookieYes, learn what IAB TCF does, and see how UET and Meta consent work."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "IAB TCF", "Tutorial"]
keywords: ["microsoft clarity consent shopify", "iab tcf shopify", "microsoft uet consent mode", "meta pixel consent", "cookieyes iab tcf"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-consent-tcf-clarity-meta.webp"
    alt: "Poster-style cover: consent toggles for IAB TCF, Microsoft Clarity and Microsoft UET"
---

Microsoft Clarity consent on Shopify is one of several signals CookieYes GDPR Cookie Consent can pass beyond Google. This part covers the Consent frameworks toggles (IAB TCF and two Google ad options), the Integrations page, Clarity on Shopify, and what CookieYes’s general docs say about Microsoft UET and the Meta pixel.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 7 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 6](/blog/shopify-google-consent-mode-v2), Theo connected Leah’s GA4 and Google Ads tags to Consent Mode v2 through the CookieYes GTM template.

That left her other tools. Leah relies on Clarity session recordings to see where tea shoppers get stuck, and Theo’s Meta pixel still fired as it always had. Theo also spotted the **Support IAB TCF v2.4** toggle and asked whether they needed it.

Leah decided to set up Clarity first, since the Shopify docs cover it step by step, then read up on TCF and Meta before changing anything else.

## Why it matters

Consent only helps if each tool respects it. Each one needs its own signal or blocking, and the docs cover each differently.

## When to use it

- **You use Microsoft Clarity:** follow the Clarity steps below.
- **You work with ad vendors that use IAB TCF:** read the TCF section.
- **You run Microsoft Ads or a Meta pixel:** see the general docs’ approach.
- **Your Google tags aren’t set up yet:** start with [part 6](/blog/shopify-google-consent-mode-v2).
- **You added new tracking:** consider renewing consents ([part 8](/blog/shopify-cookie-consent-log)).

## What IAB TCF does, in plain terms

CookieYes’s general documentation describes the IAB Transparency and Consent Framework as an industry standard for digital advertising under GDPR. Consent management platforms use it to pass each visitor’s choices to ad vendors, vendor by vendor and purpose by purpose. CookieYes says it is IAB-certified as a CMP, and the App Store listing describes CookieYes as a “Google Gold Certified CMP.”

The same docs note that Google requires sites using AdSense, Ad Manager or AdMob to use a certified TCF CMP to serve ads to users in the EEA, the UK and Switzerland.

## How to turn on IAB TCF on Shopify

1. In the CookieYes GDPR app, select **Cookie Banner** and open the **Content** tab.
2. If your regions need more than one banner, select the one to edit under **Customise**.
3. Under **Consent frameworks**, turn on the toggles you need.
4. Click **Save**.

| Toggle | What it does, per the docs | Needs IAB TCF? |
| --- | --- | --- |
| **Support IAB TCF v2.4** | Passes consent to advertising partners through the IAB framework | — |
| **Support Google’s Additional Consent Mode** | Covers Google ad tech providers that aren’t on the IAB vendor list | Yes |
| **Enable Google’s Advertiser Consent Mode** | Extends TCF consent to Google ad partners and tags, alongside the toggle above | Yes |

What CookieYes’s general TCF article says changes once it’s on:

- **Banner text gets longer, and you can’t edit it.** IAB Europe approved CookieYes’s TCF wording.
- **Run a new scan and update your privacy policy** ([part 5](/blog/shopify-cookie-scanner-auto-blocking), [part 9](/blog/shopify-cookie-policy-privacy-policy)).
- **Legitimate interest is on by default** for applicable vendors and purposes.
- **Vendor limits need code** (a `window.iabConfig` object before the CookieYes script). The Shopify articles don’t say where that goes when the app embed loads CookieYes.

## The Integrations page

In the CookieYes GDPR app, select **Integrations**. Each tool has its own card showing whether it’s enabled. Click **Configure** on a card to set it up or change its settings.

## How to set up Microsoft Clarity consent on Shopify

CookieYes passes visitors’ choices to Clarity through Microsoft’s Consent API. Clarity sets cookies only after a visitor accepts analytics cookies.

1. In your Shopify admin, go to **CookieYes** › **Integrations**, click **Configure** on the **Microsoft Clarity** card, and check that **Microsoft Clarity Consent API** is on. It’s on by default.
2. Go to **Apps**, search for Microsoft Clarity, click **Install**, review the data access and click **Install** again.
3. Open the Microsoft Clarity app, select **Setup** in the side panel, and under **Advanced settings** turn on **Cookies**. Session data can take a few hours to appear.
4. Open your store in an incognito window and reject analytics cookies. In developer tools, confirm no Clarity cookies such as `_clck` and `_clsk` are set.
5. Accept analytics cookies, confirm those cookies appear, and check that sessions show up in Clarity.

The docs note that Clarity keeps recording sessions when visitors reject cookies, just without setting cookies.

## Microsoft UET consent mode

The App Store listing names Microsoft UET Consent Mode under “Works with,” but the Shopify articles don’t describe its set-up. CookieYes’s general documentation, written for its web app, says UET is the Microsoft Advertising tag that measures conversions, and its consent mode uses one property, `ad_storage`:

| Value | What UET does, per the general docs |
| --- | --- |
| Granted | Reads and writes first- and third-party cookies (the default if none is set) |
| Denied | Doesn’t read or write first-party cookies; reads third-party cookies only for fraud and spam prevention |

The general docs describe two ways to make UET wait for consent to the Advertisement category:

- **Through GTM:** a custom event trigger on `cookie_consent_update` that fires when the `cookieyes-consent` cookie contains `advertisement:yes`.
- **With a custom script:** wrap the UET tag in a function that runs only after Advertisement is accepted, and remove the original tag.

## Meta pixel consent

The Shopify articles don’t cover Meta. CookieYes’s general Meta Pixel article assumes pixel code you can edit in your site header. It says to add a revoke call before `init`:

```js
fbq('consent', 'revoke');
fbq('init', '{your-pixel-id}');
```

A listener then calls `fbq('consent', 'grant')` when the visitor accepts the Advertisement category (or Analytics, if you prefer). If another app adds your pixel, these steps may not apply as written, so ask CookieYes support.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets.
- **TCF is built for digital advertising.** Turning it on changes your banner text, so read the general article first.
- **General docs vs the Shopify app.** The TCF, UET and Meta articles were written for the web app, so labels and steps may differ in your Shopify admin.

## How Leah uses it now

Leah turned on **Cookies** in the Clarity app and checked in an incognito window that `_clck` appeared only after she accepted analytics. Fernhill Tea Co. doesn’t sell ad space, so she left TCF off and noted it for a privacy professional, while Theo asked CookieYes support how the Meta steps fit his pixel. Next, she needed to know where all these choices are recorded, which is part 8.

## FAQ

### Does CookieYes work with Microsoft Clarity on Shopify?

Yes. Turn on **Microsoft Clarity Consent API** under **Integrations**, then turn on **Cookies** in the Microsoft Clarity app’s **Setup** panel.

### Does Clarity stop recording when visitors reject cookies?

No. The docs say it keeps recording sessions but without setting cookies.

### Do I need IAB TCF for my Shopify store?

The docs describe TCF as a framework for passing consent to ad vendors. Whether you need it depends on your advertising set-up, so check with a privacy professional.

### Does CookieYes handle Meta pixel consent?

CookieYes’s general documentation describes a code change using Meta’s consent calls. The Shopify articles don’t cover Meta, so check your set-up with support.

**Next:** [Shopify Consent Logs, Proof of Consent and Renewal](/blog/shopify-cookie-consent-log).
