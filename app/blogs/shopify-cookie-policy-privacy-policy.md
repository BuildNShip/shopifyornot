---
title: "Add a Cookie Policy and Privacy Policy to Shopify"
description: "Part 9 of our Shopify cookie consent series: generate a cookie policy and privacy policy with CookieYes, add them as Shopify pages, and link them."
date: "2026-12-07"
author: "Team ShopifyOrNot"
category: "Privacy & Consent Guides"
tags: ["CookieYes", "Cookie Consent", "Cookie Policy", "Tutorial"]
keywords: ["shopify cookie policy", "shopify privacy policy page", "shopify cookie policy generator", "cookieyes cookie policy generator"]
readingTime: "6 min read"
cover:
    url: "/blog/shopify-cookie-policy-privacy-policy.webp"
    alt: "Poster-style cover: cookie policy and privacy policy pages linked from the banner"
---

A Shopify cookie policy tells visitors which cookies your store uses and why; a privacy policy explains how you handle personal information. This part follows CookieYes’s two Shopify articles on generating both and adding them as store pages.

We’re a Shopify agency, and we don’t build CookieYes or have any tie to its developer. This series is an independent walkthrough based on [CookieYes’s public documentation](https://www.cookieyes.com/documentation/).

**Steps checked against the CookieYes documentation on December 7, 2026.** This is part 9 of our [Shopify cookie consent series](/blog/shopify-cookie-consent-guide).

## Leah’s story

*Leah is a fictional composite, not a real client: we made her up to show how a typical US store selling abroad would set up cookie consent.*

In [part 8](/blog/shopify-cookie-consent-log), Leah turned on the consent log, answered a German customer with their proof of consent, and renewed consents after her last change.

Her banner talked about cookies, but Fernhill Tea Co. had no page listing them, and her old privacy policy said nothing about Clarity or Klaviyo.

She decided to generate a cookie policy from her scan results, draft a new privacy policy with the generator, and have a privacy professional review both before linking them from the banner.

## Why it matters

CookieYes’s Shopify article says a cookie policy can help meet transparency requirements under laws such as the GDPR and the ePrivacy Directive, and its privacy policy article says a privacy policy is legally required, especially for sites that take payments. Those are CookieYes’s statements, and a good reason to have a professional check what you publish.

## When to use it

- **Your banner links to a policy page you don’t have yet** (see [part 4](/blog/shopify-cookie-banner-design) for banner content).
- **Your cookie list changed** after a new scan ([part 5](/blog/shopify-cookie-scanner-auto-blocking)).
- **You added new tools** such as Clarity or ad tags ([part 6](/blog/shopify-google-consent-mode-v2), [part 7](/blog/shopify-consent-tcf-clarity-meta)).
- **You need a page to point to** from **Link to your list of sites** in Settings ([part 8](/blog/shopify-cookie-consent-log)).

## Where the policy generators live

![CookieYes privacy policy and cookie policy generator screens](/blog/cookieyes/policy-generator.webp)

*Image: CookieYes App Store listing.*

The App Store listing shows policy generator screens, but CookieYes’s two Shopify policy articles start from a CookieYes account: log in, open **Legal Policies** from the top navigation, and click **+ Generate**. They also refer to “the CookieYes web app,” and the Shopify settings article lists no policy menu, so check where the generator sits for you. The docs mark some options, such as policies in more than one language, as paid-plan features.

## How to generate a cookie policy with CookieYes

1. Open **Legal Policies** and, under **Cookie Policy**, click **+ Generate**.
2. Select your primary language. Click **Save draft** or **Next**.
3. In **About Cookies**, keep or edit the heading and description.
4. In **Use of Cookies**, describe how your store uses cookies. Use **Preview cookie policy** to check the tone.
5. In **Types of Cookies**, review the list from your latest scan. Click **Scan again** if you’ve added tools since. Check each cookie’s name, duration and purpose.
6. In **Cookie Preferences**, keep or edit the heading (**Manage cookie preferences**) and description, and set the **Effective Date**.
7. Click **Generate cookie policy**.

The **Cookie Preferences** section includes code for a revisit consent widget, which the docs say you can remove if you don’t want it on the page.

## How to add the cookie policy to Shopify

After generating, click **Add policy to site** and choose a method:

| Option | How it updates |
| --- | --- |
| **One-click install** (recommended in the docs) | Through your cookie banner script, automatically |
| **Code snippet** | Automatically |
| **HTML format** | Manually, every time the policy changes |

Then create the page in Shopify:

1. In Shopify admin, go to **Online Store › Pages** and click **Add Page**. Enter a title and click **Save**.
2. For **One-click install**, copy the page’s URL and paste it into CookieYes.
3. For **One-click install** or **Code snippet**, click **View template** (the eye icon) for the page. In the theme editor, go to **Template › Add section** and pick **Custom Liquid**.
4. Paste the code into the Liquid section and click **Save**. For one-click install, that code is:

```html
<div id="cky-auto-cookie-policy"></div>
```

5. For one-click install, return to CookieYes and click **Publish cookie policy**.
6. For **HTML format**, open the page editor, click **Show HTML** (`</>`), paste the HTML into the content field, and click **Save**.

## How to generate a privacy policy for Shopify

1. Open **Legal Policies** and, under **Privacy Policy**, click **+ Generate**.
2. Choose your primary language, then **Next**.
3. In **Company details**, fill in **Contact information** (name, website URL, email, contact URL if any, full address), then **Business details**. Answering **Yes** to users in the EU/EEA adds GDPR-specific clauses. Answering **Yes** to users in California shows follow-up questions.
4. In **Collection of data**, list the personal information you collect, then answer the **Additional information** questions, including whether you use cookies (add your cookie policy link here).
5. Work through **Use of data**, **Disclosure of data** (shown only for some answers), **Data retention** and **Miscellaneous disclosures**.
6. Preview, then click **Generate privacy policy**.
7. Click **Add policy to site**, choose **Code snippet** (updates automatically) or **HTML format** (manual updates), select a language, and click **Copy code**.

## How to add the privacy policy page

1. In Shopify admin, go to **Online Store › Pages** and click **Add Page**.
2. Give the page a title, paste the policy into the **Content** field, and click **Save**.
3. Back in CookieYes, click **Complete generation**, then **Yes, I have installed**.

## How to link both policies from your banner

Both Shopify articles suggest linking your policies from your store footer, and the cookie policy article adds your cookie banner. CookieYes’s general documentation (for the web app) describes a **Cookie Policy link** toggle in the cookie notice content, plus a privacy policy link added through the **Message** field. The Shopify docs don’t name that toggle, though the listing includes “Policy link” among the app’s features. Check the **Content** tab of **Cookie Banner**, then click **Publish changes**.

## Good to know

- **We’re not lawyers.** This explains how the app works, not what the law requires for your store. Check with a privacy professional for your markets, and especially before you publish either policy.
- **CookieYes says so too.** Its general documentation states that a generated policy is not legal advice and should be reviewed against your data practices and the laws that apply.
- **HTML policies go stale.** You paste new code yourself after every change.
- **The cookie list comes from your scan.** If a scan missed something, the policy will too ([part 5](/blog/shopify-cookie-scanner-auto-blocking)).

## How Leah uses it now

Leah generated the cookie policy with **One-click install**, so it follows her scans, and drafted the privacy policy with the code snippet. Her privacy professional edited both before she published them and linked them in the footer and banner. A week later, Theo said the banner had vanished from his laptop, which is the last part.

## FAQ

### Can CookieYes generate a cookie policy for Shopify?

Yes. Its Shopify article walks through generating one from **Legal Policies** and adding it to a Shopify page.

### Which cookie policy install method updates automatically?

The docs say **One-click install** and **Code snippet** update automatically; **HTML format** needs manual updates.

### Where does the cookie list in the policy come from?

From your most recent scan. Click **Scan again** in **Types of Cookies** to refresh it.

### Is a generated privacy policy legal advice?

No. CookieYes’s documentation says it isn’t, and recommends reviewing it against your practices and the laws that apply.

**Next:** [Shopify Cookie Banner Not Showing? Fixes to Try](/blog/shopify-cookie-banner-not-showing).
